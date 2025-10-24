import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box
} from "@mui/material";
import { useState, useEffect, useRef } from "react";
import { Note } from "../types/note";
import React from "react";

interface NoteDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (note: Omit<Note, "date">) => void;
  editNote?: Note | null;
}

const colorOptions = [
  { value: '', label: 'Default' },
  { value: 'red', label: 'Red' },
  { value: 'blue', label: 'Blue' },
  { value: 'green', label: 'Green' },
  { value: 'yellow', label: 'Yellow' },
  { value: 'purple', label: 'Purple' },
  { value: 'gray', label: 'Gray' }
];

const NoteDialog = ({ open, onClose, onSave, editNote }: NoteDialogProps) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("");
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title);
      setContent(editNote.content);
      setColor(editNote.color || '');
    } else {
      setTitle("");
      setContent("");
      setColor("");
    }

    if (open && titleInputRef.current) {
      setTimeout(() => {
        titleInputRef.current?.focus();
      }, 100);
    }
  }, [editNote, open]);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      id: editNote?.id || crypto.randomUUID(),
      title,
      content,
      ...(color ? { color } : {})
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} disableRestoreFocus>
      <DialogTitle>
        {editNote ? "Edit Note" : "Create Note"}
      </DialogTitle>
      <DialogContent>
        <Box sx={{ minWidth: 400, pt: 1 }}>
          <TextField
            inputRef={titleInputRef}
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            fullWidth
            multiline
            rows={4}
            margin="normal"
          />
          <FormControl fullWidth margin="normal">
            <InputLabel>Color</InputLabel>
            <Select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              label="Color"
            >
              {colorOptions.map((option) => (
                <MenuItem key={option.value || 'default'} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={!title.trim()}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default NoteDialog;