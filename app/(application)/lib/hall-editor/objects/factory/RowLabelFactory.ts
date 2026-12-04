import { Point } from "fabric";
import { HallObjectFactory } from "./HallObjectFactory";
import { HallObject } from "../HallObject";
import RowLabel from "../RowLabel";
import RowConfigData from "../../events/data/RowConfigData";

export default class RowLabelFactory implements HallObjectFactory {

    private _config: RowConfigData;

    constructor(config: RowConfigData) {
        this._config = config;
    }

    public createObject(point: Point): HallObject {
        return new RowLabel(point, {
            _rowNumber: this._config.rowNumber,
            fontSize: this._config.rowLabelSize
        });
    }

    public createObjects(point: Point): HallObject[] {
        return [this.createObject(point)];
    }

}