import { Link } from "react-router";
import { useLocation } from "react-router";

function Header() {
    const location = useLocation()

    console.log(location.pathname)

    return (
        <div className="flex text-center justify-center items-center bg-blue-500 p-6 text-white fixed top-0 right-0 left-0 z-10 opacity-80">
            {location.pathname == "/" &&
                <Link to="history">
                    رفتن به صفحه تاریخچه همه عملیات ها
                </Link>
            }

            {location.pathname == "/history" &&
                <Link to="/">
                    رفتن به صفحه اصلی
                </Link>
            }
        </div>
    )
}

export default Header;