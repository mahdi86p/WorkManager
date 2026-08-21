import { Card, CardContent, Typography, Button, ButtonGroup, CardActions, Tooltip } from "@mui/material"

// import icons from mateial ui
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit"
import LaunchIcon from '@mui/icons-material/Launch';

import BasicModal from "../Modal/Modal";

import FormElement from "../FormElement/FormElement";

import { useState, useEffect } from "react";
import { useUpdateTodoMutation, useDeleteTodoMutation, useGetTodoQuery, useLazyGetTodoQuery } from "../../services/todosApi";
import { Badge } from "@mui/material";
import { useCreateHistoryMutation } from "../../services/historiesApi";
import type { HistoryItem, TodoItem } from "../../types"
import Resource from "../../Resource/Resource";
import { Link } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormControl } from "@mui/material";
import { z } from "zod"

import { useAppSelector } from "../../../store/hooks"
import { useAppDispatch } from "../../../store/hooks";

import { openRemoveModal, openEditModal, closeModal } from "../../../store/uiSlice"

import { toast } from "sonner";
import Toast from "../Toast/Toast";

const todoSchema = z.object({
    todo: z
        .string()
        .trim()
        .min(3, "کار شما باید حداقل دارای سه حرف باشد")
        .max(20, "تودوی شما نمیتواند بالای بیست حرف داشته باشد")
        .regex(/^[آ-ی\s]+$/, "فقط حروف فارسی مجاز است"),

    status: z.string(),

    description: z.string().optional(),
    priority: z.string().optional()
})

type TodoForm = z.infer<typeof todoSchema>;

interface TodoColumnProps {
    status: string;
    todos: TodoItem[];
}

