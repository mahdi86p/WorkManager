// Managment Single Todo Page

import { useParams } from "react-router";
import ErrorBoundary from "../../components/ErrorBoundary/ErrorBoundary";
import Header from "../../components/Header/Header";
import Resource from "../../Resource/Resource";
import FormElement from "../../components/FormElement/FormElement";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import type { HistoryItem } from "../../types";
import { Button } from "@mui/material";
import { Tooltip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import {
    useCreateHistoryMutation
} from "../../services/historiesApi"
import {
    useCreateNoteMutation,
    useRemoveNoteMutation,
    useUpdateNoteMutation,
    useGetNotesQuery
} from "../../services/notesApi";
import {
    useGetTodoQuery
} from "../../services/todosApi";

import Delete from "@mui/icons-material/Delete"
import Edit from "@mui/icons-material/Edit"
import Loading from "../../components/Loading/Loading";
import Chip from "@mui/material/Chip";
import { Typography } from "@mui/material";
import { ButtonGroup } from "@mui/material";

import BasicModal from "../../components/Modal/Modal";
import { useState } from "react";

const commentSchema = z.object({
    note:
        z
            .string()
            .trim()
            .min(3, "یادداشت شما باید حداقل دارای سه حرف باشد")
            .max(20, "یادداشت شما نمیتواند بالای بیست حرف داشته باشد")
            .regex(/^[آ-ی\s]+$/, "فقط حروف فارسی مجاز است"),

});

enum Modal {
    Add = "Add",
    Edit = "Edit",
    Delete = "Delete",
}

type NoteForm = z.infer<typeof commentSchema>;

type NoteItem = {
    id: number;
    todoId: string;
    noteId: string;
    noteMessage: string;
    createdAt?: string;
    updatedAt?: string;
    provity?: string;
}

function TodoPage() {
    const { todoId } = useParams()

    const { data: notes, isLoading: notesLoading, isError: notesError } = useGetNotesQuery(todoId!)
    const { data: todo, isLoading: todoLoading, isError: todosError } = useGetTodoQuery(todoId)

    const [createHistory] = useCreateHistoryMutation();
    const [createNote] = useCreateNoteMutation();
    const [deleteNote] = useRemoveNoteMutation()
    const [updateNote] = useUpdateNoteMutation()

    const [openDeleteNoteModal, setOpenDeleteNoteModal] = useState(false)
    const [openEditNoteModal, setOpenEditNoteModal] = useState(false)

    const [deleteNoteName, setDeletedNoteName] = useState("")

    const [deleteNoteId, setDeleteNoteId] = useState<number | null>(null)
    const [editNoteId, setEditNoteId] = useState<number | null>(null)

    const [selectedNote, setSelectedNote] = useState(null)

    const {
        handleSubmit,
        reset,
        control
    } = useForm<NoteForm>({
        resolver: zodResolver(commentSchema),
        defaultValues: {
            note: ""
        },
    });

    const editForm = useForm<NoteForm>({
        resolver: zodResolver(commentSchema),
        defaultValues: {
            note: "ویرایش یادداشت"
        },
    });

    async function putNewNote(data: NoteForm) {
        const randomNumber = crypto.randomUUID()

        const newNote: NoteItem = {
            id: randomNumber,
            todoId: todoId,
            noteId: randomNumber,
            noteMessage: data.note
        };

        await createNote(newNote).unwrap();
        await saveHistory(`یادداشت ${newNote.noteMessage} گذاشته شد`, "add");

        reset({
            note: ""
        });
    }

    async function saveHistory(desc: string, work: string) {
        const newHistoryItem: HistoryItem = {
            desc: desc,
            work: work
        };

        await createHistory(newHistoryItem).unwrap();
    }

    async function removeNoteFuction() {
        if (!deleteNoteId) return;

        await deleteNote(deleteNoteId!).unwrap()
        await saveHistory(`یادداشت ${deleteNoteName} با شناسه ${deleteNoteId} حذف شد`, "remove")
        closeDeleteNoteModal()
    }

    async function submitEditNote(data: NoteForm) {
        if (!selectedNote) return;

        await updateNote({
            ...selectedNote,
            noteMessage: data.note
        }).unwrap()

        closeEditNoteModal()
    }

    function handleOpenModal(modal: Modal) {
        switch (modal) {
            case Modal.Edit:
                setOpenEditNoteModal(true)
                break;
            case Modal.Delete:
                setOpenDeleteNoteModal(true)
                break;
            default:
                console.error("Error : This modal is undefind")
                break;
        }
    }

    function closeDeleteNoteModal() {
        setOpenDeleteNoteModal(false)
    }

    function closeEditNoteModal() {
        setOpenEditNoteModal(false)
    }

    return (
        <ErrorBoundary>
            <Header></Header>
            {(todoLoading || notesLoading) && <Loading />}
            {todosError && <div className="flex items-center justify-center">تودوی مورد نظر شما پیدا نشد</div>}
            {(!todoLoading && todo) &&
                <>
                    <div className="flex flex-col gap-5 p-5 justify-center mt-10 w-100 mx-auto rounded-md shadow-md">
                        <div className="flex flex-col gap-1">
                            <h3 className="text-md font-bold">آیدی</h3>
                            <h3 className="text-sm">{todo?.id}</h3>
                        </div>

                        <div className="flex flex-col gap-1">
                            <h3 className="text-md font-bold">تودو</h3>
                            <h3 className="text-sm">{todo?.todo}</h3>
                        </div>

                        <div className="flex flex-col gap-1">
                            <h3 className="text-md font-bold">وضعیت</h3>
                            <h3 className={`text-sm ${todo?.status == Resource.UNDTERMINED ? "text-gray-500" : Resource.PENDING ? "text-red-500" : Resource.IN_PROGRESS ? "text-green-500" : Resource.DONE ? "text-green-600" : Resource.COMPLETED ? "text-gray-600" : ""}`}>{todo?.status}</h3>
                        </div>

                        <div className="flex flex-col gap-1">
                            <h3 className="text-md font-bold">توضیحات</h3>
                            <h3 className="text-sm">{todo?.description || "فاقد توضیحات"}</h3>
                        </div>

                        {todo?.priority &&
                            <Tooltip title={"اولویت"}>
                                <Chip
                                    label={todo?.priority}
                                    size="small"
                                />
                            </Tooltip>
                        }
                    </div>


                    <div className="mx-10 my-25 shadow-sm p-5 rounded-md min-h-[300px]">
                        <h3 className="font-bold text-xl text-center">یادداشت ها ({notes?.length || 0})</h3>
                        <div className="flex flex-col gap-2">
                            {notes?.length ? notes.map(note => (
                                <div className={`flex justify-between items-center p-2 rounded-md hover:bg-gray-50 transition-all`} key={note.noteId}>
                                    <div>
                                        {note.noteMessage}
                                    </div>
                                    <div>
                                        <Tooltip title="حذف یادداشت">
                                            <Delete
                                                sx={{
                                                    fontSize: "15px",
                                                    color: "gray",
                                                    "&:hover": {
                                                        color: "red",
                                                    },
                                                }}
                                                onClick={() => {
                                                    handleOpenModal(Modal.Delete)
                                                    setDeletedNoteName(note.noteMessage)
                                                    setDeleteNoteId(note.id)
                                                }}
                                            />
                                        </Tooltip>

                                        <Tooltip title="ویرایش یادداشت">
                                            <Edit
                                                sx={{
                                                    fontSize: "15px",
                                                    color: "gray",
                                                    "&:hover": {
                                                        color: "green",
                                                    },
                                                }}
                                                onClick={() => {
                                                    handleOpenModal(Modal.Edit)
                                                    setEditNoteId(note.id)
                                                    setSelectedNote(note)
                                                    editForm.reset({
                                                        note: note.noteMessage
                                                    });
                                                }}
                                            />
                                        </Tooltip>
                                    </div>
                                </div>
                            )) : <h1 className="flex h-50 justify-center items-center">اولین یادداشت را ثبت کنید🧾</h1>}
                        </div>
                    </div>

                    <div className="flex justify-center items-center fixed bottom-7 left-7 right-7">
                        <FormElement
                            name="note"
                            register="note"
                            type="text"
                            label="یادداشت"
                            fieldKey="note"
                            control={control}
                            formClass="bg-white"
                        />

                        <Button
                            onClick={handleSubmit(putNewNote)}
                            color="info"
                            sx={{
                                border: "1px solid",
                                width: "180px",
                                padding: "15px",
                                margin: "3px",
                                background: "white"
                            }}
                            endIcon={<AddIcon />}
                            type="submit"
                        >
                            افزودن یادداشت
                        </Button>
                    </div>
                </>
            }

            <BasicModal
                open={openDeleteNoteModal}
                onClose={closeDeleteNoteModal}
                title="حذف یادداشت"
            >
                <Typography dir="rtl">
                    آیا از حذف یادداشت
                    {" « " + deleteNoteName + " » "}
                    اطمینان دارید؟
                </Typography>
                <ButtonGroup>
                    <Button color="success" onClick={removeNoteFuction}>بله</Button>
                    <Button color="error" onClick={() => setOpenDeleteNoteModal(false)}>خیر</Button>
                </ButtonGroup>
            </BasicModal>

            <BasicModal
                open={openEditNoteModal}
                onClose={closeEditNoteModal}
                title="ویرایش یادداشت"
            >
                <FormElement
                    name="note"
                    register="note"
                    type="text"
                    label="یادداشت"
                    fieldKey="note"
                    control={editForm.control}
                    formClass="bg-white"
                />
                <Button color="success" onClick={editForm.handleSubmit(submitEditNote)}>ثبت ویرایش</Button>
            </BasicModal>
        </ErrorBoundary>
    )
}

export default TodoPage;