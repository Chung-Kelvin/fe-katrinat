"use client";

import Link from "next/link";
import {CircleUser, Menu} from "lucide-react";

export default function Header() {

    return (
        <header className="sticky top-0 z-60 border-b mx-auto px-12 py-4 h-16 flex items-center justify-between">
            {/* LEFT */}
            <div className="flex items-center gap-3">
                <button
                    className="flex items-center gap-2 border rounded-full px-4 py-2 text-sm bg-white hover:bg-gray-50">
                    <Menu size={16}/>
                    Danh mục
                </button>
            </div>

            {/* CENTER LOGO */}
            <div className="flex items-center gap-3">
                <div className="absolute left-1/2 transform -translate-x-1/2">
                    <Link href="/" className="text-2xl font-bold">
                        <span className="text-blue-600">yo</span>
                        <span className="text-yellow-500">dy</span>
                    </Link>
                </div>

                <div
                    className="hidden md:flex items-center bg-white border rounded-full px-3 py-2 w-72 lg:visible lg:ml-auto lg:max-w-[230px]">
                    <input
                        className="outline-none text-sm w-full"
                        placeholder="Tìm kiếm"
                    />
                </div>

                {/* CART */}
                <button className="relative">
                </button>

                {/* USER */}
                <Link href="/login" className="flex items-center gap-1 text-sm">
                    <CircleUser size={18}/>
                    Đăng nhập
                </Link>

            </div>
        </header>
    );
}