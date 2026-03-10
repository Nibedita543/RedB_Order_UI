/**
 * TabsBar — Horizontal tab navigation for order detail panels.
 *
 * @param {Array<string>} tabs - List of tab labels.
 * @param {string} activeTab - The currently active tab label.
 * @param {function} onTabChange - Called with the new tab label.
 */
export default function TabsBar({ tabs, activeTab, onTabChange }) {
    return (
        <div className="border-b border-gray-200 bg-white">
            <nav className="flex gap-0 px-6 -mb-px">
                {tabs.map((tab) => {
                    const isActive = tab === activeTab;
                    return (
                        <button
                            key={tab}
                            onClick={() => onTabChange(tab)}
                            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${isActive
                                    ? "border-blue-600 text-blue-600"
                                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                                }`}
                        >
                            {tab}
                        </button>
                    );
                })}
            </nav>
        </div>
    );
}
