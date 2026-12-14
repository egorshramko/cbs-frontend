import { Canvas } from "fabric";
import { HallObject } from "./objects/HallObject";
import HallSchemeLoader from "../hall-scheme-common/HallSchemeLoader";

export default abstract class AbstractHallCanvas extends Canvas implements HallSchemeLoader {

    abstract loadSchemeFromJson(json: string): Promise<void>;

    getHallObjects(): HallObject[] { 
        return this.getObjects()
            .filter(obj => obj instanceof HallObject)
            .map(obj => obj as HallObject);
    }
}