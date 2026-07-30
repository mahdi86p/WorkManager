import { Card, CardContent, Typography, Button, ButtonGroup, CardActions } from "@mui/material"

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit"
import LaunchIcon from '@mui/icons-material/Launch';
import BasicModal from "../../components/Modal/Modal";

import FormElement from "../FormElement/FormElement";

import { useState } from "react";
import { useUpdateTodoMutation, useDeleteTodoMutation } from "../../services/todosApi";
import { Badge } from "@mui/material";
import { useCreateHistoryMutation } from "../../services/historyApi";
import type { HistoryItem, TodoItem } from "../../types"
import Resource from "../../Resource/Resource";
import { Link } from "react-router"
import { Tooltip } from "@mui/material";

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormControl } from "@mui/material";
import { z } from "zod"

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

function TodoColumn({ status, todos }: TodoColumnProps) {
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

    // const [editNameTodo, setEditNameTodo] = useState("")
    const [editingTodoId, setEditingTodoId] = useState<string | null>(null)
    // const [editStatusTodo, setEditStatusTodo] = useState("")
    // const [editDescriptionTodo, setEditDescriptionTodo] = useState("")
    // const [editPriorityTodo, setEditPriorityTodo] = useState("")
    // const [editDeadLineTodo, setEditDeadLineTodo] = useState("")

    const [openEditModal, setOpenEditModal] = useState(false)
    const [openSubmitDeleteModal, setOpenSubmitDeleteModal] = useState(false)

    const [deleteNameTodo, setDeleteNameTodo] = useState("")
    const [deleteIdTodo, setDeleteIdTodo] = useState("")

    const [deleteTodo] = useDeleteTodoMutation()


    function allowDrop(e: React.DragEvent) {
        e.preventDefault()
    }

    function dragStartHandler(e: React.DragEvent, id: string, currentStatus: string) {
        // نگه داشتن اطلاعات مربوط به آیتم درگ شده
        e.dataTransfer.setData("text/plain", id);

        e.dataTransfer.setData("sourceStatus", currentStatus)
        // گرفتن وضعیت تودوی در حال درگ و انداختن آن داخل sourceStatus
    }

    function openEdit(todo: TodoItem) {
        // setEditNameTodo(todo.todo)
        // setEditStatusTodo(todo.status)
        // setEditDescriptionTodo(todo.description || "");
        // setEditPriorityTodo(todo.priority || "");
        // setEditDeadLineTodo(todo.deadLine || "");

        setOpenEditModal(true)
        setEditingTodoId(todo.id)

        reset({
            todo: todo.todo || "",
            status: todo.status || Resource.UNDTERMINED,
            description: todo.description || "",
            priority: todo.priority || ""
        });

        console.log(todo)
    }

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

            saveHistory(`تودوی ${draggedTodoId} از وضعیت ${sourceStatus} به وضعیت ${targetStatus} انتقال پیدا کرد`, "transport")
        }
    }

    async function removeTodo() {
        await deleteTodo(deleteIdTodo).unwrap()

        saveHistory(`تودوی ${deleteNameTodo} با شناسه ${deleteIdTodo} حذف شد`, "remove")
        setOpenSubmitDeleteModal(false)
    }

    async function saveHistory(desc: string, work: string) {
        const newHistoryItem: HistoryItem = {
            desc: desc,
            work: work
        }

        await createHistory(newHistoryItem).unwrap()
    }

    async function submitEditTodo(data: TodoForm) {
        if (!editingTodoId) return;

        await updateTodo({
            id: editingTodoId,
            todo: data.todo,
            status: data.status,
            description: data.description,
            priority: data.priority
        }).unwrap();

        saveHistory(`نام تودو از ${editingTodoId} به ${data.todo} تغییر کرد`, "edit")

        setOpenEditModal(false)
        setEditingTodoId(null)
    }

    return (
        <>
            <Card
                className="box">
                <CardContent>
                    <Typography
                        gutterBottom
                        variant="h5"
                        component="div"
                        className="text-center"
                    >
                        {status}
                    </Typography>
                    <Typography
                        component="div"
                        variant="body2"
                        sx={{ color: 'text.secondary', minHeight: '200px', boxShadow: "0px 0px 3px", padding: "30px", borderRadius: "10px", width: "250px" }}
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
                                    title={todo.status}
                                    onDragStart={(e) => dragStartHandler(e, todo.id, todo.status)}
                                    onDragOver={allowDrop}
                                    onDrop={(e) => dropHandler(e, status)}
                                >{todo.todo}</div>

                                {/* mui element for actions */}
                                <CardActions>
                                    <Tooltip title="حذف تودو">
                                        <DeleteIcon
                                            fontSize="inherit"
                                            className={"transition hover:text-red-600"}
                                            onClick={() => {
                                                setOpenSubmitDeleteModal(true)
                                                setDeleteIdTodo(todo.id)
                                                setDeleteNameTodo(todo.todo)
                                            }}
                                        />
                                    </Tooltip>
                                    <Tooltip title="ویرایش تودو">
                                        <EditIcon
                                            fontSize="inherit"
                                            className={"transition hover:text-green-600"}
                                            onClick={() => openEdit(todo)}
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
                open={openSubmitDeleteModal}
                onClose={() => setOpenSubmitDeleteModal(false)}
                title={"تاییدیه حذف"}
            >
                <Typography dir="rtl">
                    آیا از حذف تودوی
                    {" " + deleteNameTodo + " "}
                    اطمینان دارید؟
                </Typography>
                <ButtonGroup>
                    <Button color="success" onClick={removeTodo}>بله</Button>
                    <Button color="error" onClick={() => setOpenSubmitDeleteModal(false)}>خیر</Button>
                </ButtonGroup>
            </BasicModal>

            <BasicModal
                open={openEditModal}
                onClose={() => setOpenEditModal(false)}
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
                        <Button onClick={() => setOpenEditModal(false)}>بستن</Button>
                        <Button onClick={handleSubmit(submitEditTodo)}>ثبت ویرایش</Button>
                    </ButtonGroup>

                </FormControl>
            </BasicModal>
        </>
    )
}

export default TodoColumn;