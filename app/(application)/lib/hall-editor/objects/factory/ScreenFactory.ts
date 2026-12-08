import { Point } from "fabric";
import { HallObject } from "../HallObject";
import { HallScreen } from "../HallScreen";
import { HallObjectFactory } from "./HallObjectFactory";

export class ScreenFactory implements HallObjectFactory {

    public createObject(point: Point): HallObject {
        return new HallScreen(point);
    }

    public createObjects(point: Point): HallObject[] {

        const screen: HallObject = this.createObject(point); 

        return [screen];
    }

}