'use client'

import HallEditorArea from "@/app/(application)/components/hall-editor/components/HallEditorArea";
import Box from "@mui/material/Box";
import { useEffect, useRef } from "react";

export default function HallScheme() {
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    

    
    
  }, [canvasRef])
  
  return (
    <Box>
      <HallEditorArea canvasRef={ canvasRef } />     
    </Box>
  )
}