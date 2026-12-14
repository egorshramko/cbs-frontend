import { StaticCanvas } from "fabric";
import { IHallCanvas } from "./IHallCanvas";
import { HallObject } from "../../hall-editor/objects/HallObject";

export default abstract class AbstractStaticHallCanvas extends StaticCanvas implements IHallCanvas {

    getHallObjects(): HallObject[] { 
        return this.getObjects()
            .filter(obj => obj instanceof HallObject)
            .map(obj => obj as HallObject);
    }
}