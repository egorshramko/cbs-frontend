import { EditorEvent } from "../events/EditorEvent";
import AbstractHallCanvas from "../AbstractHallCanvas";
import { IEditorController } from "./IEditorController";
import IFileLoader from "../../file-loader/IFileLoader";

export default class JsonController implements IEditorController {

    private _hallEditorCanvas: AbstractHallCanvas;
    private _fileLoader: IFileLoader;

    constructor(
            hallEditorCanvas: AbstractHallCanvas,
            fileLoader: IFileLoader) 
    {
        this._hallEditorCanvas = hallEditorCanvas;
        this._fileLoader = fileLoader;
    }

    public async handleEvent(event: EditorEvent) {
        switch (event) {
            case EditorEvent.EXPORT_JSON:
                this._handleExportJsonEvent();
                break;
            case EditorEvent.IMPORT_JSON:
                await this._handleImportJsonEvent();
                break;
        }
    }

    private _handleExportJsonEvent() {
        const canvasJsonObject = this._hallEditorCanvas.toJSON();
        const canvasJson = JSON.stringify(canvasJsonObject);

        const blob = new Blob([canvasJson], {type: 'application/json'});
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = "schema.json";
        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    private async _handleImportJsonEvent() {

        const json: string = await this._fileLoader.getFileContent();

        await this._hallEditorCanvas.loadCanvasFromJson(json);

    }

}