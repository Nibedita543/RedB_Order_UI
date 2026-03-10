import { getStatusColor } from "../../utils/statusColors";

/**
 * StatusBadge — Renders a color-coded status label.
 * Reusable across any component that needs to display an order status.
 *
 * @param {string} status - The status text (e.g. "Complete", "In Progress").
 */
export default function StatusBadge({ status }) {
    const { text, bg } = getStatusColor(status);

    return (
        <span
            className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap"
            style={{ color: text, backgroundColor: bg }}
        >
            {status}
        </span>
    );
}
