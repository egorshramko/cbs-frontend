'use client'

import HallEditorArea from "@/app/(application)/components/hall-editor/components/HallEditorArea";
import Box from "@mui/material/Box";
import { useEffect, useRef } from "react";
import HallSchemeReader from "../../lib/hall-reader/HallSchemeReader";
import JsonController from "@/app/(application)/lib/hall-editor/controller/JsonController";
import UrlFileLoader from "../../lib/file-loader/UrlFileLoader";
import { EditorEvent } from "../../lib/hall-editor/events/EditorEvent";
import { classRegistry } from "fabric";
import RowLabel from "../../lib/hall-editor/objects/RowLabel";
import { Seat } from "../../lib/hall-editor/objects/Seat";
import { HallScreen } from "../../lib/hall-editor/objects/HallScreen";
import AbsoluteCanvas from "./AbsoluteCanvas";

export default function HallScheme({
  backgroundColor,
  hallSchemeUrl
} : {
  backgroundColor: React.CSSProperties['color'],
  hallSchemeUrl: string
}) {
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const backgroundCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current || !backgroundCanvasRef.current || !animationCanvasRef.current) {
      return;
    }

    //Инициализация классов объектов
    classRegistry.setClass(RowLabel);
    classRegistry.setClass(Seat);
    classRegistry.setClass(HallScreen);

    const canvas = new HallSchemeReader({
      backgroundCanvas: backgroundCanvasRef.current,
      interactiveCanvas: canvasRef.current,
      animationCanvas: animationCanvasRef.current,
      options: {
        width: 800,
        height: 600,
        px: 40,
        py: 40
      }
    });

    const jsonController = new JsonController(new UrlFileLoader(hallSchemeUrl), canvas);
    jsonController.handleEvent(EditorEvent.IMPORT_JSON);

    return () => {
      canvas.dispose();
    }
    
  }, [canvasRef, backgroundColor, hallSchemeUrl])
  
  return (
    <Box sx={{
      display: "flex",
      justifyContent: "center"
    }}>
      <AbsoluteCanvas sx={{
        zIndex: 0
      }} 
      canvasRef={ backgroundCanvasRef } />
      <AbsoluteCanvas sx={{
        zIndex: 1
      }} canvasRef={ canvasRef } />    
      <AbsoluteCanvas sx={{
        zIndex: 2,
        pointerEvents: "none"
      }}  canvasRef={ animationCanvasRef } />
    </Box>
  )
}