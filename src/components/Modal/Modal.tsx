import { IconButton, Fade, Backdrop, Divider, Typography, Modal, Box } from '@mui/material';
import CloseIcon from "@mui/icons-material/Close"
import type { ReactNode } from 'react';

// use Interface for props
interface BasicModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  borderRadius: 3,
  boxShadow: 24,
  p: 4,
  display: "flex",
  gap: "9px",
  flexDirection: "column",
};

function BasicModal({ open, onClose, title, children }: BasicModalProps) {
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
          <div className='flex justify-between items-center'>
            <Typography id="modal-modal-title" variant="h6" component="h2" sx={{
              textAlign: "start"
            }}>
              {title}
            </Typography>

            <IconButton onClick={onClose} aria-label='بستن مودال'>
              <CloseIcon sx={{
                fontSize: "18px"
              }} />
            </IconButton>
          </div>

          <Divider sx={{
            px: 1
          }} />

          {children}
        </Box>
      </Fade>
    </Modal>
  );
}

export default BasicModal;