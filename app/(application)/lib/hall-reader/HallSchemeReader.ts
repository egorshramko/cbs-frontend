import AbstractHallCanvas from "@/app/(application)/lib/hall-editor/AbstractHallCanvas";
import { TCanvasOptions } from "@/app/(application)/lib/hall-editor/HallEditorCanvas";
import { ActiveSelection, Canvas, FabricObject, StaticCanvas, TPointerEvent } from "fabric";
import ReaderThemeVisitor from "../hall-theme/impl/ReaderThemeVisitor";
import HallSchemeLoader from "../hall-scheme-common/HallSchemeLoader";

type Dimensions = { width: number; height: number };

export default class HallSchemeReader extends AbstractHallCanvas implements HallSchemeLoader {

    private _paddingX: number;
    private _paddingY: number;

    private _backgroundCanvas: StaticCanvas;
    private _animationCanvas: StaticCanvas;

    constructor(
        canvas?: HTMLCanvasElement,
        backgroundCanvas?: HTMLCanvasElement,
        animationCanvas?: HTMLCanvasElement,
        options?: TCanvasOptions & { px?: number, py?: number }
    ) {

        super(canvas, options);

        this._paddingX = !!options?.px ? options.px : 0;
        this._paddingY = !!options?.py ? options.py : 0;

        this._backgroundCanvas = new StaticCanvas(backgroundCanvas);
        this._animationCanvas = new Canvas(animationCanvas);

        super.requestRenderAll();
    }

    /** @override */
    async loadSchemeFromJson(json: string): Promise<void> {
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

        //Перенос статичных элементов на фон для оптимизации перерисовки
        this._moveStaticElementsToBackground();

        this._initEvents();
    }

    private _cropToContent() {
        this._selectAllObjects();
        this._moveActiveObjectToTopLeftCorner();

        const activeObject = this.getActiveObject();

        if (!!activeObject) {
            const dimensions = this._calculateDimensions(
                activeObject.width, 
                activeObject.height, 
                this._paddingX, 
                this._paddingY);

            this.setDimensions(dimensions);
            this._backgroundCanvas.setDimensions(dimensions);
            this._animationCanvas.setDimensions(dimensions);
        }
        this.discardActiveObject();
    }

    private _calculateDimensions(
        width: number, 
        height: number, 
        px: number, 
        py: number): Partial<Dimensions> 
    {
        return {
            width: width + 2 * px,
            height: height + 2 * py
        }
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
        this.backgroundColor = "";
        this._backgroundCanvas.backgroundColor = "#ffffff";
        const theme = new ReaderThemeVisitor();
        this.getHallObjects().forEach(obj => obj.setTheme(theme));
    }

    private _moveStaticElementsToBackground() {
        const staticObjects = this.getHallObjects().filter(obj => obj.isStaticObject());
        this.remove(...staticObjects);
        this._backgroundCanvas.add(...staticObjects);
    }

    private _initEvents() {
        this.on('mouse:move', async event => {
            const target = this.findTarget(event.e).target;
            //console.log(target);
            target?.set({
                scaleX: 1.1,
                scaleY: 1.1
            });
            target?.setCoords();
            if (target !== undefined) {
                this._animationCanvas.getObjects().forEach(obj => this._animationCanvas.remove(obj));
                const cloned = await target.clone();
                this._animationCanvas.add(cloned);
            }
            
        });
    }

    public async dispose(): Promise<boolean> {
        await this._backgroundCanvas.dispose();
        return super.dispose();
    }

}