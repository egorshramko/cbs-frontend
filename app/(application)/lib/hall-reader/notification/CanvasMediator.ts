import AbstractHallCanvas from "../../hall-editor/AbstractHallCanvas";
import { CanvasNotification } from "./CanvasNotification";

export default interface CanvasMediator {
    notify(canvas: AbstractHallCanvas, notification: CanvasNotification): void;
}