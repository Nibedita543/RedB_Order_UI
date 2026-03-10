/**
 * OrderInfoGrid — Displays key order fields in a grid layout.
 * Shows Placed By, Requester, PO/External ID, Requester Email,
 * Order Date, Expected Date, Completion Date, Service Level.
 *
 * @param {Object} order - The selected order.
 */
export default function OrderInfoGrid({ order }) {
    const fields = [
        { label: "Placed By", value: order.placedBy },
        { label: "Requester", value: order.requester },
        { label: "PO/External ID", value: order.poExternalId },
        { label: "Requester Email ID", value: order.requesterEmailId },
        { label: "Order Date", value: order.orderDate },
        { label: "Expected Date", value: order.expectedDate },
        { label: "Completion Date", value: order.completionDate || "—" },
        { label: "Service Level", value: order.serviceLevel },
    ];

    return (
        <div className="grid grid-cols-4 gap-x-6 gap-y-4 px-6 py-5 bg-white border-b border-gray-200">
            {fields.map(({ label, value }) => (
                <div key={label}>
                    <p className="text-xs font-medium text-gray-500 mb-1">{label}</p>
                    <p className="text-sm text-gray-800">{value}</p>
                </div>
            ))}
        </div>
    );
}
