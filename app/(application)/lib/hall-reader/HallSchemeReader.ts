import { TCanvasOptions } from "@/app/(application)/lib/hall-editor/HallEditorCanvas";
import { ActiveSelection, Canvas, FabricObject, Group, StaticCanvas, util } from "fabric";
import ReaderThemeVisitor from "../hall-theme/impl/ReaderThemeVisitor";
import HallSchemeLoader from "../hall-scheme-common/HallSchemeLoader";
import AbstractHallCanvas from "../hall-editor/AbstractHallCanvas";
import ReaderInteractiveCanvas from "./canvas/ReaderInteractiveCanvas";
import AbstractStaticHallCanvas from "../hall-scheme-common/canvas/AbstractStaticHallCanvas";
import ReaderBackgroundCanvas from "./canvas/ReaderBackgroundCanvas";
import ReaderAnimationCanvas from "./canvas/ReaderAnimationCanvas";
import CanvasMediator from "./notification/CanvasMediator";
import { CanvasNotification } from "./notification/CanvasNotification";
import { HallObject } from "../hall-editor/objects/HallObject";
import HallObjectThemeVisitor from "../hall-theme/HallObjectThemeVisitor";
import HoverThemeVisitor from "../hall-theme/impl/HoverThemeVisitor";


type Dimensions = { width: number; height: number };

interface PaddingProps {
    px?: number;
    py?: number;
}

interface HallSchemeReaderProps {
    backgroundCanvas?: HTMLCanvasElement;
    interactiveCanvas?: HTMLCanvasElement;
    animationCanvas?: HTMLCanvasElement;
    options?: TCanvasOptions & PaddingProps;
}


export default class HallSchemeReader implements HallSchemeLoader, CanvasMediator {

    private _paddingX: number;
    private _paddingY: number;

    private _backgroundCanvas: AbstractStaticHallCanvas;
    private _interactiveCanvas: AbstractHallCanvas;
    private _animationCanvas: AbstractStaticHallCanvas;

    private _theme: HallObjectThemeVisitor;
    private _hoverTheme: HallObjectThemeVisitor;

    private _lastHoverTarget?: HallObject;

    constructor(
        props: HallSchemeReaderProps = {}
    ) {

        //Инициализация отступов
        this._paddingX = !!props.options?.px ? props.options.px : 0;
        this._paddingY = !!props.options?.py ? props.options.py : 0;

        //Создание объектов холстов
        this._backgroundCanvas = new ReaderBackgroundCanvas(
            props.backgroundCanvas, 
            {
                ...props.options,
                backgroundColor: "",
                renderOnAddRemove: false
            });

        this._interactiveCanvas = new ReaderInteractiveCanvas(
            props.interactiveCanvas,
            {
                ...props.options,
                backgroundColor: "",
                renderOnAddRemove: false
            },
            this);

        this._animationCanvas = new ReaderAnimationCanvas(
            props.animationCanvas,
            {
                ...props.options,
                backgroundColor: "",
                renderOnAddRemove: false
            });


        this._theme = new ReaderThemeVisitor();
        this._hoverTheme = new HoverThemeVisitor();
    }

    /** @override */
    async loadSchemeFromJson(json: string): Promise<void> {
        const objects = await this._getHallObjectsFromJson(json);
        this._showObjects(objects);
    }

    /** @override */
    notify(
        canvas: AbstractHallCanvas, 
        notification: CanvasNotification, 
        target?: HallObject
    ) {

        if (canvas === this._interactiveCanvas) {

            if (notification === CanvasNotification.MOUSE_MOVE) {
                this._handleMouseMove(notification, target);
            }

        }
    }

    private async _getHallObjectsFromJson(json: string): Promise<HallObject[]> {
        const scheme = JSON.parse(json);
        return util.enlivenObjects(scheme.objects);
    }

    private _showObjects(objects: HallObject[]) {
        this._applyTheme(objects, this._theme);
        const group = this._combineObjectsToGroup(objects);
        const canvasDimensions = this._calculateCanvasDimensions(group);
        const objectsReadyToShow = this._getObjectsReadyToShow(group, canvasDimensions);
        this._packCanvas(objectsReadyToShow, canvasDimensions);
        this._renderScheme();
    }

    private _applyTheme(objects: HallObject[], theme: HallObjectThemeVisitor) {
        objects.forEach(obj => obj.setTheme(theme));
    }

    private _calculateCanvasDimensions(allObjectsGroup: Group): Dimensions {
        return {
            width: Math.round(allObjectsGroup.width + 2 * this._paddingX),
            height: Math.round(allObjectsGroup.height + 2 * this._paddingY)
        }
    }

    private _combineObjectsToGroup(objects: HallObject[]): Group {
        return new Group(objects);
    }

    private _getObjectsReadyToShow(allObjectsGroup: Group, canvasDimensions: Dimensions): HallObject[] {
        this._centerGroup(allObjectsGroup, canvasDimensions);
        const hallObjects = allObjectsGroup.getObjects()
            .filter(obj => obj instanceof HallObject) as HallObject[];

        return hallObjects.map(obj => {
            const objMatrix = obj.calcTransformMatrix();
            const objOptions = util.qrDecompose(objMatrix);

            allObjectsGroup.remove(obj);
            obj.set({
                ...objOptions,
                originX: 'center',
                originY: 'center'
            });
            obj.setCoords();

            return obj
        });
    }

    private _centerGroup(group: Group, canvasDimensions: Dimensions) {
        group.set({
            left: canvasDimensions.width / 2,
            top: canvasDimensions.height / 2
        });
        group.setCoords();
    } 

    private _packCanvas(objects: HallObject[], canvasDimensions: Dimensions) {
        this._setCanvasDimensions(canvasDimensions);
        objects.forEach(obj => {
            obj.enableReadMode();
            if (obj.isStaticObject()) {
                this._backgroundCanvas.add(obj);
            }
            else {
                this._interactiveCanvas.add(obj);
            }
        });
    }

    private _setCanvasDimensions(dimensions: Dimensions) {
        this._backgroundCanvas.setDimensions(dimensions);
        this._interactiveCanvas.setDimensions(dimensions);
        this._animationCanvas.setDimensions(dimensions);
    }

    private _renderScheme() {
        this._backgroundCanvas.requestRenderAll();
        this._interactiveCanvas.requestRenderAll();
        this._animationCanvas.requestRenderAll();
    }

    private async _handleMouseMove(notification: CanvasNotification, target?: HallObject) {
        if (target !== this._lastHoverTarget) {
            this._lastHoverTarget = target;

            //Очистка холста анимации
            this._animationCanvas.remove(...this._animationCanvas.getObjects());

            //Получение объектов для выделения 
            const objectsToHover = target?.getConnectedObjects(this._interactiveCanvas);

            if (!objectsToHover || objectsToHover.length === 0) return;

            //Копирование объектов и установка темы наведенного элемента
            const objectsCopy = await Promise.all(objectsToHover.map(obj => obj.clone()));
            this._applyTheme(objectsCopy, this._hoverTheme);

            this._animationCanvas.add(...objectsCopy);

        }
        this._animationCanvas.requestRenderAll();
    }

    public async dispose(): Promise<boolean> {
        const disposeResults = await Promise.all([
            this._backgroundCanvas.dispose(),
            this._interactiveCanvas.dispose(),
            this._animationCanvas.dispose()
        ]);

        return new Promise((resolve) => {
            resolve(disposeResults.every(res => res));
        });
    }

}