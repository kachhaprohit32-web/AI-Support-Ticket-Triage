import React from 'react';

const Badge = ({ children, colorClass, className = '' }) => {
    return (
        <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass} ${className}`}
        >
            {children}
        </span>
    );
};

export const CategoryBadge = ({ category }) => {
    const colors = {
        'Billing': 'bg-green-100 text-green-800',
        'Technical': 'bg-blue-100 text-blue-800',
        'Account': 'bg-purple-100 text-purple-800',
        'Feature Request': 'bg-teal-100 text-teal-800',
        'Other': 'bg-gray-100 text-gray-800',
    };
    return <Badge colorClass={colors[category] || colors['Other']}>{category}</Badge>;
};

export const PriorityBadge = ({ priority }) => {
    const colors = {
        'P0': 'bg-red-600 text-white',
        'P1': 'bg-orange-500 text-white',
        'P2': 'bg-yellow-400 text-gray-900',
        'P3': 'bg-gray-200 text-gray-700',
    };
    return <Badge colorClass={colors[priority] || colors['P3']}>{priority}</Badge>;
};

export default Badge;
