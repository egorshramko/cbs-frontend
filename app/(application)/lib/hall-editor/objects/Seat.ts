import { classRegistry, FabricObject, GroupProps, Point, Rect, StaticCanvas } from "fabric";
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

    //VIP-места с одинаковым ID
    private _vipSeats?: Seat[];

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
        this.objectCaching = false;
        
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
        //this._initReadModeEvents();
    }

    public setTheme(themeVisitor: HallObjectThemeVisitor) {
        themeVisitor.applyThemeToSeat(this);
    }

    getConnectedObjects(canvas: StaticCanvas): HallObject[] {
        if (!this.vipId) {
            return super.getConnectedObjects(canvas);
        }
        else {
            return canvas.getObjects('Seat')
                .filter(obj => 
                    obj instanceof Seat && obj.vipId === this.vipId) as HallObject[];
        }
    }

    private _initReadModeEvents() {

        if (this._readModeEventsInitialized) return;

        this.on('mouseover', () => {

            //Кеширование смежных vip-мест
            if (!!this.vipId && !this._vipSeats) {
                this._vipSeats = this.canvas?.getObjects()
                    .filter(obj => obj instanceof Seat && obj.vipId === this.vipId) as Seat[];
            }

            if (!!this.canvas && !this._isHovered) {

                if (!!this.vipId) {
                    this._vipSeats
                        ?.forEach(seat => {
                            this._hoverOn(seat as Seat);
                        });
                }
                else {
                    this._hoverOn(this);
                }

                this.canvas.requestRenderAll();
                
            }

        });

        this.on('mouseout', () => {

            //Кеширование смежных vip-мест
            if (!!this.vipId && !this._vipSeats) {
                this._vipSeats = this.canvas?.getObjects()
                    .filter(obj => obj instanceof Seat && obj.vipId === this.vipId) as Seat[];
            }

            if (!!this.canvas && !!this._isHovered) {

                if (!!this.vipId) {
                    this._vipSeats?.forEach(seat => this._hoverOff(seat));
                }
                else {
                    this._hoverOff(this);
                }

                this.canvas.requestRenderAll();

            }

        });

        this._readModeEventsInitialized = true;

    }

    private _hoverOn(seat: Seat) {

        if (seat._isHovered) return;

        seat._isHovered = true;
        seat.set({
            scaleX: 1.1,
            scaleY: 1.1
        });
        seat.setCoords();
    }

    private _hoverOff(seat: Seat) {

        if (!seat._isHovered) return;

        seat._isHovered = false;
        seat.set({
            scaleX: 1.0,
            scaleY: 1.0
        });
        seat.setCoords();
    }

}

classRegistry.setClass(Seat);