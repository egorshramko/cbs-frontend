import { EditorEventData } from "../events/data/EditorEventData";
import RowConfigData from "../events/data/RowConfigData";
import SeatConfigData from "../events/data/SeatConfigData";
import { EditorEvent } from "../events/EditorEvent";
import { ElementsLibrary } from "../model/ElementsLibrary";
import { IEditorController } from "./IEditorController";

export class ElementsLibraryController implements IEditorController {

    private _elementsLibrary: ElementsLibrary;

    constructor(elementsLibrary: ElementsLibrary) {
        this._elementsLibrary = elementsLibrary;
    }

    public handleEvent(event: EditorEvent, data?: EditorEventData): void {
        switch (event) {
            case EditorEvent.CHANGE_SELECTED_ELEMENT:
                if (!!data) {
                    this.handleChangeSelectedElement(data);
                }
                break;
            case EditorEvent.CHANGE_CONFIG:
                if (!!data) {
                    this.handleChangeConfig(data);
                }
        }
    }

    public handleChangeSelectedElement(data: EditorEventData) {
        this._elementsLibrary.selectedObjectType = data.selectedElement; 
    }

    public handleChangeConfig(data: EditorEventData) {
        this._elementsLibrary.rowConfig = data as RowConfigData;
        this._elementsLibrary.seatConfig = data as SeatConfigData;
    }

}