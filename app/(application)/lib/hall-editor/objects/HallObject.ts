import { FabricObject, Group, GroupProps, StaticCanvas } from "fabric";
import HallObjectThemeVisitor from "../../hall-theme/HallObjectThemeVisitor";

export abstract class HallObject extends Group {

    protected _readMode: boolean;
    protected _staticObject: boolean;
    protected _readModeEventsInitialized: boolean;

    constructor(
        objects: FabricObject[],
        options: Partial<GroupProps>
    ) {
        super(objects, {
            ...options,
            borderColor: "red",
            cornerColor: "red"
        });

        this._staticObject = false;
        this._readMode = false;
        this._readModeEventsInitialized = false;
    }

    public abstract getType(): string;

    abstract setTheme(themeVisitor: HallObjectThemeVisitor): void;

    isStaticObject(): boolean {
        return this._staticObject;
    }

    enableReadMode(): void {
        this.selectable = false;
        this._readMode = true;
    }

    getConnectedObjects(canvas: StaticCanvas): HallObject[] {
        return [this];
    }

}