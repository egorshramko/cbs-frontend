import { Canvas } from "fabric";
import { HallObject } from "./objects/HallObject";
import { IHallCanvas } from "../hall-scheme-common/canvas/IHallCanvas";

export default abstract class AbstractHallCanvas extends Canvas implements IHallCanvas {

    getHallObjects(): HallObject[] { 
        return this.getObjects()
            .filter(obj => obj instanceof HallObject)
            .map(obj => obj as HallObject);
    }
}