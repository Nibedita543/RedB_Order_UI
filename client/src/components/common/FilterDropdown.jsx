/**
 * FilterDropdown — A reusable select dropdown for filtering.
 *
 * @param {string} label - Placeholder/label text.
 * @param {Array<string>} options - List of option values.
 * @param {string} value - Currently selected value.
 * @param {function} onChange - Called when selection changes.
 */
export default function FilterDropdown({ label, options, value, onChange }) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer min-w-[160px]"
        >
            <option value="">{label}</option>
            {options.map((opt) => (
                <option key={opt} value={opt}>
                    {opt}
                </option>
            ))}
        </select>
    );
}
