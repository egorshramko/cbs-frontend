import { Point } from "fabric";
import RowConfigData from "../../events/data/RowConfigData";
import { HallObject } from "../HallObject";
import { HallObjectFactory } from "./HallObjectFactory";
import { Seat } from "../Seat";
import { RowNumerationDirectionData } from "../../events/data/RowNumerationDirection";
import RowLabel from "../RowLabel";
import SeatConfigData from "../../events/data/SeatConfigData";

//Фабрика рядов
//Особенность этой фабрики в том, что она создает массив сидений (Seat[])
//по определенным правилам. Класса Row в иерархии не существует
export default class RowFactory implements HallObjectFactory {

    private _rowConfig: RowConfigData;
    private _seatConfig: SeatConfigData;

    constructor(rowConfig: RowConfigData, seatConfig: SeatConfigData) {
        this._rowConfig = rowConfig;
        this._seatConfig = seatConfig;
    }

    public createObject(point: Point): HallObject {
        throw "Operation not supported";
    }

    public createObjects(point: Point): HallObject[] {
        if (this._rowConfig.rounded && this._rowConfig.roundingRadius !== undefined) {
            return this._createRoundedRow(point);
        }
        else {
            return this._createStraightRow(point);
        }
    }

    private _createStraightRow(point: Point): HallObject[] {
        const seats: HallObject[] = [];
        const leftSeatPoint = this._getLeftSeatPoint(point);
        const rightSeatPoint = this._getRightSeatPoint(point);

        const rowLabels = this._getRowLabels(leftSeatPoint, rightSeatPoint);
        seats.push(...rowLabels);
        
        for (let i = 0; i < this._rowConfig.placesCount; i++) {
            const seatPoint = new Point(
                leftSeatPoint.x + i * (this._getSeatSize() + this._getSeatGap()),
                leftSeatPoint.y
            );
            const seat = new Seat(seatPoint, {
                width: this._seatConfig.seatSize,
                height: this._seatConfig.seatSize
            });
            if (!!this._rowConfig.rowNumber) {
                seat.row = this._rowConfig.rowNumber;
            }
            if (this._rowConfig.numerationDirection == RowNumerationDirectionData.LEFT_TO_RIGHT) {
                seat.place = i + 1;
            }
            else {
                seat.place = this._rowConfig.placesCount - i;
            }
            seats.push(seat);
        }

        return seats;
    }

    private _createRoundedRow(point: Point): HallObject[] {
        const seats: HallObject[] = [];
        const leftSeatPoint = this._getLeftSeatPoint(point);
        const rightSeatPoint = this._getRightSeatPoint(point);

        const rowLabels = this._getRowLabels(leftSeatPoint, rightSeatPoint);
        seats.push(...rowLabels);

        const straightLineHalf = this._getStraightSeatLineLength() / 2;

        //Угол дуги окружности, по которой будет располагаться ряд
        if (this._rowConfig.roundingRadius !== undefined) {
            //const rowArcAngle = 2 * Math.asin(straightLineHalf / this._rowConfig.roundingRadius);

            //Переход в полярные координаты

            //Поиск длины отрезка между точкой клика и центром окружности
            const lengthBetweenClickAndCircleCenter = Math.sqrt(Math.pow(this._rowConfig.roundingRadius, 2) - Math.pow(straightLineHalf, 2));

            //Точка полюса
            //const polePoint = new Point(point.x, point.y - lengthBetweenClickAndCircleCenter);
            const polePoint = new Point(point.x, lengthBetweenClickAndCircleCenter - point.y);

            //Точка левого сидения относительно полюса
            const leftSeatPointRelativelyPole = new Point(
                leftSeatPoint.x - polePoint.x, 
                - leftSeatPoint.y - polePoint.y); //?

            const rightSeatPointRelativelyPole = new Point(
                rightSeatPoint.x - polePoint.x,
                - rightSeatPoint.y - polePoint.y
            );

            const leftSeatFi = Math.PI + Math.atan(leftSeatPointRelativelyPole.y / leftSeatPointRelativelyPole.x);
            const rightSeatFi = 2 * Math.PI + Math.atan(rightSeatPointRelativelyPole.y / rightSeatPointRelativelyPole.x);
            const rowArcAngle = rightSeatFi - leftSeatFi;

            for (let i = 0; i < this._rowConfig.placesCount; i++) {
                const currentFi = leftSeatFi + i * (rowArcAngle / (this._rowConfig.placesCount - 1));

                const seatPoint = new Point(
                    this._rowConfig.roundingRadius * Math.cos(currentFi) + polePoint.x,
                    - (this._rowConfig.roundingRadius * Math.sin(currentFi) + polePoint.y)
                );

                //Угол поворота сидения
                const roundingAngle = this._getRotationAngle(polePoint.x, seatPoint.x);
                const seat = new Seat(seatPoint, { 
                    angle: roundingAngle,
                    width: this._seatConfig.seatSize,
                    height: this._seatConfig.seatSize
                });

                if (!!this._rowConfig.rowNumber) {
                    seat.row = this._rowConfig.rowNumber;
                }
                if (this._rowConfig.numerationDirection == RowNumerationDirectionData.LEFT_TO_RIGHT) {
                    seat.place = i + 1;
                }
                else {
                    seat.place = this._rowConfig.placesCount - i;
                }

                seats.push(seat);
            }
        }

        return seats;
        
    }