function TodoBox({ status, todos }: TodoColumnProps) {
    const {
        handleSubmit,
        control,
        reset
    } = useForm<TodoForm>({
        resolver: zodResolver(todoSchema),
        defaultValues: {
            todo: "",
            status: Resource.UNDTERMINED,
            description: "",
            priority: ""
        }
    });

    const [updateTodo] = useUpdateTodoMutation()
    const [createHistory] = useCreateHistoryMutation()

    const [editingTodoId, setEditingTodoId] = useState<string | null>(null)

    // Fix : for display toast for Crud
    // const [toastMessage, setToastMessage] = useState("")
    // const [toastOpen, setToastOpen] = useState("")

    const [deleteNameTodo, setDeleteNameTodo] = useState("")
    const [deleteIdTodo, setDeleteIdTodo] = useState("")

    const [deleteTodo] = useDeleteTodoMutation()


    const dispatch = useAppDispatch()

    const isRemoveModalOpen = useAppSelector(
        (state) => state.ui.modal
    )

    const handleOpenRemoveModal = (todoId: string) => dispatch(openRemoveModal(todoId))
    const handleCloseRemoveModal = () => dispatch(closeModal())

    const modal = useAppSelector((state) => state.ui.modal);

    const [
        fetchTodo,
        {
            data: selectedTodo,
            isLoading: isTodoLoading,
        },
    ] = useLazyGetTodoQuery();

    const handleOpenEditModal = async (todoId: string) => {
        dispatch(openEditModal(todoId))

        await fetchTodo(todoId)
    }
    const handleCloseEditModal = () => dispatch(closeModal())

    function allowDrop(e: React.DragEvent) {
        e.preventDefault()
    }

    function dragStartHandler(e: React.DragEvent, id: string, currentStatus: string) {
        // نگه داشتن اطلاعات مربوط به آیتم درگ شده
        e.dataTransfer.setData("text/plain", id);

        e.dataTransfer.setData("sourceStatus", currentStatus)
        // گرفتن وضعیت تودوی در حال درگ و انداختن آن داخل sourceStatus
    }

    // function openEdit(todo: TodoItem) {
    //     setEditingTodoId(todo.id)

    //     reset({
    //         todo: todo.todo || "",
    //         status: todo.status || Resource.UNDTERMINED,
    //         description: todo.description || "",
    //         priority: todo.priority || ""
    //     });
    // }

    async function dropHandler(e: React.DragEvent, targetStatus: string) {
        e.preventDefault()

        const draggedTodoId = e.dataTransfer.getData("text/plain");

        const sourceStatus = e.dataTransfer.getData("sourceStatus");


        if (draggedTodoId) {
            const targetTodo = todos.find(todo => todo.id === draggedTodoId)
            if (!targetTodo) return;

            await updateTodo({
                ...targetTodo,
                status: targetStatus
            }).unwrap()

            toast.success(`تودوی ${draggedTodoId} از وضعیت ${sourceStatus} به وضعیت ${targetStatus} انتقال پیدا کرد.`)

            saveHistory(`تودوی ${draggedTodoId} از وضعیت ${sourceStatus} به وضعیت ${targetStatus} انتقال پیدا کرد.`, "transport")
        }
    }

    async function removeTodo() {
        await deleteTodo({ deleteIdTodo }).unwrap()

        toast.success(`تودوی ${deleteNameTodo} با شناسه ${deleteIdTodo} حذف شد`)

        saveHistory(`تودوی ${deleteNameTodo} با شناسه ${deleteIdTodo} حذف شد`, "remove")

        dispatch(closeModal())
    }

    async function saveHistory(desc: string, work: string) {
        const newHistoryItem: HistoryItem = {
            desc: desc,
            work: work
        }

        await createHistory(newHistoryItem).unwrap()
    }

    async function submitEditTodo(data: TodoForm) {
        const todoId = modal.todoId;

        if (!todoId) return;

        await updateTodo({
            id: todoId,
            status: data.status,
            todo: data.todo,
            description: data.description,
            priority: data.priority
        }).unwrap();

        saveHistory(`ویرایش در تودوی ${editingTodoId} انجام شد`, "edit")

        setEditingTodoId(null)
        handleCloseEditModal()
    }

    useEffect(() => {

    }, [])

    useEffect(() => {
        if (!selectedTodo) return;

        reset({
            todo: selectedTodo.todo ?? "",
            status: selectedTodo.status ?? Resource.UNDTERMINED,
            description: selectedTodo.description ?? "",
            priority: selectedTodo.priority ?? "",
        });
    }, [selectedTodo, reset]);

    return (
        (!isTodoLoading && <>
            <Toast />
            <Card
                className={"box"}
            >
                <CardContent>
                    <Typography
                        gutterBottom
                        variant="h5"
                        component="div"
                        className="text-center p-3"
                    >
                        {status}
                    </Typography>
                    <Typography
                        component="div"
                        variant="body2"
                        sx={{
                            color: 'text.secondary',
                            height: '200px',
                            overflow: "auto",
                            boxShadow: "0px 0px 3px",
                            padding: "30px",
                            borderRadius: "10px",
                            width: "250px",
                            scrollbarWidth: "thin",
                            scrollbarColor: (theme) => `${theme.palette.divider} ${theme.palette.background.paper}`,
                            '&::-webkit-scrollbar': {
                                width: '6px',
                            },
                            '&::-webkit-scrollbar-thumb': {
                                backgroundColor: 'primary.black',
                                borderRadius: '10px',
                            },
                        }}
                        onDragOver={allowDrop}
                        onDrop={(e) => dropHandler(e, status)}>
                        {todos && todos.map((todo: TodoItem) => (
                            todo.status == status &&
                            <div className="flex items-center justify-between">
                                <div
                                    key={todo.id}
                                    id={todo.id}
                                    className={""}
                                    draggable={true}
                                    onDragStart={(e) => dragStartHandler(e, todo.id, todo.status)}
                                    onDragOver={allowDrop}
                                    onDrop={(e) => dropHandler(e, status)}
                                >{todo.todo}</div>

                                {/* mui element for actions */}
                                <CardActions>
                                    <Tooltip title="حذف تودو">
                                        <DeleteIcon
                                            fontSize="inherit" // ارث بری از پدر
                                            className={"transition hover:text-red-600"}
                                            onClick={() => {
                                                setDeleteIdTodo(todo.id)
                                                setDeleteNameTodo(todo.todo)
                                                handleOpenRemoveModal(todo.id)
                                            }}
                                        />
                                    </Tooltip>
                                    <Tooltip title="ویرایش تودو">
                                        <EditIcon
                                            fontSize="inherit"
                                            className={"transition hover:text-green-600"}
                                            onClick={() => handleOpenEditModal(todo.id)}
                                        />

                                    </Tooltip>
                                    <Tooltip title="رفتن به تودو">
                                        <Link
                                            to={`/todos/${todo.id}`}
                                        >
                                            <LaunchIcon
                                                fontSize="inherit"
                                                className={"transition hover:text-blue-600"}
                                            />
                                        </Link>

                                    </Tooltip>
                                </CardActions>
                            </div>
                        ))
                        }
                    </Typography>
                    <Badge
                        badgeContent={
                            todos.filter(todo => todo.status == status).length
                        }
                        color={
                            status == Resource.UNDTERMINED ? "secondary" :
                                status == Resource.COMPLETED ? "info" :
                                    status == Resource.IN_PROGRESS ? "warning" :
                                        status == Resource.PENDING ? "error" : "success"
                        }
                        sx={{
                            position: "absolute",
                            top: 15,
                            right: 15,
                            fontSize: "small"
                        }}
                        title={`تعداد تودو های ${status}`}
                    />
                </CardContent>
            </Card>


            <BasicModal
                open={isRemoveModalOpen.type == "remove"}
                onClose={handleCloseRemoveModal}
                title={"تاییدیه حذف"}
            >
                <Typography dir="rtl">
                    آیا از حذف تودوی
                    {" " + deleteNameTodo || "ناشناخته" + " "}
                    اطمینان دارید؟
                </Typography>
                <ButtonGroup>
                    <Button color="success" onClick={removeTodo}>بله</Button>
                    <Button color="error" onClick={handleCloseRemoveModal}>خیر</Button>
                </ButtonGroup>
            </BasicModal>

            <BasicModal
                open={modal.type === "edit"}
                onClose={handleCloseEditModal}
                title={"ویرایش تودو"}
            >
                <FormControl
                    fullWidth
                    className="flex gap-2"
                >
                    <FormElement
                        type="text"
                        fieldKey="changeName"
                        name="todo"
                        label="نام تودو"
                        control={control}
                    />

                    <FormElement
                        type="text"
                        fieldKey="changeDescription"
                        name="description"
                        label="توضیحات"
                        control={control}
                    />

                    <FormElement
                        type="select"
                        fieldKey="changeStatus"
                        options={
                            [
                                { value: "انجام شده" },
                                { value: "انجام نشده" },
                                { value: "تعیین وضعیت نشده" },
                                { value: "تمام شده" },
                                { value: "در حال انجام" },
                            ]
                        }
                        name="status"
                        label="وضعیت"
                        control={control}
                    />

                    <FormElement
                        type="select"
                        fieldKey="changePriority"
                        options={
                            [
                                { value: "بالا" },
                                { value: "متوسط" },
                                { value: "پایین" },
                            ]
                        }
                        name="priority"
                        label="اولویت"
                        control={control}
                    />

                    <ButtonGroup className="flex my-3">
                        <Button onClick={handleCloseEditModal}>بستن</Button>
                        <Button onClick={handleSubmit(submitEditTodo)}>ثبت ویرایش</Button>
                    </ButtonGroup>

                </FormControl>
            </BasicModal>
        </>)
    )
}

export default TodoBox;