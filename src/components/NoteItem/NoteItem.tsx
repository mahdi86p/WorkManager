import { Delete, Edit } from "@mui/icons-material";
import { Tooltip } from "@mui/material";
import type { Dispatch, SetStateAction } from "react";
import type { NoteItemType } from "../../types/NoteItemTypes";
import type { UseFormReturn } from "react-hook-form";
import type { NoteForm } from "../../pages/todoPage/TodoPage";

enum Modal {
  Add = "Add",
  Edit = "Edit",
  Delete = "Delete",
}

type NoteItemProps = {
  note: NoteItemType;
  handleOpenModal: (modal: Modal) => void;
  setSelectedNote: Dispatch<SetStateAction<NoteItemType | null>>;
  setSelectedNoteId: Dispatch<SetStateAction<string | null>>;
  setDeletedNoteName: Dispatch<SetStateAction<string>>;
  editForm: UseFormReturn<NoteForm>;
};

const NoteItem = ({
  note,
  handleOpenModal,
  setSelectedNote,
  setSelectedNoteId,
  setDeletedNoteName,
  editForm,
}: NoteItemProps) => {
  console.log("note : ", note);

  return (
    <div
      className={`flex justify-between items-center p-2 rounded-md hover:bg-gray-50 transition-all`}
      key={note.noteId}
    >
      <div>{note.noteMessage}</div>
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
              handleOpenModal(Modal.Delete);
              console.log("note : ", note);
              setSelectedNoteId(note.id);
              setDeletedNoteName(note.noteMessage ?? "");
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
              handleOpenModal(Modal.Edit);
              setSelectedNoteId(note.id);
              setSelectedNote(note);
              editForm.reset({
                note: note.noteMessage ?? "",
              });
            }}
          />
        </Tooltip>
      </div>
    </div>
  );
};

export default NoteItem;
