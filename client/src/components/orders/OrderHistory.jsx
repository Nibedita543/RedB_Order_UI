/**
 * OrderHistory — Timeline showing the history of an order.
 * Each event shows a dot on a vertical line, event name,
 * processed by info, description, and date.
 *
 * @param {Array} history - Array of history entries.
 */
export default function OrderHistory({ history }) {
    if (!history || history.length === 0) return null;

    return (
        <div className="bg-white rounded-lg border border-gray-200">
            {/* Section header */}
            <div className="px-4 py-3 bg-orange-50 border-b border-orange-200 rounded-t-lg">
                <h3 className="text-sm font-semibold text-orange-800">Order history</h3>
            </div>

            {/* Timeline */}
            <div className="px-4 py-4">
                <div className="relative">
                    {history.map((entry, idx) => {
                        const isLast = idx === history.length - 1;
                        return (
                            <div key={idx} className="flex gap-4 pb-6 last:pb-0">
                                {/* Timeline column */}
                                <div className="flex flex-col items-center">
                                    <div className="w-2.5 h-2.5 rounded-full bg-blue-600 flex-shrink-0 mt-1.5" />
                                    {!isLast && (
                                        <div className="w-px h-full bg-gray-200 mt-1" />
                                    )}
                                </div>

                                {/* Content */}
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-4">
                                        <div>
                                            <p className="text-sm font-medium text-gray-800">
                                                {entry.event}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-0.5">
                                                Processed by{" "}
                                                <span className="font-medium text-blue-600">
                                                    {entry.processedBy}
                                                </span>
                                            </p>
                                        </div>
                                        <span className="text-xs text-gray-400 whitespace-nowrap flex-shrink-0">
                                            {entry.date}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                                        {entry.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
