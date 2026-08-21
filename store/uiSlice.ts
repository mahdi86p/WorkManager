import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface UIState {
    modal: {
        type: "remove" | "edit" | null;
        todoId: string | null;
    }
    errorMessage: string | null;
}

const initialState: UIState = {
    modal: {
        type: null,
        todoId: null
    },
    errorMessage: null,
}

const uiSlice = createSlice({
    name: "ui",
    initialState,
    reducers: {
        openRemoveModal: (state, action: PayloadAction<string>) => {
            state.modal.type = "remove";
            state.modal.todoId = action.payload;
        },

        openEditModal: (state, action: PayloadAction<string>) => {
            state.modal.type = "edit";
            state.modal.todoId = action.payload;
        },

        closeModal: (state) => {
            state.modal.type = null;
            state.modal.todoId = null;
        }
    }
})

export const {
    openRemoveModal,
    openEditModal,
    closeModal
} = uiSlice.actions;

export default uiSlice.reducer;