// handle 404 page

import { Link } from "react-router";

const Undefind = () => {
    return <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-9xl">404</h1>
        <p>.صفحه مورد نظر پیدا نشد</p>
        <Link to={"/"}>بازگشت به صفحه اصلی</Link>
    </div>
}

export default Undefind;