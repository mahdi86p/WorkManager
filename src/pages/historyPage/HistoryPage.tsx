import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper
} from "@mui/material";
import Header from "../../components/Header/Header";
import { useGetHistoryQuery } from "../../services/historyApi"

function HistoryPage() {
    const { data, isLoading, isError } = useGetHistoryQuery();
    const history = data ?? []
    // get history from server

    return (
        <div dir="rtl">
            <Header />
            {isLoading && <div>در حال دریافت داده از سرور ...</div>}
            {isError && <div>خطا در دریافت داده از سرور</div>}
            {/* state managment */}

            <TableContainer component={Paper} className="shadow-lg rounded-lg mt-18">
                <Table>
                    <TableHead className="bg-gray-100">
                        <TableRow>
                            <TableCell align="center" className="font-bold text-gray-700">توضیحات (Desc)</TableCell>
                            <TableCell align="center" className="font-bold text-gray-700">عملیات (Work)</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {history.map((item, index) => (
                            <TableRow
                                key={index}
                                className="transition-colors hover:bg-gray-200"
                            >
                                <TableCell align="right">{item.desc}</TableCell>
                                <TableCell align="center"
                                    className={`font-mono`}>{item.work}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div >
    )
}

export default HistoryPage;