/**
 * Status color mapping.
 * Each status maps to a text color and background color
 * that matches the design mockup exactly.
 */
const STATUS_COLORS = {
    Complete: {
        text: "#15803d",
        bg: "#dcfce7",
    },
    "Approval Pending": {
        text: "#a16207",
        bg: "#fef9c3",
    },
    "In Progress": {
        text: "#1d4ed8",
        bg: "#dbeafe",
    },
    Draft: {
        text: "#4b5563",
        bg: "#f3f4f6",
    },
    Review: {
        text: "#b45309",
        bg: "#fef3c7",
    },
    Submitted: {
        text: "#6d28d9",
        bg: "#ede9fe",
    },
    Created: {
        text: "#0e7490",
        bg: "#cffafe",
    },
    "Query Raised": {
        text: "#dc2626",
        bg: "#fee2e2",
    },
};

export function getStatusColor(status) {
    return STATUS_COLORS[status] || { text: "#374151", bg: "#f3f4f6" };
}

export default STATUS_COLORS;
