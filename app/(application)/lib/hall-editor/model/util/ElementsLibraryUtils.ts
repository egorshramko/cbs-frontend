import RowConfigData from "../../events/data/RowConfigData";
import { RowNumerationDirectionData } from "../../events/data/RowNumerationDirection";
import SeatConfigData from "../../events/data/SeatConfigData";

export default class ElementsLibraryUtils {

    public static getDefaultRowConfig(): RowConfigData {
        return {
            placesCount: 10,
            rounded: false,
            numerationDirection: RowNumerationDirectionData.LEFT_TO_RIGHT,
            rowLabelSize: 14,
            createLabel: true
        };
    }

    public static getDefaultSeatConfig(): SeatConfigData {
        return {
            seatsCount: 1,
            seatSize: 20
        }
    }
    
}