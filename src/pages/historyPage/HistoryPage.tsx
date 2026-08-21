import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Tooltip, Typography
} from "@mui/material";
import { Info, Search } from "@mui/icons-material"
// import { motion } from "motion/react"

import Header from "../../components/Header/Header";
// import { useGetHistoriesQuery } from "../../services/historiesApi"

import { useLazyGetHistoriesByDescriptionQuery } from "../../services/historiesApi";
// import { useEffect } from "react";
import Loading from "../../components/Loading/Loading";
import FormElement from "../../components/FormElement/FormElement";
import { useForm } from "react-hook-form"
// import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";

type History = {
    desc: string,
    work: string;
}

// schemas
const historySchema = z.object({
    search_history:
        z.string(),

    search_history_crud:
        z.string(),
});

type SearchForm = z.infer<typeof historySchema>;
// استخراج شکل تایپ اسکریپتی و تعریف تایپ برای آن برای اعتبارسنجی و تایپ هماهنگ.


function HistoryPage() {
    const [fetchHistories, { data: history, isLoading, isError }] = useLazyGetHistoriesByDescriptionQuery();
    // const [isRotating, setIsRotating] = useState(false)
    // get history from server

    console.log(history)

    const {
        handleSubmit,
        control,
    } = useForm<SearchForm>({
        resolver: zodResolver(historySchema),
        defaultValues: {
            search_history: "",
            search_history_crud: "",
        }
    });

    const handleSearch = (formData: SearchForm) => {
        fetchHistories({
            desc: formData.search_history,
            work: formData.search_history_crud
        });
    }

    useEffect(() => {

    })

    return (
        <div>
            <Header />
            {/* state managment */}
            {isLoading && <Loading />}
            {isError && <div className="flex h-screen w-full justify-center items-center absolute">خطا در دریافت داده از سرور</div>}

            {/* بعدا درست شود */}
            {/* <Tooltip
                title="پاک کردن اطلاعات فرم"
            >
                <motion.div
                    animate={{ rotate: isRotating ? 180 : 0 }}
                    transition={{ duration: .5 }}
                    className={`cursor-pointer absolute left-10 transition duration-500 ${isRotating ? "rotate-180" : ""}`}
                    onClick={() => {
                        reset({
                            search_history: "",
                            search_history_crud: ""
                        });

                        console.log(watch("search_history"));

                        setIsRotating(true)

                        setTimeout(() => {
                            setIsRotating(false)
                        }, 1500)
                    }}
                >
                    <Cached />
                </motion.div>
            </Tooltip> */}

            <form onSubmit={handleSubmit(handleSearch)} className="flex flex-col items-center justify-center max-w-100 mx-auto">
                <div className="grid grid-cols-3 p-2 gap-2">
                    <FormElement
                        fieldKey="search_history"
                        name="search_history"
                        type="text"
                        label="توضیحات عملیات"
                        control={control}
                        formClass="col-span-2"
                    />

                    <FormElement
                        fieldKey="search_history_crud"
                        name="search_history_crud"
                        type="select"
                        label="عملیات"
                        control={control}
                        options={[
                            { value: "transport" },
                            { value: "edit" },
                            { value: "add" },
                            { value: "remove" }
                        ]}
                        formClass=""
                    />
                </div>

                <Button
                    type="submit"
                    variant="contained"
                    sx={{
                        bgcolor: "black",
                        width: "100%"
                    }}
                    startIcon={<Search />}
                >
                    جستجوی تاریخچه
                </Button>
            </form>

            <TableContainer component={Paper} className="shadow-lg p-5">
                <Table className="rounded-md">
                    <TableHead className="bg-gray-100">
                        <TableRow>
                            <TableCell align="center" className="font-bold text-gray-700 w-[80%]">توضیحات (Desc)</TableCell>
                            <TableCell align="center" className="font-bold text-gray-700">عملیات (Work)</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(!history && !isLoading) &&
                            <TableRow>
                                <TableCell
                                    colSpan={2}
                                    align="center"
                                    sx={{
                                        py: 2
                                    }}
                                >
                                    <Tooltip title="برای نمایش اطلاعات تاریخچه روی دکمه جستجوی تاریخچه کلیک کنید." className="flex items-center justify-center gap-5">
                                        <Typography>
                                            <Info />
                                            تاریخچه کار ها
                                        </Typography>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        }
                        {history && history.map((item: History, index: number) => (
                            <TableRow
                                key={index}
                                className="transition-colors hover:bg-gray-200"
                            >
                                <TableCell>{item.desc}</TableCell>
                                <TableCell align="center"
                                    className={`font-mono`}
                                >{item.work}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div >
    )
}

export default HistoryPage;