import { useState, useEffect, useMemo } from "react";
import {
  Button,
  CssBaseline,
  Box,
  ToggleButton,
  ToggleButtonGroup,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { ViewList, TableRows, Search, Sort } from "@mui/icons-material";
import NoteCard from "../components/NoteCard";
import NotesTable from "../components/NotesTable";
import NoteDialog from "../components/NoteDialog";
import { ColorOption, Note } from "../types/note";
import { SortBy } from "../types/sort";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { DisplayMode } from "../types/display";
import Header from "../components/Header";
import { SelectChangeEvent } from "@mui/material/Select";
import React from "react";

const safeDateParse = (dateString: string): Date => {
  const isoDate = new Date(dateString);
  if (!isNaN(isoDate.getTime())) {
    return isoDate;
  }
  const localizedDate = new Date(dateString);
  if (!isNaN(localizedDate.getTime())) {
    return localizedDate;
  }
  return new Date();
};

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      try {
        const parsed = JSON.parse(savedNotes);
        return parsed.map((note: Note) => ({
          ...note,
          date: safeDateParse(note.date).toISOString(),
        }));
      } catch (e) {
        console.error("Failed to parse saved notes", e);
      }
    }
    return [];
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });
  const [displayMode, setDisplayMode] = useState<DisplayMode>("cards");
  const [sortBy, setSortBy] = useState<SortBy>("date-desc");

  const filteredAndSortedNotes = useMemo(() => {
    let result = [...notes];
    if (searchQuery) {
      result = result.filter(
        (note) =>
          note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          note.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    switch (sortBy) {
      case "title-asc":
        return result.sort((a, b) => a.title.localeCompare(b.title));
      case "title-desc":
        return result.sort((a, b) => b.title.localeCompare(a.title));
      case "date-asc":
        return result.sort(
          (a, b) => safeDateParse(a.date).getTime() - safeDateParse(b.date).getTime()
        );
      case "date-desc":
        return result.sort(
          (a, b) => safeDateParse(b.date).getTime() - safeDateParse(a.date).getTime()
        );
      default:
        return result;
    }
  }, [notes, searchQuery, sortBy]);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [notes, darkMode]);

  const handleSaveNote = (noteData: Omit<Note, "date">) => {
    const date = new Date().toISOString();
    setNotes((prev) => {
      const exists = prev.find((n) => n.id === noteData.id);
      if (!exists) {
        return [...prev, { ...noteData, date }];
      }
      const isChanged =
        exists.title !== noteData.title || exists.content !== noteData.content;
      if (!isChanged) {
        return prev;
      }
      return prev.map((n) => (n.id === noteData.id ? { ...noteData, date } : n));
    });
    setDialogOpen(false);
    setEditingNote(null);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setDialogOpen(true);
  };

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const handleDisplayModeChange = (
    _event: React.MouseEvent<HTMLElement>,
    newMode: DisplayMode | null
  ) => {
    if (newMode) {
      setDisplayMode(newMode);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSortChange = (event: SelectChangeEvent) => {
    setSortBy(event.target.value as SortBy);
  };

  const formatDisplayDate = (dateString: string): string => {
    return safeDateParse(dateString).toLocaleString();
  };

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: darkMode ? "#90caf9" : "#1976d2",
      },
    },
  });

  const handleColorChange = (id: string, color: string) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, color: color || undefined } : note))
    );
  };

  const colorOptions: ColorOption[] = [
    { value: "", label: "No color", bgColor: "transparent", textColor: "inherit" },
    { value: "red", label: "Red", bgColor: "#ffcdd2", textColor: "#000000" },
    { value: "blue", label: "Blue", bgColor: "#bbdefb", textColor: "#000000" },
    { value: "green", label: "Green", bgColor: "#c8e6c9", textColor: "#000000" },
    { value: "yellow", label: "Yellow", bgColor: "#fff9c4", textColor: "#000000" },
    { value: "purple", label: "Purple", bgColor: "#e1bee7", textColor: "#000000" },
    { value: "gray", label: "Gray", bgColor: "#e0e0e0", textColor: "#000000" },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          width: "100vw",
        }}
      >
        <Header darkMode={darkMode} onToggleTheme={toggleTheme} />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              width: "100%",
              position: "sticky",
              top: 0,
              zIndex: 10,
              bgcolor: "background.paper",
              py: 1,
              px: { xs: 1, sm: 2, md: 3 },
              borderBottom: "1px solid",
              borderColor: "divider",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
              gap: { xs: 1, sm: 2 },
            }}
          >
            <Button
              variant="contained"
              onClick={() => setDialogOpen(true)}
              aria-label="Create Note"
              sx={{
                width: { xs: "100%", sm: "auto" },
                mb: { xs: 1, sm: 0 },
              }}
            >
              Create Note
            </Button>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "stretch", sm: "center" },
                gap: { xs: 1, sm: 2 },
                flexGrow: 1,
                justifyContent: "flex-end",
              }}
            >
              <TextField
                size="small"
                placeholder="Пошук нотаток..."
                value={searchQuery}
                onChange={handleSearchChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  width: { xs: "100%", sm: "150px", md: "200px" },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "20px",
                  },
                }}
              />
              <FormControl
                size="small"
                sx={{
                  width: { xs: "100%", sm: "150px", md: "180px" },
                }}
              >
                <InputLabel id="sort-select-label">Sort</InputLabel>
                <Select
                  labelId="sort-select-label"
                  value={sortBy}
                  label="Сортування"
                  onChange={handleSortChange}
                  startAdornment={
                    <InputAdornment position="start">
                      <Sort />
                    </InputAdornment>
                  }
                >
                  <MenuItem value="title-asc">Title (A-Z)</MenuItem>
                  <MenuItem value="title-desc">Title (Z-A)</MenuItem>
                  <MenuItem value="date-asc">Date (oldest first)</MenuItem>
                  <MenuItem value="date-desc">Date (newest first)</MenuItem>
                </Select>
              </FormControl>
              <ToggleButtonGroup
                value={displayMode}
                exclusive
                onChange={handleDisplayModeChange}
                aria-label="Display mode"
                size="small"
              >
                <ToggleButton value="cards" aria-label="Cards view">
                  <ViewList />
                </ToggleButton>
                <ToggleButton value="table" aria-label="Table view">
                  <TableRows />
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              width: "100%",
              overflowY: "auto",
              p: { xs: 1, sm: 2, md: 3 },
            }}
          >
            {displayMode === "cards" ? (
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: { xs: 1, sm: 2, md: 3 },
                  justifyContent: "center",
                }}
              >
                {filteredAndSortedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={{
                      ...note,
                      date: formatDisplayDate(note.date),
                    }}
                    onDelete={handleDeleteNote}
                    onEdit={handleEditNote}
                    onColorChange={handleColorChange}
                    colorOptions={colorOptions}
                  />
                ))}
              </Box>
            ) : (
              <NotesTable
                notes={filteredAndSortedNotes.map((note) => ({
                  ...note,
                  date: formatDisplayDate(note.date),
                }))}
                onEdit={handleEditNote}
                onDelete={handleDeleteNote}
              />
            )}
          </Box>
        </Box>

        <NoteDialog
          open={dialogOpen}
          onClose={() => {
            setDialogOpen(false);
            setEditingNote(null);
          }}
          onSave={handleSaveNote}
          editNote={editingNote}
        />
      </Box>
    </ThemeProvider>
  );
}