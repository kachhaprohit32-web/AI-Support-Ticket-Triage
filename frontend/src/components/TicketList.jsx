import React from 'react';
import Badge, { CategoryBadge, PriorityBadge } from './Badge';

function TicketList({ tickets, loading, error }) {
    if (loading) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
                <div className="flex justify-center items-center space-x-2 animate-pulse">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                </div>
                <p className="mt-4 text-gray-500">Loading history...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-red-100 p-6">
                <p className="text-red-500 text-center">Failed to load history: {error}</p>
            </div>
        );
    }

    if (!tickets || tickets.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
                <p className="text-gray-500">No tickets analyzed yet.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-800">Recent Tickets</h2>
                <span className="text-xs font-medium bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                    {tickets.length} total
                </span>
            </div>

            <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
                {tickets.map(ticket => (
                    <div key={ticket.id} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex space-x-2">
                                <PriorityBadge priority={ticket.priority} />
                                <CategoryBadge category={ticket.category} />
                            </div>
                            <span className="text-xs text-gray-400">
                                {new Date(ticket.createdAt).toLocaleString()}
                            </span>
                        </div>
                        <p className="text-sm text-gray-700 line-clamp-2 mt-2">{ticket.message}</p>
                        {ticket.signals && ticket.signals.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1">
                                {ticket.signals.map((sig, idx) => (
                                    <Badge key={idx} colorClass="bg-orange-50 text-orange-600 text-[10px] border border-orange-100">
                                        {sig}
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TicketList;
