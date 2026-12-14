import { HallScreen } from "../../hall-editor/objects/HallScreen";
import RowLabel from "../../hall-editor/objects/RowLabel";
import { Seat } from "../../hall-editor/objects/Seat";
import HallObjectThemeVisitor from "../HallObjectThemeVisitor";

export default class ReaderThemeVisitor implements HallObjectThemeVisitor {
    
    applyThemeToSeat(seat: Seat): void {
        seat.setFill("#ffffff");
        seat.setStroke("#979797");
        seat.scaleX = 1;
        seat.scaleY = 1;
    }

    applyThemeToHallScreen(hallScreen: HallScreen): void {
        hallScreen.setColor("#979797");
    }

    applyThemeToRowLabel(rowLabel: RowLabel): void {

    }

}