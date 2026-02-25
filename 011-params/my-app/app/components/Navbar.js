
"use client";
import React from 'react'
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname();
    return (
        <div>Navbar
            <h1>you are in {pathname}</h1>
        </div>
    )
}

export default Navbar