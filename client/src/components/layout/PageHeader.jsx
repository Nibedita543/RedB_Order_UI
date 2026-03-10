/**
 * PageHeader — Top header for the Orders page.
 * Shows title, description, and action buttons
 * (View Drafts, Export CSV, Create new order).
 *
 * @param {number} orderCount - Total number of orders shown.
 * @param {function} onCreateClick - Called when "Create new order" is clicked.
 */
export default function PageHeader({ orderCount, onCreateClick }) {
    return (
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
            {/* Left: Title */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
                <p className="text-sm text-gray-500">Manage all your orders here.</p>
            </div>

            {/* Right: Action buttons */}
            <div className="flex items-center gap-3">
                <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    View Drafts
                </button>

                <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Export CSV
                </button>

                <button
                    onClick={onCreateClick}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Create new order
                </button>
            </div>
        </div>
    );
}
