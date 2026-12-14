import { HallScreen } from "../../hall-editor/objects/HallScreen";
import RowLabel from "../../hall-editor/objects/RowLabel";
import { Seat } from "../../hall-editor/objects/Seat";
import HallObjectThemeVisitor from "../HallObjectThemeVisitor";

export default class ReaderThemeVisitor implements HallObjectThemeVisitor {
    
    applyThemeToSeat(seat: Seat): void {
        seat.set({
            fill: "#d6d6d6",
            stroke: "#d6d6d6",
            scaleX: 1,
            scaleY: 1
        });
    }

    applyThemeToHallScreen(hallScreen: HallScreen): void {
        hallScreen.setColor("#c5c5c5");
    }

    applyThemeToRowLabel(rowLabel: RowLabel): void {

    }

}