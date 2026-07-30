import { useParams } from "react-router";
import { useGetNotesQuery } from "../../services/noteApi";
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
import { useCreateNoteMutation } from "../../services/noteApi";
import { useCreateHistoryMutation } from "../../services/historyApi";
import { useGetTodoQuery } from "../../services/todosApi";

import Delete from "@mui/icons-material/Delete"
import Edit from "@mui/icons-material/Edit"
import Loading from "../../components/Loading/Loading";
import Chip from "@mui/material/Chip";

const commentSchema = z.object({
    note:
        z
            .string()
            .trim()
            .min(3, "یادداشت شما باید حداقل دارای سه حرف باشد")
            .max(20, "یادداشت شما نمیتواند بالای بیست حرف داشته باشد")
            .regex(/^[آ-ی\s]+$/, "فقط حروف فارسی مجاز است"),
});

type NoteForm = z.infer<typeof commentSchema>;

type NoteItem = {
    todoId: string;
    noteId: string;
    noteMessage: string;
    createdAt?: string;
    updatedAt?: string;
    provity?: string;
}

function TodoPage() {
    const { todoId } = useParams()

    console.log(todoId)

    const { data: notes, isLoading: notesLoading, isError: notesError } = useGetNotesQuery(todoId!)
    const { data: todo, isLoading: todoLoading, isError: todosError } = useGetTodoQuery(todoId)

    const [createNote] = useCreateNoteMutation();
    const [createHistory] = useCreateHistoryMutation();

    const {
        handleSubmit,
        reset,
        control,
    } = useForm<NoteForm>({
        resolver: zodResolver(commentSchema),
        defaultValues: {
            note: ""
        }
    });

    async function putNewNote(data: NoteForm) {
        const newNote: NoteItem = {
            todoId: todoId,
            noteId: crypto.randomUUID(),
            noteMessage: data.note,
            createdAt: "",
            updatedAt: ""
        };

        await createNote(newNote).unwrap();
        await saveHistory(`یادداشت گذاشته شد`, "add");

        reset({
            noteMessage,
            createdAt,
            updatedAt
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
            <Header></Header>
            {(todoLoading || notesLoading) && <Loading />}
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
                            <h3 className={`text-sm p-3 w-fit rounded-full ${todo?.status == Resource.UNDTERMINED ? "bg-indigo-500" : Resource.COMPLETED ? "bg-green-500" : Resource.DONE ? "bg-blue-500" : ""}`}>{todo?.status}</h3>
                        </div>

                        <div className="flex flex-col gap-1">
                            <h3 className="text-md font-bold">توضیحات</h3>
                            <h3 className="text-sm">{todo?.description || "فاقد توضیحات"}</h3>
                        </div>

                        {todo?.priovity &&
                            <Chip
                                label={todo?.priority}
                                color="error"
                                size="small"
                            />
                        }
                    </div>

                    <div className="mx-10 my-25 shadow-sm p-5 rounded-md min-h-[300px]">
                        <h3 className="font-bold text-xl text-center">یادداشت ها ({notes.length})</h3>
                        <div className="flex flex-col gap-2">
                            {notes.length > 0 ? notes.map(note => (
                                <div className={`flex justify-between items-center p-2 rounded-md hover:bg-gray-50 transition-all`} key={note.noteId}>
                                    <div>
                                        {note.noteMessage}
                                    </div>
                                    <div>
                                        <Tooltip title="حذف یادداشت">
                                            <Delete sx={{
                                                fontSize: "15px",
                                                color: "gray",
                                                "&:hover": {
                                                    color: "red",
                                                },
                                            }} />
                                        </Tooltip>

                                        <Tooltip title="ویرایش یادداشت">
                                            <Edit sx={{
                                                fontSize: "15px",
                                                color: "gray",
                                                "&:hover": {
                                                    color: "green",
                                                },
                                            }} />
                                        </Tooltip>
                                    </div>
                                </div>
                            )) : <h1 className="flex h-[200px] justify-center items-center">اولین یادداشت را ثبت کنید🧾</h1>}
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

            {(!todoLoading && !todo) && (
                <div>تودوی مورد نظر پیدا نشد</div>
            )}
        </ErrorBoundary>
    )
}

export default TodoPage;