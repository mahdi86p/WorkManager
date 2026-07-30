import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "vazir, sans-serif",
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        input: {
          textAlign: "right",
          direction: "rtl",
        },
      },
    },
    
    MuiInput: {
      styleOverrides: {
        input: {
          textAlign: "right",
          direction: "rtl",
        },
      },
    },
  }
});

export default theme;