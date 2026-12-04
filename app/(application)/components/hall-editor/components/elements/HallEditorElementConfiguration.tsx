import { IEditorController } from "@/app/(application)/lib/hall-editor/controller/IEditorController";
import { ObjectType } from "@/app/(application)/lib/hall-editor/objects/ObjectType";
import RowConfiguration, { SeatRowConfigData } from "./config/RowConfiguration";
import { useState } from "react";
import RowConfigData from "@/app/(application)/lib/hall-editor/events/data/RowConfigData";
import ElementsLibraryUtils from "@/app/(application)/lib/hall-editor/model/util/ElementsLibraryUtils";
import { EditorEvent } from "@/app/(application)/lib/hall-editor/events/EditorEvent";
import RowLabelConfiguration from "./config/RowLabelConfiguration";
import SeatConfiguration from "./config/SeatConfiguration";
import SeatConfigData from "@/app/(application)/lib/hall-editor/events/data/SeatConfigData";

export default function HallEditorElementConfiguration({
  selectedElement,
  controller
} : {
  selectedElement: ObjectType,
  controller?: IEditorController
}) {

  const [rowConfiguration, setRowConfiguration] = useState<SeatRowConfigData>({
    ...ElementsLibraryUtils.getDefaultRowConfig(),
    ...ElementsLibraryUtils.getDefaultSeatConfig()
  });

  const [seatConfiguration, setSeatConfiguration] = useState<SeatConfigData>(
    ElementsLibraryUtils.getDefaultSeatConfig());

  function handleChangeRowConfiguration(config: SeatRowConfigData) {
    setRowConfiguration(config);
    controller?.handleEvent(EditorEvent.CHANGE_CONFIG, config);
  }

  function handleChangeSeatConfiguration(config: SeatConfigData) {
    setSeatConfiguration(config);
    controller?.handleEvent(EditorEvent.CHANGE_CONFIG, config);
  }

  if (selectedElement === ObjectType.SEAT) {
    return (
      <SeatConfiguration
        seatConfiguration={ seatConfiguration }
        onChangeSeatConfiguration={ handleChangeSeatConfiguration } />
    );
  }
  if (selectedElement === ObjectType.ROW) {
    return (
      <RowConfiguration 
        rowConfiguration={ rowConfiguration } 
        onChangeConfiguration={ handleChangeRowConfiguration }
        />
    );
  }
  if (selectedElement === ObjectType.ROW_LABEL) {
    return (
      <RowLabelConfiguration
        rowLabelConfiguration={ rowConfiguration as RowConfigData } 
        onChangeConfiguration={ handleChangeRowConfiguration }
        />
    );
  }
  return;

}