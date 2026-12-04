import RowConfigData from "../events/data/RowConfigData";
import { HallObjectFactory } from "../objects/factory/HallObjectFactory";
import RowFactory from "../objects/factory/RowFactory";
import RowLabelFactory from "../objects/factory/RowLabelFactory";
import { ScreenFactory } from "../objects/factory/ScreenFactory";
import { SeatFactory } from "../objects/factory/SeatFactory";
import { ObjectType } from "../objects/ObjectType";
import ElementsLibraryUtils from "./util/ElementsLibraryUtils";

export class ElementsLibrary {

    private _selectedObjectType: ObjectType | null | undefined;
    private _elementsCount: number;
    private _rowConfig?: RowConfigData;

    constructor() {
        this._selectedObjectType = null;
        this._elementsCount = 1;
    }

    public set selectedObjectType(type: ObjectType | null | undefined) {
        this._selectedObjectType = type;
        if (this._selectedObjectType === ObjectType.ROW && !this._rowConfig) {
            this._rowConfig = ElementsLibraryUtils.getDefaultRowConfig();
        }
    }

    public get selectedObjectType(): ObjectType | null {
        if (this._selectedObjectType === undefined) {
            return null;
        }
        return this._selectedObjectType;
    }

    public set rowConfig(rowConfig: RowConfigData) {
        this._rowConfig = rowConfig;
    }

    public get rowConfig(): RowConfigData | undefined {
        return this._rowConfig;
    }

    public set elementsCount(count: number) {
        this._elementsCount = count;
    } 

    public get elementsCount(): number {
        return this._elementsCount;
    }

    public getObjectFactory(): HallObjectFactory | null {
        if (!!this._selectedObjectType) {
            switch (this._selectedObjectType) {
                case ObjectType.SCREEN:
                    return new ScreenFactory(this._elementsCount);
                case ObjectType.SEAT:
                    return new SeatFactory(this._elementsCount);
                case ObjectType.ROW:
                    if (this._rowConfig !== undefined) {
                        return new RowFactory(this._rowConfig);
                    }
                    break;
                case ObjectType.ROW_LABEL:
                    if (this._rowConfig !== undefined) {
                        return new RowLabelFactory(this._rowConfig);
                    }
                    break;
                    
            }
        }
        return null;
    }


}