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

export default function HallScheme({
  backgroundColor,
  hallSchemeUrl
} : {
  backgroundColor: React.CSSProperties['color'],
  hallSchemeUrl: string
}) {
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    //Инициализация классов объектов
    classRegistry.setClass(RowLabel);
    classRegistry.setClass(Seat);
    classRegistry.setClass(HallScreen);

    const canvas = new HallSchemeReader(canvasRef.current, {
      backgroundColor: backgroundColor,
      width: 800,
      height: 600,
      px: 20,
      py: 20
    });

    const jsonController = new JsonController(canvas, new UrlFileLoader(hallSchemeUrl));
    jsonController.handleEvent(EditorEvent.IMPORT_JSON);

    return () => {
      canvas.dispose();
    }
    
  }, [canvasRef, backgroundColor, hallSchemeUrl])
  
  return (
    <Box>
      <HallEditorArea canvasRef={ canvasRef } />     
    </Box>
  )
}