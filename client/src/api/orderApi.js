import axios from "axios";

/**
 * API service layer for orders.
 * All API calls go through this module,
 * making it easy to swap the base URL when connecting to a real backend.
 */
const API_BASE = "/api";

const api = axios.create({
    baseURL: API_BASE,
    headers: { "Content-Type": "application/json" },
});

/**
 * Fetch all orders with optional filters.
 * @param {Object} filters - { search, status, company, domicile }
 * @returns {Promise<Array>} - list of orders
 */
export async function fetchOrders(filters = {}) {
    const params = {};
    if (filters.search) params.search = filters.search;
    if (filters.status) params.status = filters.status;
    if (filters.company) params.company = filters.company;
    if (filters.domicile) params.domicile = filters.domicile;

    const { data } = await api.get("/orders", { params });
    return data.data;
}

/**
 * Fetch a single order by ID.
 * @param {string} orderId
 * @returns {Promise<Object>} - single order
 */
export async function fetchOrderById(orderId) {
    const { data } = await api.get(`/orders/${orderId}`);
    return data.data;
}

/**
 * Create a new order.
 * @param {Object} orderData
 * @returns {Promise<Object>} - created order
 */
export async function createOrder(orderData) {
    const { data } = await api.post("/orders", orderData);
    return data.data;
}
