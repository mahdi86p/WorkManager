// import * as React from 'react';
import Box from '@mui/material/Box';
// import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
// import { Button, TextField, ButtonGroup } from '@mui/material';
import { ReactNode } from 'react';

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
  borderRadius: "5px",
  border: "2px solid black",
  boxShadow: 24,
  p: 4,
  display: "flex",
  gap: "9px",
  flexDirection: "column"
};

export default function BasicModal({ open, onClose, title, children }: BasicModalProps) {
  return (
    <div>
      <Modal
        open={open}
        onClose={onClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2" sx={{
            textAlign: "start",
            padding: "10px"
          }}>
            {title}
          </Typography>
          {children}
        </Box>
      </Modal>
    </div>
  );
}
