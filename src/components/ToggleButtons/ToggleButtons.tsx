import { TableRows, Widgets } from "@mui/icons-material";
import { ToggleButton, ToggleButtonGroup, Tooltip } from "@mui/material";

type toggleButtonProps = {
  mode: string;
  setMode: React.Dispatch<React.SetStateAction<"table" | "box">>;
};

const ToggleButtons = ({ mode, setMode }: toggleButtonProps) => {
  return (
    <ToggleButtonGroup
      value={mode}
      exclusive
      onChange={(_, value) => {
        if (value) setMode(value);
      }}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: "50px",
        width: "400px",
        mx: "auto",
      }}
    >
      <Tooltip title={"نشان دادن اطلاعات در باکس"}>
        <ToggleButton
          value="box"
          onClick={() => setMode("box")}
          className="w-full"
        >
          <Widgets />
        </ToggleButton>
      </Tooltip>

      <Tooltip title={"نشان دادن اطلاعات در جدول"}>
        <ToggleButton
          value="table"
          onClick={() => setMode("table")}
          className="w-full"
        >
          <TableRows />
        </ToggleButton>
      </Tooltip>
    </ToggleButtonGroup>
  );
};

export default ToggleButtons;