    //Получение меток ряда
    private _getRowLabels(leftSeatPoint: Point, rightSeatPoint: Point): HallObject[] {

        //Если не задан номер ряда, метки не создаются
        //Также метки не создаются, если не проставлен соответствующий чекбокс
        if (this._rowConfig.rowNumber === undefined || !this._rowConfig.createLabel) {
            return [];
        }

        const leftRowLabelX = leftSeatPoint.x - this._getSeatGap() * 4 - this._getSeatSize() / 2;
        const rightRowLabelX = rightSeatPoint.x + this._getSeatGap() * 4 + this._getSeatSize() / 2;

        const leftRowLabelPoint = new Point(leftRowLabelX, leftSeatPoint.y);
        const rightRowLabelPoint = new Point(rightRowLabelX, rightSeatPoint.y);

        const leftRowLabel = new RowLabel(leftRowLabelPoint, {
            _rowNumber: this._rowConfig.rowNumber,
            fontSize: this._rowConfig.rowLabelSize
        });
        const rightRowLabel = new RowLabel(rightRowLabelPoint, {
            _rowNumber: this._rowConfig.rowNumber,
            fontSize: this._rowConfig.rowLabelSize
        });

        return [leftRowLabel, rightRowLabel];
    }

    private _getRotationAngle(poleX: number, seatPointX: number): number {
        if (this._rowConfig.roundingRadius !== undefined) {
            const deltaX = Math.abs(seatPointX - poleX);
            if (seatPointX <= poleX) {
                return Math.asin(deltaX / this._rowConfig.roundingRadius) * 180 / Math.PI;
            }
            else {
                return - Math.asin(deltaX / this._rowConfig.roundingRadius) * 180 / Math.PI;
            }
            
            
        } 
        else {
            return 0
        }
    }

    private _getLeftSeatPoint(clickPoint: Point): Point {
        const straightLineLength = this._getStraightSeatLineLength();
        return new Point(
            clickPoint.x - Math.round(straightLineLength / 2), //точка клика - середина прямой между крайними сидениями
            clickPoint.y
        );
    }

    private _getRightSeatPoint(clickPoint: Point): Point {
        const straightLineLength = this._getStraightSeatLineLength();
        return new Point(
            clickPoint.x + Math.round(straightLineLength / 2),
            clickPoint.y
        );
    }

    //Получение длины прямой линии между крайними сидениями
    private _getStraightSeatLineLength(): number {
        
        const seatSize = this._getSeatSize();
        const seatGap = this._getSeatGap(); //Расстояние между сидениями в прямом ряду

        const placesCount = this._rowConfig.placesCount;

        //Расчет расстояния ведется между центрами двух крайних сидений, 
        //поэтому два крайних умножаются на половину размера (последнее слагаемое: (размер / 2) * 2 = размер), 
        //остальные на полный размер
        return (placesCount - 2) * seatSize + (placesCount - 1) * seatGap + seatSize;

    }

    //Возвращает отступ между сидениями (20% от размера сидения)
    private _getSeatGap(): number {
        return Math.round(this._seatConfig.seatSize * 0.2);
    }

    private _getSeatDiameter(): number {
        return Seat.baseRadius * 2 + Seat.baseStrokeWidth * 2;
    }

    //Возвращает фактический размер сидения в пикселях
    //Ширина сидения + суммарная толщина границ места слева и справа (поэтому умножаем на 2)
    private _getSeatSize(): number {
        return this._seatConfig.seatSize + Seat.baseStrokeWidth * 2;
    }

}