import Toast from '../Toast/Toast';
import { DataGrid, GridActionsCellItem, type GridColDef } from '@mui/x-data-grid';
import { Chip } from '@mui/material';
import { EditOutlined, DeleteOutlined } from '@mui/icons-material';
import type { TodoItem } from '../../types';
import Resource from '../../Resource/Resource';
import { useAppDispatch } from '../../../store/hooks';
import { useState } from 'react';
import { openRemoveModal, openEditModal, closeModal } from "../../../store/uiSlice"

interface TodoColumnProps {
    status: string[];
    todos: TodoItem[];
}

function TodoTable({ todos }: TodoColumnProps) {
    const rows = todos ?? [];

    const dispatch = useAppDispatch()

    const [deleteIdTodo, setDeleteIdTodo] = useState()
    const [deleteNameTodo, setDeleteNameTodo] = useState()

    const handleOpenEditModal = async (todoId: string) => dispatch(openEditModal(todoId))
    const handleCloseEditModal = () => dispatch(closeModal())

    console.log(rows)

    const columns: GridColDef[] = [
        {
            field: 'todo',
            headerName: 'نام تودو',
            flex: 1
        },
        {
            field: 'status',
            headerName: 'وضعیت',
            width: 120,
            renderCell: ({ value }) => (
                <Chip
                    label={value}
                    color={
                        value == Resource.UNDTERMINED ? "secondary" :
                            value == Resource.COMPLETED ? "info" :
                                value == Resource.IN_PROGRESS ? "warning" :
                                    value == Resource.PENDING ? "error" : "success"
                    }
                    size="small"
                />
            ),
        },
        {
            field: 'actions',
            type: 'actions',
            headerName: 'اقدامات',
            width: 120,
            getActions: ({ row }) => [
                <GridActionsCellItem
                    icon={<EditOutlined />}
                    label="ویرایش"
                    onClick={() => {
                        handleOpenEditModal(row.id)
                        console.log(row)
                    }}
                />,
                <GridActionsCellItem
                    icon={<DeleteOutlined />}
                    label="حذف"
                    onClick={() => {
                        // setDeleteIdTodo(todo.id)
                        // setDeleteNameTodo(todo.todo)
                        // handleOpenRemoveModal(todo.id)
                    }}
                />,
            ],
        },
    ];


    return (
        <>
            <Toast />
            <DataGrid
                rows={rows}
                columns={columns}
                pageSizeOptions={[5, 10]}
                initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
                density="comfortable"
                sx={{ border: 'none', paddingTop: "50px" }}
            />
        </>
    )
}

export default TodoTable;