import { Card, CardContent, Typography, Button, ButtonGroup, TextField } from "@mui/material"

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit"

import BasicModal from "../../components/Modal/Modal";

import { useState } from "react";
import { useUpdateTodoMutation, useDeleteTodoMutation } from "../../services/todosApi";
import { Badge } from "@mui/material";
import { useCreateHistoryMutation } from "../../services/historyApi";
import type { HistoryItem, TodoItem } from "../../types"
import Resource from "../../Resource/Resource";

interface Todos {
    id: string;
    todo: string;
    status: string;
}

function TodoColumn({ status, todos }: Todos) {
    const [updateTodo] = useUpdateTodoMutation()
    const [createHistory] = useCreateHistoryMutation()

    const [editNameTodo, setEditNameTodo] = useState("")
    const [editingTodoId, setEditingTodoId] = useState<string | null>(null)
    const [editStatusTodo, setEditStatusTodo] = useState("")

    const [openEditModal, setOpenEditModal] = useState(false)
    const [openSubmitDeleteModal, setOpenSubmitDeleteModal] = useState(false)

    const [deleteNameTodo, setDeleteNameTodo] = useState("")
    const [deleteIdTodo, setDeleteIdTodo] = useState("")

    const [deleteTodo] = useDeleteTodoMutation()


    function allowDrop(e: React.DragEvent) {
        e.preventDefault()
    }

    function dragStartHandler(e: React.DragEvent, id: string, currentStatus: string) {
        e.dataTransfer.setData("text/plain", id);

        e.dataTransfer.setData("sourceStatus", currentStatus)
    }

    function openEdit(todo: TodoItem) {
        setEditingTodoId(todo.id)
        setEditNameTodo(todo.todo)
        setEditStatusTodo(todo.status)
        setOpenEditModal(true)

        console.log(editingTodoId)
        console.log(todo.id)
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

    async function submitEditTodo() {
        if (!editingTodoId) return;

        await updateTodo({
            id: editingTodoId,
            todo: editNameTodo,
            status: editStatusTodo
        }).unwrap();

        saveHistory(`نام تودو از ${editingTodoId} به ${editNameTodo} تغییر کرد`, "edit")

        setOpenEditModal(false)
        setEditingTodoId(null)
    }


    return (
        <>
            <Card
                sx={{ maxWidth: 345 }}
                className="box">
                <CardContent>
                    <Typography
                        gutterBottom
                        variant="h5"
                        component="div"
                    >
                        {status} کامپوننت
                    </Typography>
                    <Typography
                        component="div"
                        variant="body2"
                        sx={{ color: 'text.secondary', minHeight: '99px' }}
                        onDragOver={allowDrop}
                        onDrop={(e) => dropHandler(e, status)}>
                        {todos.map((todo: TodoItem) => (
                            todo.status == status &&
                            <div className="flex items-center justify-between">
                                <div>
                                    <DeleteIcon
                                        fontSize="inherit"
                                        className={"transition hover:text-red-600"}
                                        onClick={() => {
                                            setOpenSubmitDeleteModal(true)
                                            setDeleteIdTodo(todo.id)
                                            setDeleteNameTodo(todo.todo)
                                        }}
                                    />
                                    <EditIcon
                                        fontSize="inherit"
                                        className={"transition hover:text-green-600"}
                                        onClick={() => openEdit(todo)}
                                    />
                                </div>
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
                            </div>
                        ))}
                    </Typography>
                    <Badge
                        badgeContent={
                            todos.filter(todo => todo.status == status).length
                        }
                        color={
                            status == Resource.UNDTERMINED ? "secondary" : 
                            status == Resource.COMPLETED ? "info" : 
                            status == Resource.IN_PROGRESS ? "warning" :
                            status == Resource.PENDING ? "error"  : "success"
                        }
                        sx={{
                            position: "absolute",
                            top: 15,
                            right: 15,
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
                    از حذف تودوی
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
                title={"ویرایش"}
            >
                <TextField
                    label="تغییر نام تودو"
                    value={editNameTodo}
                    onChange={(e) => setEditNameTodo(e.target.value)}
                />
                <ButtonGroup className="w-full">
                    <Button onClick={() => setOpenEditModal(false)} className=''>بستن</Button>
                    <Button onClick={submitEditTodo}>ثبت ویرایش</Button>
                </ButtonGroup>
            </BasicModal>
        </>
    )
}

export default TodoColumn;