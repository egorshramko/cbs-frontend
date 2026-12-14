import Box from "@mui/material/Box";
import { RefObject } from "react";

export default function HallEditorArea({
  canvasRef
} : {
  canvasRef: RefObject<HTMLCanvasElement | null>
}) {
  return (
    <Box>
      <canvas ref={canvasRef} />
    </Box>
    
  );
}