import { useState, useEffect, useCallback, useMemo } from "react";
import { fetchOrders, createOrder } from "../api/orderApi";

// Layout
import PageHeader from "../components/layout/PageHeader";

// Common
import SearchBar from "../components/common/SearchBar";
import FilterDropdown from "../components/common/FilterDropdown";
import Pagination from "../components/common/Pagination";

// Order-specific
import OrderListItem from "../components/orders/OrderListItem";
import OrderDetailHeader from "../components/orders/OrderDetailHeader";
import OrderInfoGrid from "../components/orders/OrderInfoGrid";
import TabsBar from "../components/orders/TabsBar";
import ReceiptSection from "../components/orders/ReceiptSection";
import OrderHistory from "../components/orders/OrderHistory";
import ContactCard from "../components/orders/ContactCard";
import CreateOrderModal from "../components/orders/CreateOrderModal";

/*
 * ─── Constants ──────────────────────────────────────────────────
 */
const TABS = [
    "Order Details",
    "Order Requirements",
    "Contacts",
    "Documents",
    "Status History",
    "Account Manager",
];

const ITEMS_PER_PAGE = 10;

const STATUS_OPTIONS = [
    "Complete",
    "Approval Pending",
    "In Progress",
    "Draft",
    "Review",
    "Submitted",
    "Created",
    "Query Raised",
];

/*
 * ─── OrdersPage ─────────────────────────────────────────────────
 */
