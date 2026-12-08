'use client'

import HallEditorArea from "@/app/(application)/components/hall-editor/components/HallEditorArea";
import Box from "@mui/material/Box";
import { useEffect, useRef } from "react";
import HallSchemeReader from "../../lib/hall-reader/HallSchemeReader";
import JsonController from "@/app/(application)/lib/hall-editor/controller/JsonController";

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

    //const jsonController = new JsonController(canvas);
    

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