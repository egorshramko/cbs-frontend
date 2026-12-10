import AbstractHallCanvas from "@/app/(application)/lib/hall-editor/AbstractHallCanvas";
import { TCanvasOptions } from "@/app/(application)/lib/hall-editor/HallEditorCanvas";
import { ActiveSelection, Canvas, FabricObject, StaticCanvas } from "fabric";
import ReaderThemeVisitor from "../hall-theme/impl/ReaderThemeVisitor";

export default class HallSchemeReader extends AbstractHallCanvas {

    private _paddingX: number;
    private _paddingY: number;

    private _backgroundCanvas: StaticCanvas;

    constructor(
        canvas?: HTMLCanvasElement,
        backgroundCanvas?: HTMLCanvasElement,
        options?: TCanvasOptions & { px?: number, py?: number }
    ) {

        super(canvas, options);

        this._paddingX = !!options?.px ? options.px : 0;
        this._paddingY = !!options?.py ? options.py : 0;

        this._backgroundCanvas = new StaticCanvas(backgroundCanvas);

        super.requestRenderAll();
    }

    async loadCanvasFromJson(json: string): Promise<void> {
        await this.loadFromJSON(json);
        this._prepareForWorking();
        this.requestRenderAll();
    }

    // Метод подготовки canvas к работе
    private _prepareForWorking() {

        //Обрезка холста до необходимых размеров
        this._cropToContent();

        //Включения режима чтения (запрет на редактирование схемы)
        this._enableReadMode();

        //Установка темы для зала
        this._applyTheme();
    }

    private _cropToContent() {
        this._selectAllObjects();
        this._moveActiveObjectToTopLeftCorner();

        const activeObject = this.getActiveObject();
        if (!!activeObject) {
            this.setDimensions({
                width: activeObject.width + 2 * this._paddingX,
                height: activeObject.height + 2 * this._paddingY
            });
        }
        this.discardActiveObject();
    }

    private _selectAllObjects() {
        const allObjectsSelection = new ActiveSelection(this.getObjects());
        this.setActiveObject(allObjectsSelection);
    }

    private _moveActiveObjectToTopLeftCorner() {
        const activeObject = this.getActiveObject();
        if (!!activeObject) {
            this._alignLeft(activeObject);
            this._alignTop(activeObject);
        }
        
    }

    private _alignLeft(object: FabricObject) {
        const width = object.getScaledWidth();
        object.set({
            left: width / 2 + this._paddingX
        });
        object.setCoords();
    }

    private _alignTop(object: FabricObject) {
        const height = object.getScaledHeight();
        object.set({
            top: height / 2 + this._paddingY
        });
        object.setCoords();
    }

    private _enableReadMode() {
        this.selection = false;
        this.getHallObjects().forEach(obj => obj.enableReadMode());
    }

    private _applyTheme() {
        this.backgroundColor = "#ffffff";
        const theme = new ReaderThemeVisitor();
        this.getHallObjects().forEach(obj => obj.setTheme(theme));
    }

    public async dispose(): Promise<boolean> {
        await this._backgroundCanvas.dispose();
        return super.dispose();
    }

}