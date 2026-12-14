import { HallScreen } from "../../hall-editor/objects/HallScreen";
import RowLabel from "../../hall-editor/objects/RowLabel";
import { Seat } from "../../hall-editor/objects/Seat";
import HallObjectThemeVisitor from "../HallObjectThemeVisitor";

export default class ReaderThemeVisitor implements HallObjectThemeVisitor {
    
    applyThemeToSeat(seat: Seat): void {
        seat.setFill("#d6d6d6");
        seat.setStroke("#d6d6d6");
        seat.scaleX = 1;
        seat.scaleY = 1;
    }

    applyThemeToHallScreen(hallScreen: HallScreen): void {
        hallScreen.setColor("#c5c5c5");
    }

    applyThemeToRowLabel(rowLabel: RowLabel): void {

    }

}