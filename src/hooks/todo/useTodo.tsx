import {
  useGetTodosQuery,
  useCreateTodoMutation,
  // useLazySearchTodosQuery
} from "../../services/todosApi";

const useTodo = () => {
  const [createTodo] = useCreateTodoMutation();

  const { data: todos, isLoading, isError } = useGetTodosQuery({ skip: "" });

  // const [] = useLazySearchTodosQuery()

  return {
    createTodo,

    todos,
    isLoading,
    isError,
  };
};

export default useTodo;
