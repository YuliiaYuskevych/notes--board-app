import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { Note, ColorOption } from "../types/note";
import NoteViewer from "./NoteViewer";
import ColorPalette from "./ColorPalette";
import React from "react";

const MAX_VISIBLE_CHARS = 20;

interface NoteCardProps {
  note: Note;
  colorOptions: ColorOption[];
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onColorChange: (id: string, color: string) => void;
}

export default function NoteCard({ 
  note, 
  colorOptions = [],
  onEdit, 
  onDelete,
  onColorChange
}: NoteCardProps) {
  const [viewerOpen, setViewerOpen] = useState(false);
  
  const truncateText = (text: string) => {
    if (text.length <= MAX_VISIBLE_CHARS) return text;
    return `${text.substring(0, MAX_VISIBLE_CHARS)}...`;
  };

  const getCardStyle = () => {
    const defaultColor = { bgColor: 'transpatent', textColor: 'inherit' };
    const selectedColor = colorOptions.find(c => c.value === note.color) || defaultColor;
    return {
      backgroundColor: selectedColor.bgColor,
      color: selectedColor.textColor,
      '&:hover': {
        boxShadow: 3,
        backgroundColor: selectedColor.bgColor,
      }
    };
  };

  return (
    <>
      <Card 
        sx={{ 
          width: 300,
          m: 1,
          borderRadius: 2,
          boxShadow: 1,
          cursor: 'pointer',
          ...getCardStyle()
        }}
        onClick={(e) => {
          if (!(e.target instanceof SVGElement || 
                e.target instanceof HTMLButtonElement)) {
            setViewerOpen(true);
          }
        }}
      >
        <CardContent>
          <Box display="flex" justifyContent="space-between">
            <Typography 
              variant="h6" 
              sx={{
                fontWeight: 600,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: 200
              }}
            >
              {truncateText(note.title)}
            </Typography>
            
            <Box onClick={(e) => e.stopPropagation()}>
              <ColorPalette
                colors={colorOptions}
                selectedColor={note.color}
                onColorSelect={(color) => onColorChange(note.id, color)}
              />
              <IconButton onClick={() => onEdit(note)} size="small">
                <Edit fontSize="small" />
              </IconButton>
              <IconButton onClick={() => onDelete(note.id)} size="small">
                <Delete fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          <Typography 
            variant="body2" 
            mt={1.5}
            sx={{
              minHeight: 24,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {truncateText(note.content)}
          </Typography>

          <Box display="flex" justifyContent="space-between" alignItems="center" mt={1}>
            <Typography variant="caption">
              {note.date}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      <NoteViewer
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
        note={note}
        colorOptions={colorOptions}
        onColorChange={onColorChange}
      />
    </>
  );
}