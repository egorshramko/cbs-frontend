import { GroupProps, Path, Point } from "fabric";
import { HallObject } from "./HallObject";
import HallObjectThemeVisitor from "../../hall-theme/HallObjectThemeVisitor";

export default class Tooltip extends HallObject {
    

    constructor(point: Point, options: Partial<GroupProps>) {

        const path = Tooltip._createPath(
            point,
            !!options.width ? options.width : 100,
            !!options.height ? options.height : 100
        );

        super([path], {});

    }

    private static _createPath(point: Point, width: number, height: number): Path {

        const moveToPoint = new Point(
            Math.round(point.x),
            Math.round(point.y - height / 2)
        );

        const path = new Path(`
            M ${moveToPoint.x} ${moveToPoint.y}
            l ${- Math.round(width / 2) + 5} 0

        `);  

        path.stroke = "black";
        path.strokeWidth = 2;
        path.fill = "";

        return path;

    }

    public getType(): string {
        return "Подсказка";
    }

    setColor(color: string): void {

    }

    setTheme(themeVisitor: HallObjectThemeVisitor): void {
        
    }

}