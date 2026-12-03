import Toast from "../Toast/Toast";
import {
  DataGrid,
  GridActionsCellItem,
  type GridColDef,
} from "@mui/x-data-grid";
import { Chip } from "@mui/material";
import { EditOutlined, DeleteOutlined } from "@mui/icons-material";
import type { HistoryItem, TodoItem } from "../../types/types";
import Resource from "../../Resource/Resource";
import { useAppDispatch } from "../../../store/hooks";
import {
  openRemoveModal,
  openEditModal,
  closeModal,
} from "../../../store/uiSlice";
import {
  useLazyGetTodoQuery,
  useUpdateTodoMutation,
} from "../../services/todosApi";
import BasicModal from "../Modal/Modal";
import { FormControl } from "@mui/material";
import FormElement from "../FormElement/FormElement";
import { Button, ButtonGroup } from "@mui/material";
import { useAppSelector } from "../../../store/hooks";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import Loading from "../Loading/Loading";
import { useCreateHistoryMutation } from "../../services/historiesApi";

interface TodoColumnProps {
  status: string[];
  todos: TodoItem[] | undefined;
}

const todoSchema = z.object({
  todo: z
    .string()
    .trim()
    .min(3, "کار شما باید حداقل دارای سه حرف باشد")
    .max(20, "تودوی شما نمیتواند بالای بیست حرف داشته باشد")
    .regex(/^[آ-ی\s]+$/, "فقط حروف فارسی مجاز است"),

  status: z.string(),

  description: z.string().optional(),
  priority: z.string().optional(),
});

type TodoForm = z.infer<typeof todoSchema>;

const TodoTable = ({ todos }: TodoColumnProps) => {
  const rows = todos ?? [];

  const dispatch = useAppDispatch();

  const modal = useAppSelector((state) => state.ui.modal);

  const { handleSubmit, control } = useForm({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      todo: "",
      status: Resource.UNDTERMINED,
      description: "",
      priority: "",
    },
  });

  const [updateTodo] = useUpdateTodoMutation();
  const [createHistory] = useCreateHistoryMutation();

  const [fetchTodo, { data: selectedTodo, isLoading: isTodoLoading }] =
    useLazyGetTodoQuery();

  const handleOpenEditModal = async (todoId: string) => {
    dispatch(openEditModal(todoId));

    await fetchTodo(todoId);
  };

  const handleOpenRemoveModal = async (todoId: string) => {
    dispatch(openRemoveModal(todoId));
  };

  async function saveHistory(desc: string, work: string) {
    const newHistoryItem: HistoryItem = {
      desc: desc,
      work: work,
    };

    await createHistory(newHistoryItem).unwrap();
  }

  const handleCloseEditModal = () => dispatch(closeModal());
  const handleCloseRemoveModal = () => dispatch(closeModal());

  async function submitEditTodo(data: TodoForm) {
    const todoId = modal.todoId;

    if (!todoId) return;

    await updateTodo({
      id: todoId,
      status: data.status,
      todo: data.todo,
      description: data.description,
      priority: data.priority,
    }).unwrap();

    saveHistory(`ویرایش در تودوی ${""} انجام شد`, "ویرایش");

    handleCloseEditModal();
  }

  console.log(selectedTodo)

  const columns: GridColDef[] = [
    {
      field: "todo",
      headerName: "نام تودو",
      flex: 1,
    },
    {
      field: "status",
      headerName: "وضعیت",
      width: 120,
      renderCell: ({ value }) => (
        <Chip
          label={value}
          color={
            value == Resource.UNDTERMINED
              ? "secondary"
              : value == Resource.COMPLETED
                ? "info"
                : value == Resource.IN_PROGRESS
                  ? "warning"
                  : value == Resource.PENDING
                    ? "error"
                    : "success"
          }
          size="small"
        />
      ),
    },
    {
      field: "actions",
      type: "actions",
      headerName: "اقدامات",
      width: 120,
      getActions: ({ row }) => [
        <GridActionsCellItem
          icon={<EditOutlined />}
          label="ویرایش"
          onClick={() => {
            handleOpenEditModal(row.id);
          }}
        />,
        <GridActionsCellItem
          icon={<DeleteOutlined />}
          label="حذف"
          onClick={() => {
            handleOpenRemoveModal(row.id);
          }}
        />,
      ],
    },
  ];

  return (
    <>
      {isTodoLoading && <Loading />}
      <Toast />
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[5, 10]}
        initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
        density="comfortable"
        sx={{ border: "none", paddingTop: "50px" }}
      />

      <BasicModal
        open={modal.type === "remove"}
        onClose={handleCloseRemoveModal}
        title={"حذف تودو"}
        modalType="remove"
      >
        آیا از حذف تودو اطمینان دارید؟
      </BasicModal>

      <BasicModal
        open={modal.type === "edit"}
        onClose={handleCloseEditModal}
        title={"ویرایش تودو"}
        modalType="edit"
      >
        <FormControl fullWidth className="flex gap-2">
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
            options={[
              { value: "انجام شده" },
              { value: "انجام نشده" },
              { value: "تعیین وضعیت نشده" },
              { value: "تمام شده" },
              { value: "در حال انجام" },
            ]}
            name="status"
            label="وضعیت"
            control={control}
          />

          <FormElement
            type="select"
            fieldKey="changePriority"
            options={[
              { value: Resource.HIGH },
              { value: Resource.MEDIUM },
              { value: Resource.LOW },
            ]}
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
    </>
  );
};

export default TodoTable;
