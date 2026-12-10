import { SxProps } from "@mui/material";
import Box from "@mui/material/Box";
import { Theme } from "@mui/material/styles";
import { RefObject } from "react";

export default function HallEditorArea({
  canvasRef,
  sx
} : {
  canvasRef: RefObject<HTMLCanvasElement | null>,
  sx?: SxProps<Theme>
}) {
  return (
    <Box sx={{
      ...sx,
      position: "absolute"
    }}>
      <canvas ref={canvasRef} />
    </Box>
    
  );
}