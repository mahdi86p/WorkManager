import React from "react";
import Header from "../../components/Header/Header";

import {
    Button,
    FormControl,
    Box,
    Typography,
    TextField
} from "@mui/material";
import AddTask from "@mui/icons-material/AddTask";

import DatePickerImport from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

import { useGetTodosQuery, useCreateTodoMutation } from "../../services/todosApi";
import { useCreateHistoryMutation } from "../../services/historyApi";

import type { HistoryItem, TodoItem } from "../../types";
import Resource from "../../Resource/Resource";

import TodoColumn from "../../components/TodoColumn/TodoColumn";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";
import ErrorBoundary from "../../components/ErrorBoundary/ErrorBoundary";

import FormElement from "../../components/FormElement/FormElement";
import Loading from "../../components/Loading/Loading";

import Typewriter from "typewriter-effect";


const DatePicker = ((DatePickerImport as any).default || DatePickerImport) as React.ComponentType<any>;

// schemas
const todoSchema = z.object({
    todo:
        z
            .string()
            .trim()
            .min(3, "تودوی شما باید حداقل دارای سه حرف باشد")
            .max(20, "تودوی شما نمیتواند بالای بیست حرف داشته باشد")
            .regex(/^[آ-ی\s]+$/, "فقط حروف فارسی مجاز است"),

    status: z.string(),

    description:
        z
            .string()
            .trim()
            .min(20, "توضیحات تودوی شما باید حداقل دارای 20 حرف باشد")
            .max(100, "تودوی شما نمیتواند بالای 100 حرف داشته باشد")
            .regex(/^[آ-ی\s]+$/, "فقط حروف فارسی مجاز است"),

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

function HomePage() {
    const {
        handleSubmit,
        reset,
        control,
    } = useForm<TodoForm>({
        resolver: zodResolver(todoSchema),
        defaultValues: {
            todo: "",
            description: "",
            status: Resource.UNDTERMINED,
            priority: "",
            deadLine: null,
        }
    });

    const { data, isLoading, isError } = useGetTodosQuery();
    const todos: TodoItem[] = data ?? [];

    const [createTodo] = useCreateTodoMutation();
    const [createHistory] = useCreateHistoryMutation();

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
        console.log("submitted data:", data);

        const newTodo: TodoItem = {
            id: crypto.randomUUID(),
            todo: data.todo,
            status: data.status,
            description: data.description,
            priority: data.priority,
            deadLine: data.deadLine && typeof data.deadLine.format === "function"
                ? data.deadLine.format("YYYY/MM/DD")
                : data.deadLine
        };

        await createTodo(newTodo).unwrap();
        await saveHistory(`تودوی ${newTodo.todo} با شناسه ${newTodo.id} و وضعیت ${newTodo.status} ایجاد شد.`, "add");

        reset({
            todo: "",
            status: Resource.UNDTERMINED,
            description: "",
            priority: "",
            deadLine: null
        });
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
            {isLoading && <Loading />}
            {isError &&
                <div className="flex h-screen w-full justify-center items-center absolute">خطا در دریافت داده از سرور</div>
            }
            {(!isLoading && !isError) && (
                <>
                    <div className="max-w-175 mx-auto">

                        {/* Header */}

                        {/* Type with React Animation */}
                        <Box sx={{ textAlign: "center", my: 5 }}>
                            <Typography variant="h5">
                                <Typewriter
                                    onInit={(typewriter) => {
                                        typewriter
                                            .typeString('سیستم مدیریت کار ها🧾')
                                            .pauseFor(1000)
                                            .deleteAll()
                                            .typeString('لیست کار های روزانه ات رو بساز و دنبال کن😊!')
                                            .start();
                                    }}
                                    options={{
                                        loop: false,

                                    }}
                                />
                            </Typography>
                        </Box>

                        {/* Add new Todo Inputs */}
                        <FormControl
                            fullWidth
                            className="flex gap-2"
                        >
                            <div className="grid grid-cols-3 gap-1">
                                <FormElement
                                    fieldKey="work"
                                    register="todo"
                                    name="todo"
                                    formClass="col-span-2"
                                    label="ساخت کار جدید"
                                    type="text"
                                    control={control}
                                    defaultValue=""
                                />

                                <FormElement
                                    fieldKey="status"
                                    register="status"
                                    name="status"
                                    label="وضعیت"
                                    type="select"
                                    options={status}
                                    control={control}
                                    defaultValue=""
                                />
                            </div>

                            <FormElement
                                control={control}
                                name="description"
                                type="text"
                                label="توضیحات"
                                fieldKey="description"
                                defaultValue=""
                            />

                            <FormElement
                                control={control}
                                name="priority"
                                type="select"
                                label="اولویت"
                                formClass="col-span-2"
                                options={priority}
                                fieldKey="status"
                                defaultValue=""
                            />

                            <Controller
                                name="deadLine"
                                control={control}
                                render={({ field: { onChange, value }, fieldState }) => (
                                    <DatePicker
                                        calendar={persian}
                                        locale={persian_fa}
                                        value={value || ""}
                                        onChange={onChange}
                                        format="YYYY/MM/DD"
                                        calendarPosition="bottom-right"
                                        render={(valueString: string, openCalendar: () => void) => (
                                            <TextField
                                                label="تاریخ پایان"
                                                value={valueString || ""}
                                                onClick={openCalendar}
                                                onFocus={openCalendar}
                                                fullWidth
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                InputProps={{ readOnly: true }}
                                                defaultValue=""
                                            />
                                        )}
                                    />
                                )}
                            />

                            <Button
                                onClick={handleSubmit(createNewTodo)}
                                color="success"
                                variant="contained"
                                endIcon={<AddTask />}
                                type="submit"
                                sx={{
                                    mt: 2,
                                    py: 1.5,
                                    borderRadius: 2,
                                    fontSize: "1rem", // 16px
                                    boxShadow: "0 4px 12px rgba(46,125,50,0.25)",
                                    transition: "all .3s",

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
                        </FormControl>

                    </div >
                    <div className="boxes">

                        <TodoColumn
                            status={Resource.DONE}
                            todos={todos}
                        />

                        <TodoColumn
                            status={Resource.PENDING}
                            todos={todos}
                        />

                        <TodoColumn
                            status={Resource.COMPLETED}
                            todos={todos}
                        />

                        <TodoColumn
                            status={Resource.IN_PROGRESS}
                            todos={todos}
                        />

                        <TodoColumn
                            status={Resource.UNDTERMINED}
                            todos={todos}
                        />

                    </div>
                </>
            )}
        </ErrorBoundary>
    );
}

export default HomePage;