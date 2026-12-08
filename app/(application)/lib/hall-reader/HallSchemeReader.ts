import AbstractHallCanvas from "@/app/(application)/lib/hall-editor/AbstractHallCanvas";
import { TCanvasOptions } from "@/app/(application)/lib/hall-editor/HallEditorCanvas";
import { Canvas } from "fabric";

export default class HallSchemeReader extends AbstractHallCanvas {

    constructor(
        canvas?: HTMLCanvasElement,
        options?: TCanvasOptions
    ) {

        super(canvas, options);
        super.requestRenderAll();
    }

    async loadCanvasFromJson(json: string): Promise<void> {

    }

}