import Link from 'next/link'

export default function NotificationLayout({ children }) {
    return (
        <div>
            <nav className="flex gap-4 p-4 border-b border-gray-300">
                <Link href="/complex-dashboard" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                    All
                </Link>
                <Link href="/complex-dashboard/archived" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                    Archived
                </Link>
                <Link href="/complex-dashboard/unread" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                    Unread
                </Link>
            </nav>
            {children}
        </div>
    );
}
