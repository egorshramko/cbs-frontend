import RowConfigData from "../events/data/RowConfigData";
import SeatConfigData from "../events/data/SeatConfigData";
import { HallObjectFactory } from "../objects/factory/HallObjectFactory";
import RowFactory from "../objects/factory/RowFactory";
import RowLabelFactory from "../objects/factory/RowLabelFactory";
import { ScreenFactory } from "../objects/factory/ScreenFactory";
import { SeatFactory } from "../objects/factory/SeatFactory";
import { ObjectType } from "../objects/ObjectType";
import ElementsLibraryUtils from "./util/ElementsLibraryUtils";

export class ElementsLibrary {

    private _selectedObjectType: ObjectType | null | undefined;
    private _rowConfig?: RowConfigData;
    private _seatConfig?: SeatConfigData;

    constructor() {
        this._selectedObjectType = null;
    }

    public set selectedObjectType(type: ObjectType | null | undefined) {
        this._selectedObjectType = type;
        if (this._selectedObjectType === ObjectType.ROW && !this._rowConfig) {
            this._rowConfig = ElementsLibraryUtils.getDefaultRowConfig();
            this._seatConfig = ElementsLibraryUtils.getDefaultSeatConfig();
        }
        if (this._selectedObjectType === ObjectType.SEAT && !this._seatConfig) {
            this._seatConfig = ElementsLibraryUtils.getDefaultSeatConfig();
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

    public set seatConfig(seatConfig: SeatConfigData) {
        this._seatConfig = seatConfig;
    }

    public get seatConfig(): SeatConfigData | undefined {
        return this._seatConfig;
    }

    public getObjectFactory(): HallObjectFactory | null {
        if (!!this._selectedObjectType) {
            switch (this._selectedObjectType) {
                case ObjectType.SCREEN:
                    return new ScreenFactory();
                case ObjectType.SEAT:
                    if (this._seatConfig !== undefined) {
                        return new SeatFactory(this._seatConfig);
                    }
                    break;
                case ObjectType.ROW:
                    if (this._rowConfig !== undefined && this._seatConfig !== undefined) {
                        return new RowFactory(this._rowConfig, this._seatConfig);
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