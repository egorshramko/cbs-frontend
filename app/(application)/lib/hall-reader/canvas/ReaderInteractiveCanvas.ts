import AbstractHallCanvas from "../../hall-editor/AbstractHallCanvas";
import { TCanvasOptions } from "../../hall-editor/HallEditorCanvas";
import CanvasMediator from "../notification/CanvasMediator";

export default class ReaderInteractiveCanvas extends AbstractHallCanvas {

    private _mediator?: CanvasMediator;

    constructor(
        canvas?: HTMLCanvasElement,
        options?: TCanvasOptions,
        mediator?: CanvasMediator) 
    {

        super(canvas, {
            ...options,
            selection: false,
            backgroundColor: "",
            renderOnAddRemove: false
        });
        this._mediator = mediator;

    } 

}