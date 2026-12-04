import { Point } from "fabric";
import { HallObject } from "../HallObject";
import { Seat } from "../Seat";
import { HallObjectFactory } from "./HallObjectFactory";
import SeatConfigData from "../../events/data/SeatConfigData";

export class SeatFactory implements HallObjectFactory {

    private _config: SeatConfigData;

    constructor(config: SeatConfigData) {
        this._config = config;
    }

    public createObject(point: Point): HallObject {
        return new Seat(
            point,
            {
                width: this._config.seatSize,
                height: this._config.seatSize
            }
        );
    }

    public createObjects(point: Point): HallObject[] {

        // Расчет количества строк и столбцов объектов (сидения добавляются в виде квадрата)

        // Округление корня из количества объектов до большего целого. 
        // Так, для 8 элементов получится, что они будут вписаны в квадрат 3х3 объекта
        const sideLength = Math.ceil(Math.sqrt(this._config.seatsCount)); 

        //Вычисление стороны сидения в пикселях (радиус + толщина границы) * 2
        const seatSide = this._config.seatSize;

        //Вычисление отступа между центрами объектов (20% от размера места)
        const gapBetweenObjects = Math.round(this._config.seatSize * 0.2);

        //Вычисление длины и ширины зоны добавляемых объектов в пикселях
        const zoneSide = (seatSide + gapBetweenObjects) * sideLength - gapBetweenObjects;

        //Вычисление центра первого элемента в первой строке
        const firstElementCenterX = point.x - Math.round(zoneSide / 2) + Math.round(seatSide / 2);
        const firstElementCenterY = point.y - Math.round(zoneSide / 2) + Math.round(seatSide / 2);

        const seats: HallObject[] = [];

        for (let row = 0; row < sideLength && seats.length < this._config.seatsCount; row++) {
            const rowCenterY = firstElementCenterY + row * (seatSide + gapBetweenObjects);
            for (let col = 0; col < sideLength && seats.length < this._config.seatsCount; col++) {
                const seatX = firstElementCenterX + col * (seatSide + gapBetweenObjects);
                const seatPoint: Point = new Point({
                    x: seatX, 
                    y: rowCenterY
                });
                const seat = this.createObject(seatPoint);
                seats.push(seat);
            }
        }

        return seats;
    }

}