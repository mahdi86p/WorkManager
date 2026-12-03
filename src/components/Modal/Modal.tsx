import {
  IconButton,
  Fade,
  Backdrop,
  Divider,
  Typography,
  Modal,
  Box,
  Button,
  ButtonGroup,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { ReactNode } from "react";

// use Interface for props
interface BasicModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  modalType: "remove" | "edit" | "";
}

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 3,
  boxShadow: 24,
  p: 4,
  display: "flex",
  gap: "9px",
  flexDirection: "column",
};

const BasicModal = ({
  open,
  onClose,
  title,
  children,
  modalType,
}: BasicModalProps) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 300,
        },
      }}
    >
      <Fade in={open}>
        <Box sx={style}>
          {/* Modal Header*/}
          <div className="flex justify-between items-center">
            <Typography
              id="modal-modal-title"
              variant="h6"
              component="h2"
              sx={{
                textAlign: "start",
              }}
            >
              {title}
            </Typography>

            <IconButton onClick={onClose} aria-label="بستن مودال">
              <CloseIcon
                sx={{
                  fontSize: "18px",
                }}
              />
            </IconButton>
          </div>

          <Divider
            sx={{
              px: 1,
            }}
          />

          <div>{children}</div>

          {modalType == "remove" && (
            <ButtonGroup
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
              }}
            >
              <Button
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  fontSize: "1rem", // 16px
                  boxShadow: "0 4px 12px rgba(0,0,0,0)",
                  transition: "all .3s",
                  backdropFilter: "blur(10px)",
                  border: "3px solid rgba(255,0,0,1)",
                  color: "red",
                  width: "50%",

                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 20px rgba(255,0,0,0.4)",
                  },

                  "&:active": {
                    transform: "scale(0.98)",
                  },
                }}
              >
                بله
              </Button>

              <Button
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  fontSize: "1rem", // 16px
                  boxShadow: "0 4px 12px rgba(0,0,0,0)",
                  transition: "all .3s",
                  backdropFilter: "blur(10px)",
                  border: "3px solid green",
                  color: "green",
                  width: "50%",

                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 20px rgba(46,125,50,0.4)",
                  },

                  "&:active": {
                    transform: "scale(0.98)",
                  },
                }}
              >
                خیر
              </Button>
            </ButtonGroup>
          )}
        </Box>
      </Fade>
    </Modal>
  );
}

export default BasicModal;
