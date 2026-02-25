import React, { useState, useEffect } from 'react';
import TicketForm from './components/TicketForm';
import ResultPanel from './components/ResultPanel';
import TicketList from './components/TicketList';

function App() {
  const [tickets, setTickets] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [errorTickets, setErrorTickets] = useState(null);
  const [currentResult, setCurrentResult] = useState(null);

  const fetchTickets = async () => {
    try {
      setLoadingTickets(true);
      const res = await fetch('/api/tickets');
      if (!res.ok) throw new Error('Failed to fetch history');
      const data = await res.json();
      setTickets(data);
    } catch (err) {
      setErrorTickets(err.message);
    } finally {
      setLoadingTickets(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleAnalysisComplete = (result) => {
    setCurrentResult(result);
    // Refresh history
    fetchTickets();
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
          AI Support Triage
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Intelligent, local classification and prioritization of customer support tickets.
        </p>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <TicketForm onAnalyze={handleAnalysisComplete} />
          <ResultPanel result={currentResult} />
        </div>

        <div className="lg:col-span-5">
          <TicketList
            tickets={tickets}
            loading={loadingTickets}
            error={errorTickets}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
