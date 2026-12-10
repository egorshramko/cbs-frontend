import { classRegistry, FabricObject, FabricText, GroupProps, Point, TextProps } from "fabric";
import { HallObject } from "./HallObject";
import HallObjectThemeVisitor from "../../hall-theme/HallObjectThemeVisitor";

interface RowLabelProps extends Partial<GroupProps> {
    _rowNumber?: number;
}

export default class RowLabel extends HallObject {

    declare _rowNumber?: number;

    static type = "RowLabel";
    static customProperties = ['rowNumber'];

    constructor(
        pointOrObjects: Point | FabricObject[],
        options: RowLabelProps & Partial<TextProps> = {}
    ) {

        const isDeserialization = Array.isArray(pointOrObjects);

        const rowLabelText = !!options?._rowNumber?.toString() ? options._rowNumber.toString() : "";

        const components: FabricObject[] = 
            isDeserialization 
            ? pointOrObjects 
            : [
                new FabricText(rowLabelText, {
                    fontFamily: "Inter, sans-serif",
                    fontSize: options.fontSize !== undefined && 
                        options.fontSize !== null 
                            ? options.fontSize 
                            : 14      
                })
            ];

        super(components, 
            isDeserialization 
                ? {
                    ...options,
                    lockScalingX: true,
                    lockScalingY: true,
                    hasControls: false
                } 
                : {
                    left: (pointOrObjects as Point).x,
                    top: (pointOrObjects as Point).y,
                    lockScalingX: true,
                    lockScalingY: true,
                    hasControls: false
                });

    }

    public set rowNumber(value: number) {
        this._rowNumber = value;
        this._updateLabelText();
    }

    public get rowNumber(): number | undefined {
        return this._rowNumber;
    }

    public getType(): string {
        return "Метка ряда";
    }

    public enableReadMode(): void {
        super.enableReadMode();
        this.hoverCursor = 'default';
        this._staticObject = true;
    }

    public initEvents(): void {
        
    }

    public setTheme(themeVisitor: HallObjectThemeVisitor): void {
        themeVisitor.applyThemeToRowLabel(this);
    }

    private _updateLabelText() {
        const components = this.getObjects();
        if (!!components && components.length > 0) {
            components[0].set({
                text: this._rowNumber?.toString()
            });
        }
    }

}

classRegistry.setClass(RowLabel);