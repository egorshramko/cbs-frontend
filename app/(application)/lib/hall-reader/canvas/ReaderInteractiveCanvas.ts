import { TPointerEvent, TPointerEventInfo } from "fabric";
import AbstractHallCanvas from "../../hall-editor/AbstractHallCanvas";
import { TCanvasOptions } from "../../hall-editor/HallEditorCanvas";
import CanvasMediator from "../notification/CanvasMediator";
import { CanvasNotification } from "../notification/CanvasNotification";
import { HallObject } from "../../hall-editor/objects/HallObject";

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
        this._initEvents();
    } 

    private _initEvents() {
        this.on('mouse:move', this._handleMouseMove);
    }

    private _handleMouseMove(event: TPointerEventInfo<TPointerEvent>) {
        const target = this.findTarget(event.e).target;
        if (target instanceof HallObject) {
            this._mediator?.notify(this, CanvasNotification.MOUSE_MOVE, target);
        }
        else {
            this._mediator?.notify(this, CanvasNotification.MOUSE_MOVE);
        }
    }

}