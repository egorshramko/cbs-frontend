import { FabricText, GroupProps, Path, Point } from "fabric";
import { HallObject } from "./HallObject";
import HallObjectThemeVisitor from "../../hall-theme/HallObjectThemeVisitor";

export default class Tooltip extends HallObject {
    

    constructor(point: Point, options: Partial<GroupProps>) {

        console.debug("Tooltip constructor");

        const width = !!options.width ? options.width : 100;
        const height = !!options.height ? options.height : 100;
        const path = Tooltip._createPath(
            point,
            width,
            height
        );

        const text = Tooltip._createText(
            point, 
            width,
            height
        )

        super([path, text], {});

    }

    private static _createPath(point: Point, width: number, height: number): Path {

        const moveToPoint = new Point(
            Math.round(point.x),
            Math.round(point.y - height / 2)
        );

        const noteTailHeight = height * 0.2;
        const noteTailSide = Math.round(Math.sqrt((4 * Math.pow(noteTailHeight, 2)) / 3));

        const path = new Path(`
            M ${moveToPoint.x} ${moveToPoint.y}
            l ${- Math.round(width / 2) + 5} 0
            a 5 5 0 0 0 -5 5
            l 0 ${Math.round(height * 0.8 - 10)}
            a 5 5 0 0 0 5 5
            l ${Math.round(width / 2 - 5 - noteTailSide / 2)} 0
            l ${Math.round(noteTailSide / 2)} ${noteTailHeight}
            l ${Math.round(noteTailSide / 2)} ${- noteTailHeight}
            l ${Math.round(width / 2 - 5 - noteTailSide / 2)} 0
            a 5 5 0 0 0 5 -5
            l 0 ${- Math.round(height * 0.8 - 10)}
            a 5 5 0 0 0 -5 -5
            Z
        `);  

        path.stroke = "black";
        path.strokeWidth = 2;
        path.fill = "black";

        return path;

    }

    private static _createText(point: Point, width: number, height: number): FabricText {
        return new FabricText("Привет", {
            left: point.x,
            top: point.y - Math.round(height * 0.06),
            fontSize: 11, 
            fill: "white",
            fontFamily: "Inter, sans-serif"
        });
    }

    public getType(): string {
        return "Подсказка";
    }

    setColor(color: string): void {

    }

    setTheme(themeVisitor: HallObjectThemeVisitor): void {
        
    }

}