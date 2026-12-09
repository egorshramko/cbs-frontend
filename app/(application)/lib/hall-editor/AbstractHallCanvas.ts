import { Canvas } from "fabric";
import { HallObject } from "./objects/HallObject";

export default abstract class AbstractHallCanvas extends Canvas {
    abstract loadCanvasFromJson(json: string): Promise<void>;

    getHallObjects(): HallObject[] { 
        return this.getObjects()
            .filter(obj => obj instanceof HallObject)
            .map(obj => obj as HallObject);
    }
}