import StatusBadge from "../common/StatusBadge";

/**
 * OrderListItem — Sidebar card for a single order.
 * Shows order ID, company name, and status badge.
 * Highlights when selected.
 *
 * @param {Object} order - Order data object.
 * @param {boolean} isActive - Whether this item is currently selected.
 * @param {function} onClick - Called when the item is clicked.
 */
export default function OrderListItem({ order, isActive, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`w-full text-left px-4 py-3 border-b border-gray-100 flex items-center justify-between gap-3 transition-colors cursor-pointer ${isActive
                    ? "bg-blue-50 border-l-[3px] border-l-blue-600"
                    : "hover:bg-gray-50 border-l-[3px] border-l-transparent"
                }`}
        >
            <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-800 truncate">
                    {order.id}
                </p>
                <p className="text-xs text-gray-500 truncate">{order.company}</p>
            </div>

            <div className="flex-shrink-0">
                <StatusBadge status={order.status} />
            </div>

            {/* Chevron */}
            <svg
                className="w-4 h-4 text-gray-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                />
            </svg>
        </button>
    );
}
