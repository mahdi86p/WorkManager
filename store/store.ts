import { configureStore } from "@reduxjs/toolkit"

// import Apis
import { todosApi } from "../src/services/todosApi"
import { historiesApi } from "../src/services/historiesApi"
import { notesApi } from "../src/services/notesApi"
import { profileApi } from "../src/services/profileApi"

import uiReducer from "../store/uiSlice"

export const store = configureStore({
    reducer: {
        ui: uiReducer,

        [todosApi.reducerPath]: todosApi.reducer,
        [historiesApi.reducerPath]: historiesApi.reducer,
        [notesApi.reducerPath]: notesApi.reducer,
        [profileApi.reducerPath]: profileApi.reducer
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            todosApi.middleware,
            historiesApi.middleware,
            notesApi.middleware,
            profileApi.middleware
        )
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
// for connect reducer to rtk query