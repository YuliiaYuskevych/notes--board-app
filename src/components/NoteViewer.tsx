import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Box,
  IconButton,
  Chip
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { Note, ColorOption } from "../types/note";
import ColorPalette from "./ColorPalette";
import React from "react";

interface NoteViewerProps {
  open: boolean;
  onClose: () => void;
  note: Note;
  colorOptions?: ColorOption[];
  onColorChange?: (id: string, color: string) => void;
}

export default function NoteViewer({ 
  open, 
  onClose, 
  note, 
  colorOptions = [],
  onColorChange 
}: NoteViewerProps) {
  const defaultColor = { bgColor: '#ffffff', textColor: '#000000' };
  const selectedColor = colorOptions.find(c => c.value === note.color) || defaultColor;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          maxHeight: '80vh',
          backgroundColor: selectedColor.bgColor,
          color: selectedColor.textColor
        }
      }}
    >
      <DialogTitle sx={{ py: 2, px: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" fontWeight="medium">
            {note.title}
          </Typography>
          <Box>
            {onColorChange && (
              <ColorPalette
                colors={colorOptions}
                selectedColor={note.color}
                onColorSelect={(color) => onColorChange(note.id, color)}
              />
            )}
            <IconButton 
              onClick={onClose} 
              aria-label="close"
              size="small"
              sx={{ ml: 1 }}
            >
              <Close />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>
      
      <DialogContent dividers sx={{ 
        p: 0,
        '& pre': {
          fontFamily: 'inherit',
          whiteSpace: 'pre-wrap',
          wordWrap: 'break-word',
          margin: 0,
          padding: 3,
          maxHeight: '60vh',
          overflowY: 'auto'
        }
      }}>
        <pre>{note.content}</pre>
      </DialogContent>
      
      <DialogActions sx={{ justifyContent: 'space-between', px: 3, py: 1.5 }}>
        <Typography variant="caption">
          {note.date}
        </Typography>
        {note.color && (
          <Chip 
            label={colorOptions.find(c => c.value === note.color)?.label || note.color}
            size="small"
            sx={{ 
              backgroundColor: 'rgba(0,0,0,0.1)',
              textTransform: 'capitalize'
            }}
          />
        )}
      </DialogActions>
    </Dialog>
  );
}