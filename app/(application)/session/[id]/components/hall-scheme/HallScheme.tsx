'use client'

import HallEditorArea from "@/app/(application)/components/hall-editor/components/HallEditorArea";
import Box from "@mui/material/Box";
import { useEffect, useRef } from "react";
import HallSchemeReader from "../../lib/hall-scheme/HallSchemeReader";

export default function HallScheme({
  backgroundColor
} : {
  backgroundColor: React.CSSProperties['color']
}) {
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    const canvas = new HallSchemeReader(canvasRef.current, {
      backgroundColor: backgroundColor,
      width: 800,
      height: 600
    });

    return () => {
      canvas.dispose();
    }
    
  }, [canvasRef, backgroundColor])
  
  return (
    <Box>
      <HallEditorArea canvasRef={ canvasRef } />     
    </Box>
  )
}