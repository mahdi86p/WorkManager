import React, { useState } from "react";
import Header from "../../components/Header/Header";
import TableRowsIcon from '@mui/icons-material/TableRows';
import WidgetsIcon from '@mui/icons-material/Widgets';

import {
    Button,
    FormControl,
    Box,
    Typography,
    TextField,
    Tooltip,
    ToggleButtonGroup, ToggleButton
} from "@mui/material";
import AddTask from "@mui/icons-material/AddTask";
import CachedIcon from '@mui/icons-material/Cached';

import DatePickerImport from "react-multi-date-picker";

import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

import { useGetTodosQuery, useCreateTodoMutation } from "../../services/todosApi";
import { useCreateHistoryMutation } from "../../services/historiesApi";

import type { HistoryItem, TodoItem } from "../../types";
import Resource from "../../Resource/Resource";

// import TodoColumn from "../../components/TodoBoxes/TodoBoxes";
import TodoBox from "../../components/TodoBoxes/TodoBox";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";
import ErrorBoundary from "../../components/ErrorBoundary/ErrorBoundary";

import FormElement from "../../components/FormElement/FormElement";
import Loading from "../../components/Loading/Loading";

import Typewriter from "typewriter-effect";
import { Link } from "react-router-dom"

import Toast from "../../components/Toast/Toast";
import { motion } from "motion/react"
import { toast } from "sonner";

import TodoTable from "../../components/TodoTable/TodoTable";

const DatePicker = ((DatePickerImport as any).default || DatePickerImport) as React.ComponentType<any>;
// (DatePickerImport as any).default ایمپورت کامپوننت دیت پیکر واقعی

// schemas
const todoSchema = z.object({
    todo:
        z
            .string()
            .trim()
            .min(3, "تودوی شما باید حداقل دارای سه حرف باشد")
            .max(20, "تودوی شما نمیتواند بالای بیست حرف داشته باشد")
            .regex(/^[آ-ی\s]+$/, "فقط حروف فارسی مجاز است"),
    // ^ = ابتدای رشته
    // s = white space
    // + = یک بار یا بیشتر
    // $ = انتهای رشته

    status: z.string(),

    description:
        z
            .string()
            .min(20, "توضیحات تودوی شما باید حداقل دارای 20 حرف باشد")
            .max(100, "تودوی شما نمیتواند بالای 100 حرف داشته باشد")
            .regex(/^[آ-ی\s]+$/, "فقط حروف فارسی مجاز است")
    ,

    priority:
        z
            .string()
            .optional(),

    deadLine:
        z
            .any()
            .nullable()
            .optional(),
});

type TodoForm = z.infer<typeof todoSchema>;
// استخراج شکل تایپ اسکریپتی و تعریف تایپ برای آن برای اعتبارسنجی و تایپ هماهنگ.

