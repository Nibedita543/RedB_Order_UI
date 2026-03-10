import { useState } from "react";
import Modal from "../common/Modal";

/**
 * CreateOrderModal — Form modal for creating a new order.
 * Collects basic order info and calls the onSubmit handler.
 *
 * @param {boolean} isOpen - Whether the modal is visible.
 * @param {function} onClose - Called when the modal should close.
 * @param {function} onSubmit - Called with the new order data object.
 */
const INITIAL_FORM = {
    company: "",
    domicile: "",
    serviceLevel: "Standard Service",
    requester: "",
    requesterEmailId: "",
    placedBy: "",
    poExternalId: "",
    expectedDate: "",
    status: "Draft",
};

export default function CreateOrderModal({ isOpen, onClose, onSubmit }) {
    const [form, setForm] = useState({ ...INITIAL_FORM });

    function handleChange(field, value) {
        setForm((prev) => ({ ...prev, [field]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit({
            ...form,
            contact: {
                name: "Alex Englard",
                role: "Primary",
                phone: "2123874901",
                email: "alex@vstatefilings.com",
                address: "301 Mill Road Suite U-5 Hewlett, NY 11557",
                avatar: "",
            },
            receipt: [],
            completionDate: "",
        });
        setForm({ ...INITIAL_FORM });
        onClose();
    }

    const inputClass =
        "w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create new order">
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Company */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Company Name
                    </label>
                    <input
                        type="text"
                        required
                        value={form.company}
                        onChange={(e) => handleChange("company", e.target.value)}
                        className={inputClass}
                        placeholder="Enter company name"
                    />
                </div>

                {/* Domicile + Service Level */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Domicile
                        </label>
                        <select
                            value={form.domicile}
                            onChange={(e) => handleChange("domicile", e.target.value)}
                            className={inputClass}
                            required
                        >
                            <option value="">Select state</option>
                            <option value="Delaware">Delaware</option>
                            <option value="New York">New York</option>
                            <option value="California">California</option>
                            <option value="Texas">Texas</option>
                            <option value="Florida">Florida</option>
                            <option value="Nevada">Nevada</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Service Level
                        </label>
                        <select
                            value={form.serviceLevel}
                            onChange={(e) => handleChange("serviceLevel", e.target.value)}
                            className={inputClass}
                        >
                            <option value="Standard Service">Standard Service</option>
                            <option value="Same Day Service">Same Day Service</option>
                        </select>
                    </div>
                </div>

                {/* Placed By + Requester */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Placed By
                        </label>
                        <input
                            type="text"
                            required
                            value={form.placedBy}
                            onChange={(e) => handleChange("placedBy", e.target.value)}
                            className={inputClass}
                            placeholder="Customer name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Requester
                        </label>
                        <input
                            type="text"
                            required
                            value={form.requester}
                            onChange={(e) => handleChange("requester", e.target.value)}
                            className={inputClass}
                            placeholder="Requester name"
                        />
                    </div>
                </div>

                {/* Email + PO ID */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Requester Email
                        </label>
                        <input
                            type="email"
                            required
                            value={form.requesterEmailId}
                            onChange={(e) => handleChange("requesterEmailId", e.target.value)}
                            className={inputClass}
                            placeholder="email@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            PO/External ID
                        </label>
                        <input
                            type="text"
                            value={form.poExternalId}
                            onChange={(e) => handleChange("poExternalId", e.target.value)}
                            className={inputClass}
                            placeholder="External Reference ID"
                        />
                    </div>
                </div>

                {/* Expected Date */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Expected Date
                    </label>
                    <input
                        type="date"
                        value={form.expectedDate}
                        onChange={(e) => handleChange("expectedDate", e.target.value)}
                        className={inputClass}
                    />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
                    >
                        Create Order
                    </button>
                </div>
            </form>
        </Modal>
    );
}
