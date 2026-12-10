import { HallScreen } from "../hall-editor/objects/HallScreen";
import RowLabel from "../hall-editor/objects/RowLabel";
import { Seat } from "../hall-editor/objects/Seat";

export default interface HallObjectThemeVisitor {
    applyThemeToSeat(seat: Seat): void;
    applyThemeToHallScreen(hallScreen: HallScreen): void;
    applyThemeToRowLabel(rowLabel: RowLabel): void;
}