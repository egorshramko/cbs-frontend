import { HallScreen } from "../../hall-editor/objects/HallScreen";
import RowLabel from "../../hall-editor/objects/RowLabel";
import { Seat } from "../../hall-editor/objects/Seat";
import HallObjectThemeVisitor from "../HallObjectThemeVisitor";

export default class HoverThemeVisitor implements HallObjectThemeVisitor {

    applyThemeToSeat(seat: Seat): void {
        seat.setStroke("#6D28D9");
        seat.set({
            scaleX: 1.1,
            scaleY: 1.1
        });
        seat.setCoords();
    }

    applyThemeToHallScreen(hallScreen: HallScreen): void {
        throw new Error("Unsupported theme for HallScreen");
    }

    applyThemeToRowLabel(rowLabel: RowLabel): void {
        throw new Error("Unsupported theme for RowLabel");
    }

}