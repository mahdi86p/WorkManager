import { useState, type ReactNode } from "react";
import { Close, Search } from "@mui/icons-material";
import { Button, Tooltip } from "@mui/material";
// import useTodo from "../../hooks/todo/useTodo";

interface SearchPanel {
  children: ReactNode;
}

const SearchPanel = ({ children }: SearchPanel) => {
  const [isHiddenSearchPanel, setIsHiddenSearchPanel] = useState(true);
  // const { } = useTodo();

  function handleCloseSearchPanel() {
    setIsHiddenSearchPanel(true);
  }

  function handleOpenSearchPanel() {
    setIsHiddenSearchPanel(false);
  }

  function handleSearch () {
    // useLazySearchTodosQuery()
    handleCloseSearchPanel()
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

        {children}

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

export default SearchPanel;
