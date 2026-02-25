// app/(auth)/layout.js
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

function NavLink({ href, children }) {
    const pathname = usePathname();
    const isActive = pathname === href || pathname.startsWith(`${href}/`);
    const base = "px-3 py-2 rounded-md transition-colors";
    const active = "bg-blue-100 text-blue-700";
    const inactive = "text-gray-700 hover:text-gray-900 hover:bg-gray-100";
    return (
        <Link href={href} aria-current={isActive ? "page" : undefined} className={`${base} ${isActive ? active : inactive}`}>
            {children}
        </Link>
    );
}

export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                <nav className="flex justify-center gap-3 mb-6">
                    <NavLink href="/login">Login</NavLink>
                    <NavLink href="/register">Register</NavLink>
                </nav>
                {children}
            </div>
        </div>
    );
}
