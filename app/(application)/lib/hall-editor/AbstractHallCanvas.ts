import { Canvas } from "fabric";
import { HallObject } from "./objects/HallObject";
import HallSchemeLoader from "../hall-scheme-common/HallSchemeLoader";

export default abstract class AbstractHallCanvas extends Canvas {

    getHallObjects(): HallObject[] { 
        return this.getObjects()
            .filter(obj => obj instanceof HallObject)
            .map(obj => obj as HallObject);
    }
}