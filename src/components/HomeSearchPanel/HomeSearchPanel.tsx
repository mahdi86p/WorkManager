import { useState } from "react";
import { Close, Search } from "@mui/icons-material";
import { Button, Tooltip } from "@mui/material";
import { useFormContext } from "react-hook-form";
import FormElement from "../FormElement/FormElement";
import { useLazySearchTodosQuery } from "../../services/todosApi";

const HomeSearchPanel = () => {
  const [isHiddenSearchPanel, setIsHiddenSearchPanel] = useState(true);
  const { watch } = useFormContext<{ todo: string }>();
  const [searchTodos] = useLazySearchTodosQuery();

  function handleCloseSearchPanel() {
    setIsHiddenSearchPanel(true);
  }

  function handleOpenSearchPanel() {
    setIsHiddenSearchPanel(false);
  }

  function handleSearch() {
    const query = watch("todo").trim();
    if (query) void searchTodos(query);
    handleCloseSearchPanel();
  }

  return (
    <>
      <div
        className={`absolute bg-white h-[100%] text-center p-5 w-[100%] z-10 transition-opacity opacity-100 ${isHiddenSearchPanel && "hidden opacity-0"}`}
      >
        <div className="flex py-5 justify-between">
          <h1 className="font-bold text-xl">پنل جستجو</h1>
          <Button onClick={handleCloseSearchPanel}>
            <Close />
          </Button>
        </div>

        <FormElement
          name="todo"
          fieldKey="work"
          type="text"
          label="نام"
        />

        <Button
          sx={{
            height: "100px",
          }}
          onClick={handleSearch}
        >
          جستجو
        </Button>
      </div>

      {isHiddenSearchPanel && (
        <Tooltip title={"جستجو"} sx={{}}>
          <Search onClick={handleOpenSearchPanel} />
        </Tooltip>
      )}
    </>
  );
}

export default HomeSearchPanel;
