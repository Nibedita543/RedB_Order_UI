import html2pdf from "html2pdf.js";
import StatusBadge from "../common/StatusBadge";

/**
 * OrderDetailHeader — Top section of the order detail panel.
 * Shows order ID, status, company, domicile, and action buttons.
 *
 * @param {Object} order - The selected order.
 */
export default function OrderDetailHeader({ order }) {
    const handleDownloadPdf = () => {
        const element = document.getElementById("order-detail-content");
        if (!element) return;

        const options = {
            margin: 0.5,
            filename: `Order_${order.id}.pdf`,
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, logging: false },
            jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
        };

        html2pdf().set(options).from(element).output('bloburl').then((url) => {
            window.open(url, '_blank');
        });
    };

    return (
        <div className="px-6 py-4 border-b border-gray-200 bg-white">
            {/* Top row: ID + status + meta + Buttons */}
            <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-3">
                    <h2 className="text-lg font-bold text-gray-900">#{order.id}</h2>
                    <StatusBadge status={order.status} />
                </div>

                {/* Action buttons moved here */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Print
                    </button>
                    <button
                        onClick={handleDownloadPdf}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Save as PDF
                    </button>
                </div>
            </div>

            <p className="text-sm text-gray-500">
                {order.company} | {order.domicile} –{" "}
                <span className="text-blue-600 cursor-pointer hover:underline">
                    Contact_Person
                </span>
            </p>
        </div>
    );
}
