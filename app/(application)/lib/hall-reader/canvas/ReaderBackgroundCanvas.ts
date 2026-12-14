import { TCanvasOptions } from "../../hall-editor/HallEditorCanvas";
import AbstractStaticHallCanvas from "../../hall-scheme-common/canvas/AbstractStaticHallCanvas";

export default class ReaderBackgroundCanvas extends AbstractStaticHallCanvas {

    constructor(canvas?: HTMLCanvasElement, 
                options?: TCanvasOptions)
    {
        super(canvas, {
            ...options,
            backgroundColor: "",
            renderOnAddRemove: false
        });
    }

}