import { Link, useLocation } from "react-router";
import { useState } from "react";

function Header() {
    const location = useLocation()
    const [headerPadding, setHeaderPadding] = useState("p-4");

    window.addEventListener("load", () => {
        if (window.scrollY > 0) {
            setHeaderPadding("p-2")
        }

        else {
            setHeaderPadding("p-4")
        }
    })

    window.addEventListener("scroll", () => {
        if (window.scrollY > 0) {
            setHeaderPadding("p-2")
        }

        else {
            setHeaderPadding("p-4")
        }
    })

    return (
        <div className={`flex text-center justify-between items-center bg-white ${headerPadding} transition-all text-black sticky w-full top-0 right-0 left-0 z-10 shadow`}>
            <div className="flex gap-5">
                <Link to="/" className={location.pathname == "/" ? "bg-gray-100 p-3 rounded-md" : "p-3"}>
                    صفحه اصلی
                </Link>

                <Link to="/history" className={location.pathname == "/history" ? "bg-gray-100 p-3 rounded-md" : "p-3"}>
                    تاریخچه کار ها
                </Link>
            </div>

            <div className="font-bold">
                سیستم مدیریت کار ها🧾
            </div>
        </div>
    )
}

export default Header;