import { Popover, Box, IconButton } from "@mui/material";
import { PaletteOutlined } from "@mui/icons-material";
import { useState } from "react";
import { ColorOption } from "../types/note";
import React from "react";

interface ColorPaletteProps {
  colors: ColorOption[];
  selectedColor?: string;
  onColorSelect: (color: string) => void;
  children?: React.ReactNode;
}

export default function ColorPalette({
  colors,
  selectedColor,
  onColorSelect,
  children
}: ColorPaletteProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <>
      {children ? (
        <Box onClick={handleClick}>{children}</Box>
      ) : (
        <IconButton onClick={handleClick} size="small">
          <PaletteOutlined />
        </IconButton>
      )}

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
        <Box p={1} display="flex" gap={1} flexWrap="wrap" width={200}>
          {colors.map((color) => (
            <IconButton
              key={color.value}
              onClick={(e) => {
                e.stopPropagation();
                onColorSelect(color.value);
                handleClose();
              }}
              sx={{
                backgroundColor: color.bgColor,
                color: color.textColor,
                width: 32,
                height: 32,
                '&:hover': {
                  opacity: 0.8,
                  backgroundColor: color.bgColor,
                },
                border: selectedColor === color.value ? '2px solid #000' : 'none'
              }}
            >
              {selectedColor === color.value && '✓'}
            </IconButton>
          ))}
        </Box>
      </Popover>
    </>
  );
}