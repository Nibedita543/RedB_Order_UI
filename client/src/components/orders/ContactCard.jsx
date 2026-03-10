/**
 * ContactCard — Displays the primary contact for an order.
 * Shows avatar (initials), name, role, phone, email, and address.
 *
 * @param {Object} contact - Contact data object.
 */
export default function ContactCard({ contact }) {
    if (!contact) return null;

    // Generate initials from contact name
    const initials = contact.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase();

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-5">
            {/* Avatar + name */}
            <div className="flex flex-col items-center text-center mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-lg font-bold mb-3">
                    {initials}
                </div>
                <h3 className="text-sm font-semibold text-gray-900">{contact.name}</h3>
                <span className="text-xs text-green-600 font-medium mt-0.5">
                    {contact.role}
                </span>
            </div>

            {/* Contact details */}
            <div className="space-y-3 text-sm">
                {/* Phone */}
                <div className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-gray-600">{contact.phone}</span>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-blue-600 break-all">{contact.email}</span>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-gray-600 leading-relaxed">{contact.address}</span>
                </div>
            </div>
        </div>
    );
}
