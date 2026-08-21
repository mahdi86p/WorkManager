// import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import { Button, ButtonGroup, Tooltip } from '@mui/material';
import { Link, useLocation } from "react-router";
import { useEffect, useState } from "react";
import ErrorBoundary from '../ErrorBoundary/ErrorBoundary';

function Header() {
    const location = useLocation()
    const [isScrolled, setIsScrolled] = useState(false);
    const pathName = location.pathname

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll);
    }, [])

    return (
        <ErrorBoundary>
            <div
                className={`flex text-center justify-between items-center backdrop-blur-sm px-2 transition-all ${isScrolled ? "py-2" : "py-4"} linear text-black shadow-b shadow-gray-300 sticky w-full top-0 right-0 left-0 z-10`}
            >
                <ButtonGroup className="flex group border-none shadow">
                    <Button
                        to="/"
                        component={Link}
                        sx={{
                            padding: 1.5,
                            bgcolor: "white",
                            color: "black",
                            border: "0px",
                            fontSize: "2xl",
                            ...(pathName == "/" && {
                                bgcolor: "black",
                                color: "white"
                            }),
                        }}
                    >
                        صفحه اصلی
                    </Button>

                    <Button
                        to="/history"
                        component={Link}
                        sx={{
                            padding: 1.5,
                            bgcolor: "white",
                            color: "black",
                            border: "0px",
                            fontSize: "2",
                            ...(pathName == "/history" && {
                                bgcolor: "black",
                                color: "white"
                            }),
                        }}
                    >
                        تاریخچه کار ها
                    </Button>
                </ButtonGroup>

                <Tooltip title={"رفتن به پروفایل"}>
                    <Link to={"/profile"}>
                        مهدی پورحسن
                    </Link>
                </Tooltip>
            </div >
        </ErrorBoundary >
    )
}

export default Header;