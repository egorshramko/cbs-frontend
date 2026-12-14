import { HallObject } from "../../hall-editor/objects/HallObject";

export interface IHallCanvas {
    getHallObjects(): HallObject[];
}