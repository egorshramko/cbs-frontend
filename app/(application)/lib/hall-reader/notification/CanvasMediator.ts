import AbstractHallCanvas from "../../hall-editor/AbstractHallCanvas";
import { HallObject } from "../../hall-editor/objects/HallObject";
import { CanvasNotification } from "./CanvasNotification";

export default interface CanvasMediator {
    notify(
        canvas: AbstractHallCanvas, 
        notification: CanvasNotification, 
        target?: HallObject): void;
}