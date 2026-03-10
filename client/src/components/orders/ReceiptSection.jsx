/**
 * ReceiptSection — Displays receipt items for an order.
 * Each item shows name, price, and description bullets.
 *
 * @param {Array} items - Array of receipt line items.
 */
export default function ReceiptSection({ items }) {
    if (!items || items.length === 0) return null;

    return (
        <div className="bg-white rounded-lg border border-gray-200">
            {/* Section header */}
            <div className="px-4 py-3 bg-green-50 border-b border-green-200 rounded-t-lg">
                <h3 className="text-sm font-semibold text-green-800">Receipt</h3>
            </div>

            {/* Receipt items */}
            <div className="divide-y divide-gray-100">
                {items.map((item, idx) => (
                    <div key={idx} className="px-4 py-4">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="text-sm font-semibold text-gray-800">
                                {item.name}
                            </h4>
                            <span className="text-sm font-bold text-gray-900">
                                ${item.price}
                            </span>
                        </div>
                        <ul className="space-y-1 pl-4">
                            {item.details.map((detail, i) => (
                                <li
                                    key={i}
                                    className="text-xs text-gray-500 list-disc leading-relaxed"
                                >
                                    {detail}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
}
