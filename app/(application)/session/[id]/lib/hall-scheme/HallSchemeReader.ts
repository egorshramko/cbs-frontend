import { TCanvasOptions } from "@/app/(application)/lib/hall-editor/HallEditorCanvas";
import { Canvas } from "fabric";

export default class HallSchemeReader extends Canvas {

    constructor(
        canvas?: HTMLCanvasElement,
        options?: TCanvasOptions
    ) {

        super(canvas, options);
        super.requestRenderAll();
    }

}