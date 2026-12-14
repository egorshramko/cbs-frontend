import { EditorEvent } from "../events/EditorEvent";
import AbstractHallCanvas from "../AbstractHallCanvas";
import { IEditorController } from "./IEditorController";
import IFileLoader from "../../file-loader/IFileLoader";
import HallSchemeExporter from "../../hall-scheme-common/HallSchemeExporter";
import HallSchemeLoader from "../../hall-scheme-common/HallSchemeLoader";

export default class JsonController implements IEditorController {

    //private _hallEditorCanvas: AbstractHallCanvas;
    private _hallSchemeExporter?: HallSchemeExporter;
    private _hallSchemeLoader?: HallSchemeLoader;
    private _fileLoader: IFileLoader;

    constructor(
            fileLoader: IFileLoader,
            hallSchemeLoader?: HallSchemeLoader,
            hallSchemeExporter?: HallSchemeExporter
        ) 
    {
        this._hallSchemeExporter = hallSchemeExporter;
        this._hallSchemeLoader = hallSchemeLoader;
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
        if (!this._hallSchemeExporter) {
            throw new Error("Hall scheme exporter is undefined");
        }

        const canvasJsonObject = this._hallSchemeExporter.exportToJson();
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

        if (!this._hallSchemeLoader) {
            throw new Error("Hall scheme loader is undefined");
        }

        const json: string = await this._fileLoader.getFileContent();
        await this._hallSchemeLoader.loadSchemeFromJson(json);

    }

}