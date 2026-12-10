import { FabricObject, Group, GroupProps } from "fabric";
import HallObjectThemeVisitor from "../../hall-theme/HallObjectThemeVisitor";

export abstract class HallObject extends Group {

    protected _readMode: boolean;
    protected _staticObject: boolean;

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
    }

    public abstract getType(): string;

    abstract initEvents(): void;

    abstract setTheme(themeVisitor: HallObjectThemeVisitor): void;

    isStaticObject(): boolean {
        return this._staticObject;
    }

    enableReadMode(): void {
        this.selectable = false;
        this._readMode = true;
    }

}