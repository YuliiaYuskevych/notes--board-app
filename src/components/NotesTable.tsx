import { 
  TableContainer, 
  Table, 
  TableHead, 
  TableBody, 
  TableRow, 
  TableCell, 
  Paper,
  IconButton,
  useMediaQuery,
  useTheme
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { Note } from "../types/note";
import { useState } from "react";
import NoteViewer from "./NoteViewer";
import React from "react";

const MAX_VISIBLE_CHARS = 100;

interface NotesTableProps {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export default function NotesTable({ notes, onEdit, onDelete }: NotesTableProps) {
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const isMediumScreen = useMediaQuery('(max-width:830px)');

  const truncateText = (text: string) => {
    if (text.length <= MAX_VISIBLE_CHARS) return text;
    return `${text.substring(0, MAX_VISIBLE_CHARS)}...`;
  };

  const getColumnWidths = () => {
    if (isSmallScreen) {
      return {
        title: '40%',
        date: '40%',
        actions: '20%'
      };
    }
    if (isMediumScreen) {
      return {
        title: '25%',
        content: '25%',
        date: '20%',
        actions: '10%'
      };
    }
    return {
      title: '25%',
      content: '50%',
      date: '15%',
      actions: '10%'
    };
  };

  const columnWidths = getColumnWidths();

  return (
    <>
      <TableContainer 
        component={Paper}
        sx={{
          width: '100%',
          maxWidth: '100%',
          overflowX: 'auto'
        }}
      >
        <Table 
          aria-label="notes table"
          sx={{
            minWidth: '100%',
            tableLayout: 'fixed'
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: columnWidths.title }}>Title</TableCell>
              {!isSmallScreen && (
                <TableCell sx={{ width: columnWidths.content }}>Content</TableCell>
              )}
              <TableCell sx={{ width: columnWidths.date }}>Date</TableCell>
              <TableCell align="right" sx={{ width: columnWidths.actions }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {notes.map(note => (
              <TableRow 
                key={note.id} 
                hover
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell 
                  component="th" 
                  scope="row"
                  sx={{ 
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                  onClick={() => setViewingNote(note)}
                >
                  {truncateText(note.title)}
                </TableCell>
                {!isSmallScreen && (
                  <TableCell
                    sx={{ 
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                    onClick={() => setViewingNote(note)}
                  >
                    {truncateText(note.content)}
                  </TableCell>
                )}
                <TableCell>{note.date}</TableCell>
                <TableCell align="right">
                  <IconButton 
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(note);
                    }}
                    aria-label="Edit"
                    size="small"
                  >
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton 
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(note.id);
                    }}
                    aria-label="Delete"
                    size="small"
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <NoteViewer
        open={!!viewingNote}
        onClose={() => setViewingNote(null)}
        note={viewingNote || { id: '', title: '', content: '', date: '' }}
      />
    </>
  );
}