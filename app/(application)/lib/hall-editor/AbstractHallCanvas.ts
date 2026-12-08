import { Canvas } from "fabric";

export default abstract class AbstractHallCanvas extends Canvas {
    abstract loadCanvasFromJson(json: string): Promise<void>;
}