function HomePage() {

    const [toastMessage, setToastMessage] = useState("");
    const [isRotating, setIsRotating] = useState(false)

    const {
        handleSubmit,
        reset,
        control,
    } = useForm<TodoForm>({
        resolver: zodResolver(todoSchema),
        defaultValues: {
            todo: "",
            description: "",
            status: "",
            priority: "",
            deadLine: null,
        }
    });

    const { data, isLoading, isError } = useGetTodosQuery();
    const todos: TodoItem[] = data ?? [];

    const [createTodo] = useCreateTodoMutation();
    const [createHistory] = useCreateHistoryMutation();

    const [mode, setMode] = useState<"table" | "box">("box")

    const status = [
        { value: Resource.UNDTERMINED },
        { value: Resource.COMPLETED },
        { value: Resource.IN_PROGRESS },
        { value: Resource.PENDING },
        { value: Resource.DONE }
    ];

    const priority = [
        { value: Resource.HIGH },
        { value: Resource.MEDIUM },
        { value: Resource.LOW }
    ];

    async function createNewTodo(data: TodoForm) {
        const newTodo: TodoItem = {
            id: crypto.randomUUID(),
            todo: data.todo,
            status: data.status || Resource.UNDTERMINED,
            description: data.description,
            priority: data.priority,
            // آیا ددلاین موجود و داخل ددلاین تابع فرمت وجود دارد؟
            deadLine: data.deadLine && typeof data.deadLine.format === "function"
                ? data.deadLine.format("YYYY/MM/DD")
                : data.deadLine
        };

        await createTodo(newTodo).unwrap();
        await saveHistory(`تودوی ${newTodo.todo} با شناسه ${newTodo.id} و وضعیت ${newTodo.status} ایجاد شد.`, "add");

        toast.success(`تودوی ${newTodo.todo} با وضعیت ${newTodo.status} ایجاد شد`)

        reset({
            todo: "",
            status: "",
            description: "",
            priority: "",
            deadLine: null
        });

        setIsRotating(true)
        setTimeout(() => setIsRotating(false), 500)
    }

    async function saveHistory(desc: string, work: string) {
        const newHistoryItem: HistoryItem = {
            desc: desc,
            work: work
        };

        await createHistory(newHistoryItem).unwrap();
    }

    return (
        <ErrorBoundary>
            <Header />
            {toastMessage &&
                <Toast />
            }

            {isLoading && <Loading />}
            {isError &&
                <div className="flex h-screen w-full justify-center items-center absolute">خطا در دریافت داده از سرور</div>
            }
            {(!isLoading && !isError) && (
                <>
                    <div className="max-w-175 mx-auto">

                        {/* Type with typewritter effect */}
                        <Box sx={{ textAlign: "center", my: 5, display: "flex", justifyContent: "center", position: "relative" }}>
                            <Typography variant="h5">
                                <Typewriter
                                    onInit={(typewriter) => {
                                        typewriter
                                            .typeString('سیستم مدیریت کار ها🧾')
                                            .pauseFor(800)
                                            .deleteAll()
                                            .typeString('لیست کار های روزانه ات رو بساز و دنبال کن😊!')
                                            .start();
                                    }}
                                    options={{
                                        loop: false,
                                    }}
                                />
                            </Typography>
                            <Tooltip
                                title="پاک کردن اطلاعات فرم"
                            >
                                <motion.div
                                    animate={{ rotate: isRotating ? 180 : 0 }}
                                    transition={{ duration: .5 }}
                                    className={`cursor-pointer absolute left-10 transition duration-500 ${isRotating ? "rotate-180" : ""}`}
                                    onClick={() => {
                                        reset({
                                            todo: "",
                                            status: "",
                                            description: "",
                                            priority: "",
                                            deadLine: null
                                        });

                                        setIsRotating(true)

                                        setTimeout(() => {
                                            setIsRotating(false)
                                        }, 1500)
                                    }}
                                >
                                    <CachedIcon />
                                </motion.div>
                            </Tooltip>
                        </Box>

                        {/* Add new Todo Inputs */}
                        <FormControl
                            fullWidth
                            className="flex gap-2"
                        >
                            <div className="grid grid-cols-3 gap-2 w-[80%] mx-auto">
                                <FormElement
                                    fieldKey="work"
                                    register="todo"
                                    name="todo"
                                    label="ساخت کار جدید"
                                    type="text"
                                    control={control}
                                />

                                <FormElement
                                    control={control}
                                    name="description"
                                    formClass="col-span-2"
                                    type="text"
                                    label="توضیحات"
                                    fieldKey="description"
                                />

                                <FormElement
                                    fieldKey="status"
                                    register="status"
                                    name="status"
                                    label="وضعیت"
                                    type="select"
                                    options={status}
                                    control={control}
                                />

                                <FormElement
                                    control={control}
                                    name="priority"
                                    type="select"
                                    label="اولویت"
                                    formClass="col-span-2"
                                    options={priority}
                                    fieldKey="status"
                                />

                                <Controller
                                    name="deadLine"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <DatePicker
                                            value={field.value || ""}
                                            onChange={field.onChange}
                                            calendar={persian}
                                            locale={persian_fa}
                                            format="YYYY/MM/DD"
                                            calendarPosition="bottom-right"
                                            render={(valueString: string, openCalendar: () => void) => (
                                                <TextField
                                                    label="مهلت انجام"
                                                    value={valueString || ""}
                                                    onClick={openCalendar}
                                                    onFocus={openCalendar}
                                                    fullWidth
                                                    error={!!fieldState.error}
                                                    helperText={fieldState.error?.message}
                                                    onKeyDown={(e) => {
                                                        if (e.key == "Backspace") {
                                                            field.onChange("")
                                                        }
                                                    }}
                                                    slotProps={{
                                                        input: {
                                                            readOnly: true
                                                        }
                                                    }}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                <Button
                                    className="col-span-3"
                                    onClick={handleSubmit(createNewTodo)}
                                    variant="contained" // outlined by default
                                    endIcon={<AddTask />}
                                    type="submit"
                                    sx={{
                                        py: 1.5,
                                        borderRadius: 2,
                                        fontSize: "1rem", // 16px
                                        boxShadow: "0 4px 12px rgba(0,0,0,0)",
                                        transition: "all .3s",
                                        background: "black",
                                        backdropFilter: "blur(10px)",

                                        "&:hover": {
                                            transform: "translateY(-2px)",
                                            boxShadow: "0 8px 20px rgba(46,125,50,0.4)",
                                        },

                                        "&:active": {
                                            transform: "scale(0.98)",
                                        }
                                    }}
                                >
                                    ایجاد تودو
                                </Button>
                            </div>
                        </FormControl>

                    </div >

                    <ToggleButtonGroup
                        value={mode}
                        exclusive
                        onChange={(_, value) => {
                            if (value) setMode(value);
                        }}
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            paddingTop: "50px",
                            width: "400px",
                            mx: "auto"
                        }}
                    >
                        <Tooltip title={"نشان دادن اطلاعات در باکس"}>
                            <ToggleButton
                                value="box"
                                onClick={() => setMode("box")}
                                className="w-full"
                            >
                                <WidgetsIcon />
                            </ToggleButton>
                        </Tooltip>

                        <Tooltip title={"نشان دادن اطلاعات در جدول"}>
                            <ToggleButton
                                value="table"
                                onClick={() => setMode("table")}
                                className="w-full"
                            >
                                <TableRowsIcon />
                            </ToggleButton>
                        </Tooltip>
                    </ToggleButtonGroup>


                    {mode === "box" ? (
                        <div className="boxes">
                            <TodoBox
                                status={Resource.DONE}
                                todos={todos}
                            />

                            <TodoBox
                                status={Resource.PENDING}
                                todos={todos}
                            />

                            <TodoBox
                                status={Resource.COMPLETED}
                                todos={todos}
                            />

                            <TodoBox
                                status={Resource.IN_PROGRESS}
                                todos={todos}
                            />

                            <TodoBox
                                status={Resource.UNDTERMINED}
                                todos={todos}
                            />
                        </div>
                    ) : (
                        <TodoTable
                            status={
                                [Resource.DONE,
                                Resource.PENDING,
                                Resource.COMPLETED,
                                Resource.IN_PROGRESS,
                                Resource.UNDTERMINED]
                            }
                            todos={todos}
                        />
                    )}



                    <div className="flex justify-between items-center p-5 bg-black text-white">
                        <div>
                            توسعه داده شده توسط شرکت MP
                        </div>
                        <Tooltip
                            title="لینک گیت هاب"
                        >
                            <Link to={"https://github.com/mahdi86p?tab=overview&from=2025-12-01&to=2025-12-31"}>
                                <svg
                                    data-component="Octicon"
                                    aria-hidden="true"
                                    focusable="false"
                                    viewBox="0 0 24 24"
                                    width="32"
                                    height="32"
                                    fill="currentColor"
                                    display="inline-block"
                                    overflow="visible">
                                    <path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943">
                                    </path>
                                </svg>
                            </Link>
                        </Tooltip>
                    </div>
                </>
            )
            }
        </ErrorBoundary >
    );
}

export default HomePage;