export default function OrdersPage() {
    // ── State ──
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [activeTab, setActiveTab] = useState("Order Details");
    const [currentPage, setCurrentPage] = useState(1);
    const [showCreateModal, setShowCreateModal] = useState(false);

    // Filter state
    const [search, setSearch] = useState("");
    const [filterDomicile, setFilterDomicile] = useState("");
    const [filterCompany, setFilterCompany] = useState("");
    const [filterStatus, setFilterStatus] = useState("");
    const [appliedFilters, setAppliedFilters] = useState({});

    // ── Fetch orders from API ──
    const loadOrders = useCallback(async (filters = {}) => {
        setLoading(true);
        try {
            const data = await fetchOrders(filters);
            setOrders(data);
            setSelectedIndex(0);
            setCurrentPage(1);
        } catch (err) {
            console.error("Failed to fetch orders:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadOrders();
    }, [loadOrders]);

    // ── Derived data ──
    const domicileOptions = useMemo(
        () => [...new Set(orders.map((o) => o.domicile))],
        [orders]
    );

    const companyOptions = useMemo(
        () => [...new Set(orders.map((o) => o.company))],
        [orders]
    );

    // Client-side search/filter (in addition to API filters)
    const filteredOrders = useMemo(() => {
        let result = orders;

        if (search) {
            result = result.filter((o) =>
                o.id.toLowerCase().includes(search.toLowerCase())
            );
        }

        return result;
    }, [orders, search]);

    const totalPages = Math.max(1, Math.ceil(filteredOrders.length / ITEMS_PER_PAGE));

    const paginatedOrders = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredOrders.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredOrders, currentPage]);

    const selectedOrder = paginatedOrders[selectedIndex] || paginatedOrders[0];

    // ── Handlers ──
    function handleApplyFilters() {
        const filters = {};
        if (filterDomicile) filters.domicile = filterDomicile;
        if (filterCompany) filters.company = filterCompany;
        if (filterStatus) filters.status = filterStatus;
        setAppliedFilters(filters);
        loadOrders(filters);
    }

    function handleClearFilters() {
        setFilterDomicile("");
        setFilterCompany("");
        setFilterStatus("");
        setAppliedFilters({});
        loadOrders();
    }

    async function handleCreateOrder(orderData) {
        try {
            await createOrder(orderData);
            loadOrders(appliedFilters);
        } catch (err) {
            console.error("Failed to create order:", err);
        }
    }

    function handlePageChange(page) {
        setCurrentPage(page);
        setSelectedIndex(0);
    }

    // ── Render ──
    if (loading && orders.length === 0) {
        return (
            <div className="h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                    <p className="text-sm text-gray-500">Loading orders...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen flex flex-col bg-gray-50 font-sans">
            {/* ── Page Header ── */}
            <PageHeader
                orderCount={filteredOrders.length}
                onCreateClick={() => setShowCreateModal(true)}
            />

            {/* ── Filters Bar ── */}
            <div className="flex items-center gap-3 px-6 py-3 bg-white border-b border-gray-200">
                <div className="w-52">
                    <SearchBar
                        value={search}
                        onChange={setSearch}
                        placeholder="Order ID"
                    />
                </div>

                <FilterDropdown
                    label="Filter by Domicile"
                    options={domicileOptions}
                    value={filterDomicile}
                    onChange={setFilterDomicile}
                />
                <FilterDropdown
                    label="Filter by Company"
                    options={companyOptions}
                    value={filterCompany}
                    onChange={setFilterCompany}
                />
                <FilterDropdown
                    label="Filter by Status"
                    options={STATUS_OPTIONS}
                    value={filterStatus}
                    onChange={setFilterStatus}
                />

                <button
                    onClick={handleApplyFilters}
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
                >
                    Filter
                </button>
                <button
                    onClick={handleClearFilters}
                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                >
                    Clear Filter
                </button>
            </div>

            {/* ── Main Content ── */}
            <div className="flex flex-1 min-h-0">
                {/* ── Left Sidebar: Order List ── */}
                <div className="w-[280px] flex-shrink-0 border-r border-gray-200 bg-white flex flex-col">
                    {/* Sidebar header */}
                    <div className="px-4 py-3 border-b border-gray-200 flex items-center gap-2">
                        <h2 className="text-sm font-semibold text-gray-800">Orders</h2>
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                            {filteredOrders.length}
                        </span>
                    </div>

                    {/* Order items */}
                    <div className="flex-1 overflow-y-auto">
                        {paginatedOrders.length === 0 ? (
                            <div className="p-4 text-sm text-gray-400 text-center">
                                No orders found
                            </div>
                        ) : (
                            paginatedOrders.map((order, idx) => (
                                <OrderListItem
                                    key={`${order.id}-${idx}`}
                                    order={order}
                                    isActive={idx === selectedIndex}
                                    onClick={() => setSelectedIndex(idx)}
                                />
                            ))
                        )}
                    </div>

                    {/* Pagination */}
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                </div>

                {/* ── Center Panel: Order Detail ── */}
                {selectedOrder ? (
                    <div className="flex-1 flex min-w-0">
                        <div id="order-detail-content" className="flex-1 flex flex-col min-w-0 overflow-y-auto">
                            <OrderDetailHeader order={selectedOrder} />
                            <OrderInfoGrid order={selectedOrder} />
                            <TabsBar
                                tabs={TABS}
                                activeTab={activeTab}
                                onTabChange={setActiveTab}
                            />

                            {/* Tab content */}
                            <div className="flex-1 p-6 bg-gray-50">
                                {activeTab === "Order Details" && (
                                    <div className="grid grid-cols-2 gap-6">
                                        <ReceiptSection items={selectedOrder.receipt} />
                                        <OrderHistory history={selectedOrder.orderHistory} />
                                    </div>
                                )}

                                {activeTab === "Order Requirements" && (
                                    <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                                        <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        <h3 className="text-sm font-medium text-gray-600">
                                            Order Requirements
                                        </h3>
                                        <p className="text-xs text-gray-400 mt-1">
                                            No specific requirements added for this order yet.
                                        </p>
                                    </div>
                                )}

                                {activeTab === "Contacts" && (
                                    <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                                        <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                        <h3 className="text-sm font-medium text-gray-600">
                                            Contacts
                                        </h3>
                                        <p className="text-xs text-gray-400 mt-1">
                                            Contact details associated with this order.
                                        </p>
                                    </div>
                                )}

                                {activeTab === "Documents" && (
                                    <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                                        <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                        </svg>
                                        <h3 className="text-sm font-medium text-gray-600">
                                            Documents
                                        </h3>
                                        <p className="text-xs text-gray-400 mt-1">
                                            No documents uploaded for this order.
                                        </p>
                                    </div>
                                )}

                                {activeTab === "Status History" && (
                                    <div className="max-w-lg">
                                        <OrderHistory history={selectedOrder.orderHistory} />
                                    </div>
                                )}

                                {activeTab === "Account Manager" && (
                                    <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                                        <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <h3 className="text-sm font-medium text-gray-600">
                                            Account Manager
                                        </h3>
                                        <p className="text-xs text-gray-400 mt-1">
                                            Account manager details will appear here.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* ── Right Sidebar: Contact ── */}
                        <div className="w-[260px] flex-shrink-0 border-l border-gray-200 bg-gray-50 p-4">
                            <ContactCard contact={selectedOrder.contact} />
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
                        Select an order to view details
                    </div>
                )}
            </div>

            {/* ── Create Order Modal ── */}
            <CreateOrderModal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                onSubmit={handleCreateOrder}
            />
        </div>
    );
}
