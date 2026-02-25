import React from 'react';
import Badge, { CategoryBadge, PriorityBadge } from './Badge';

function ResultPanel({ result }) {
    if (!result) return null;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-6 animate-fade-in-down">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-800">AI Analysis Result</h2>
            </div>

            <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                    <div className="flex flex-col space-y-2">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</span>
                        <div><CategoryBadge category={result.category} /></div>
                    </div>

                    <div className="flex flex-col space-y-2">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Priority</span>
                        <div><PriorityBadge priority={result.priority} /></div>
                    </div>

                    <div className="flex flex-col space-y-2">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Confidence</span>
                        <div className="flex items-center">
                            <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                                <div
                                    className={`h-2.5 rounded-full ${result.confidenceScore > 70 ? 'bg-green-500' : result.confidenceScore > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                    style={{ width: `${result.confidenceScore}%` }}
                                ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-700">{result.confidenceScore}%</span>
                        </div>
                    </div>

                    <div className="flex flex-col space-y-2">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Signals Found</span>
                        <div className="flex flex-wrap gap-1">
                            {result.signals && result.signals.length > 0 ? (
                                result.signals.map((signal, idx) => (
                                    <Badge
                                        key={idx}
                                        colorClass={signal === 'Security Risk' ? 'bg-red-100 text-red-800 font-bold border border-red-200' : 'bg-orange-100 text-orange-800'}
                                    >
                                        {signal}
                                    </Badge>
                                ))
                            ) : (
                                <span className="text-sm text-gray-400">None detected</span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Original Message</span>
                    <p className="text-gray-700 italic border-l-4 border-gray-200 pl-4 py-1">{result.message}</p>
                </div>
            </div>
        </div>
    );
}

export default ResultPanel;
