import { useState } from "react";
import Header from "../../components/Header/Header";

import {
    Button,
    TextField,
    Select,
    MenuItem,
    Card,
    CardContent,
    Typography,
    FormControl,
    InputLabel,
    Badge,
    ButtonGroup
} from "@mui/material"

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit"

import BasicModal from "../../components/Modal/Modal";

import { useGetTodosQuery, useCreateTodoMutation, useUpdateTodoMutation, useDeleteTodoMutation } from "../../services/todosApi";
import { useCreateHistoryMutation } from "../../services/historyApi";
import Resource from "../../Resource/Resource"

import TodoColumn from "../../components/TodoColumn/TodoColumn";

import type { HistoryItem, TodoItem } from "../../types"


function HomePage() {
    const [todoValue, setTodoValue] = useState("")
    const [todoStatus, setTodoStatus] = useState("تعیین وضعیت نشده")
    const [previousStatus, setPreviousStatus] = useState("")

    const [openEditModal, setOpenEditModal] = useState(false)

    const [editNameTodo, setEditNameTodo] = useState("")
    const [editingTodoId, setEditingTodoId] = useState<string | null>(null)

    const [deleteNameTodo, setDeleteNameTodo] = useState("")
    const [deleteIdTodo, setDeleteIdTodo] = useState("")

    const [openSubmitDeleteModal, setOpenSubmitDeleteModal] = useState(false)

    const [editStatusTodo, setEditStatusTodo] = useState("")

    const { data, isLoading, error } = useGetTodosQuery()
    const todos = data ?? []

    const [createTodo] = useCreateTodoMutation()
    const [updateTodo] = useUpdateTodoMutation()
    const [deleteTodo] = useDeleteTodoMutation()

    const [createHistory] = useCreateHistoryMutation()

    console.log("data: ", data)
    // console.log("is Loading: ", isLoading)
    // console.log("error: ", error)
    // console.log("Resource : ", Resource)


    async function createNewTodo(e: Event) {
        e.preventDefault()

        if (todoValue.trim() == "") {
            return
        }

        const newTodo: TodoItem = {
            id: crypto.randomUUID(),
            todo: todoValue,
            status: todoStatus
        }

        await createTodo(newTodo).unwrap()

        setTodoValue("")
        setTodoStatus(Resource.UNDTERMINED)
        saveHistory(`تودوی ${newTodo.todo} با شناسه ${newTodo.id} و وضعیت ${newTodo.status} ایجاد شد.`, "add")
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

    async function removeTodo(e) {
        console.log(deleteNameTodo)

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

    return <>
        <div className="w-96 mx-auto mt-25">

            {/* Header */}
            <Header></Header>

            {/* Add new Todo Inputs */}
            <FormControl
                fullWidth
                className="flex gap-1"
            >
                <div className="w-full grid grid-cols-5 gap-1">
                    <InputLabel id="status-option-select-label">وضعیت</InputLabel>
                    <Select
                        fullWidth
                        labelId="status-option-select-label"
                        id="status-option-select"
                        label="وضعیت"
                        className="col-span-2"
                        onChange={(e) => setTodoStatus(e.target.value)}
                    >
                        <MenuItem
                            value={Resource.PENDING}
                        >{Resource.PENDING}</MenuItem>
                        <MenuItem
                            value={Resource.DONE}
                        >{Resource.DONE}</MenuItem>
                        <MenuItem
                            value={Resource.COMPLETED}
                        >{Resource.COMPLETED}</MenuItem>
                        <MenuItem
                            value={Resource.IN_PROGRESS}
                        >{Resource.IN_PROGRESS}</MenuItem>
                    </Select>
                    <TextField
                        className="col-span-3"
                        fullWidth
                        label="ساخت کار جدید"
                        value={todoValue}
                        onChange={(e) => setTodoValue(e.target.value)}
                    ></TextField>
                </div>
                <Button
                    onClick={createNewTodo}
                    color="success"
                    startIcon={<AddIcon />}
                    variant="outlined">
                    جدید
                </Button>
            </FormControl>

        </div>
        <div className="boxes">
            {/* تودو های انجام شده */}
            <TodoColumn
                status={Resource.DONE}
                todos={todos}
            />

            {/* تودو های انجام نشده */}
            <TodoColumn
                status={Resource.PENDING}
                todos={todos}
            />

            {/* تودو های تمام شده */}
            <TodoColumn
                status={Resource.COMPLETED}
                todos={todos}
            />

            {/* تودو های در حال انجام */}
            <TodoColumn
                status={Resource.IN_PROGRESS}
                todos={todos}
            />

            {/* تودو های تعیین وضعیت نشده */}
            <TodoColumn
                status={Resource.UNDTERMINED}
                todos={todos}
            />
        </div>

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
}

export default HomePage;