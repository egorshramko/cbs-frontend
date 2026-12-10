import { classRegistry, FabricObject, GroupProps, Point, Rect } from "fabric";
import { HallObject } from "./HallObject";
import HallObjectThemeVisitor from "../../hall-theme/HallObjectThemeVisitor";

interface SeatProps extends Partial<GroupProps> {
    row?: number;
    place?: number;
    vipId?: string;
    vipPlaceExtension?: string;
}

export class Seat extends HallObject {
    
    public static readonly baseRadius: number = 10;
    public static readonly baseStrokeWidth: number = 2;

    static type = "Seat";
    static customProperties = ['row', 'place', 'vipId', 'vipPlaceExtension'];

    declare row?: number;
    declare place?: number;
    declare vipId?: string;
    declare vipPlaceExtension?: string;

    private _isHovered: boolean;

    constructor(pointOrObjects: Point | FabricObject[], options: SeatProps = {}) {

        const isDeserialization = Array.isArray(pointOrObjects);

        const components: FabricObject[] = 
            isDeserialization 
            ? pointOrObjects 
            : [
                new Rect({
                    fill: "",
                    stroke: "black",
                    strokeWidth: Seat.baseStrokeWidth,
                    width: options.width !== undefined && options.width !== null ? options.width : 20,
                    height: options.height !== undefined && options.height !== null ? options.height : 20,
                    rx: 5,
                    ry: 5
                })
            ];

        super(components, 
            isDeserialization 
                ? {
                    ...options,
                    lockScalingX: true,
                    lockScalingY: true,
                    hasControls: false,
                    padding: 3
                } 
                : {
                    angle: options.angle,
                    left: (pointOrObjects as Point).x,
                    top: (pointOrObjects as Point).y,
                    lockScalingX: true,
                    lockScalingY: true,
                    hasControls: false,
                    padding: 3
                });

        this._isHovered = false;
    }

    public setFill(fill: string) {
        this.getObjects().forEach(obj => obj.fill = fill);
    } 

    public setStroke(stroke: string) {
        this.getObjects().forEach(obj => obj.stroke = stroke);
    }

    public setRow(row: number) {
        this.row = row;
    }

    public getRow(): number | undefined {
        return this.row;
    }

    public setPlace(place: number) {
        this.place = place;
    }

    public getPlace(): number | undefined {
        return this.place;
    }

    public setVipId(vipId: string) {
        this.vipId = vipId;
    }

    public getVipId() {
        return this.vipId;
    }

    public setVipPlaceExtension(ext: string) {
        this.vipPlaceExtension = ext;
    }

    public getVipPlaceExtension(): string | undefined {
        return this.vipPlaceExtension;
    }

    public getType(): string {
        return "Место";
    }

    public enableReadMode(): void {
        super.enableReadMode();

        this.hoverCursor = 'pointer';
        this._initReadModeEvents();
    }

    public initEvents(): void {

        if (!!this._readMode) {
            this._initReadModeEvents();
        }
        
    }

    public setTheme(themeVisitor: HallObjectThemeVisitor) {
        themeVisitor.applyThemeToSeat(this);
    }

    private _initReadModeEvents() {
        this.on('mouseover', () => {

            if (!!this.canvas) {

                if (!this._isHovered) {
                    this._isHovered = true;
                    this.scaleToWidth(Math.round(this.width * 1.1));
                    this.scaleToHeight(Math.round(this.height * 1.1));

                    if (!!this.vipId) {
                        this.canvas.getObjects()
                            .filter(obj => obj instanceof Seat && obj.vipId === this.vipId)
                            .forEach(obj => {
                                obj.scaleToWidth(Math.round(obj.width * 1.1));
                                obj.scaleToHeight(Math.round(obj.height * 1.1));
                                if (obj instanceof Seat) {
                                    obj._isHovered = true;
                                }
                                
                            });
                    }

                    this.canvas.requestRenderAll();
                }
                
            }

        });

        this.on('mouseout', () => {

            if (!!this.canvas) {

                if (!!this._isHovered) {
                    this._isHovered = false;
                    this.scaleToWidth(Math.round(this.width));
                    this.scaleToHeight(Math.round(this.height));

                    if (!!this.vipId) {
                        this.canvas.getObjects()
                            .filter(obj => obj instanceof Seat && obj.vipId === this.vipId)
                            .forEach(obj => {
                                obj.scaleToWidth(Math.round(obj.width));
                                obj.scaleToHeight(Math.round(obj.height));
                                if (obj instanceof Seat) {
                                    obj._isHovered = false;
                                }
                            });
                    }

                    this.canvas.requestRenderAll();
                }

                
            }

        });

    }

}

classRegistry.setClass(Seat);