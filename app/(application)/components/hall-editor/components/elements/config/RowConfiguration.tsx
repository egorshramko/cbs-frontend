
import NumberField from "@/app/(application)/components/NumberField";
import RowConfigData from "@/app/(application)/lib/hall-editor/events/data/RowConfigData";
import { RowNumerationDirectionData } from "@/app/(application)/lib/hall-editor/events/data/RowNumerationDirection";
import SeatConfigData from "@/app/(application)/lib/hall-editor/events/data/SeatConfigData";
import { Checkbox, FormControl, FormControlLabel, InputLabel, MenuItem, Select, SelectChangeEvent } from "@mui/material";
import Box from "@mui/material/Box";
import { ChangeEvent, useState } from "react";

function RoundingRadius({
  show,
  value,
  step,
  onValueChange,
  onStepChange
} : {
  show: boolean,
  value?: number | null,
  step?: number | null,
  onValueChange?: (value: number | null) => void,
  onStepChange?: (value: number | null) => void
}) {
  if (show) {
    return (
      <Box sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        gap: "10px"
      }}>
        <NumberField
          label="Радиус скругления"
          size="small" 
          value={ value }
          step={ step !== null ? step : 1 }
          onValueChange={ onValueChange } />
        <NumberField
          label="Шаг радиуса скругления"
          size="small"
          value={ step }
          onValueChange={ onStepChange }
          />
      </Box>
    );
  }
}

export type SeatRowConfigData = Partial<RowConfigData> & Partial<SeatConfigData>;

export default function RowConfiguration({
  rowConfiguration,
  onChangeConfiguration
} : {
  rowConfiguration: SeatRowConfigData,
  onChangeConfiguration: (config: SeatRowConfigData) => void
}) {

  const [showRoundingRadius, setShowRoundingRadius] = useState(false);
  const [roundingRadiusStep, setRoundingRadiusStep] = useState(1);

  function handleChangeRowNumber(value: number | null) {
    const config = {...rowConfiguration};
    config.rowNumber = value !== null ? value : undefined;
    onChangeConfiguration(config);
  }

  function handleChangePlacesCount(value: number | null) {
    const config = {...rowConfiguration};
    if (value !== null) {
      config.placesCount = value;
    }
    onChangeConfiguration(config);
  }

  function handleChangeRoundedFlag(event: ChangeEvent<HTMLInputElement, Element>, checked: boolean) {
    const config = {...rowConfiguration};
    config.rounded = checked;
    if (checked && (config.roundingRadius === null || config.roundingRadius === undefined) ) {
      config.roundingRadius = 100;
    }
    setShowRoundingRadius(checked);
    onChangeConfiguration(config);
  }

  function handleChangeRoundingRadius(value: number | null) {
    const config = {...rowConfiguration};
    config.roundingRadius = !!value ? value : 100;
    onChangeConfiguration(config);
  }

  function handleChangeRoundingRadiusStep(value: number | null) {
    if (value !== null) {
      setRoundingRadiusStep(value);
    }
  }

  function handleChangeNumberingDirection(event: SelectChangeEvent) {
    const config = {...rowConfiguration};
    config.numerationDirection = event.target.value as RowNumerationDirectionData;
    onChangeConfiguration(config);
  }

  function handleChangeSeatSideSize(value: number | null) {
    const config = {...rowConfiguration};
    if (value !== null) {
      config.seatSize = value;
      onChangeConfiguration(config);
    }
  }

  function handleChangeLabelSize(value: number | null) {
    const config = {...rowConfiguration};
    if (value !== null) {
      config.rowLabelSize = value;
      onChangeConfiguration(config);
    }
  }

  function handleChangeCreateLabelFlag(event: ChangeEvent<HTMLInputElement, Element>, checked: boolean) {
    const config = {...rowConfiguration};
    config.createLabel = checked;
    onChangeConfiguration(config);
  }

  return (
    <Box sx={{
      display: "flex",
      flexDirection: "column",
      gap: "10px"
    }}>
      <Box sx={{
        display: "flex",
        gap: "10px"
      }}>
        <NumberField
          label="Номер ряда"
          size="small" 
          min={ 1 }
          value={ !rowConfiguration.rowNumber ? null : rowConfiguration.rowNumber }
          onValueChange={ handleChangeRowNumber }/>
        <NumberField
          label="Кол-во мест"
          size="small" 
          value={ rowConfiguration.placesCount }
          onValueChange={ handleChangePlacesCount } />
      </Box>
      <Box sx={{
        display: "flex",
        gap: "10px"
      }}>
        <NumberField
          label="Размер места"
          min={ 20 }
          max={ 100 }
          value = { rowConfiguration.seatSize }
          size="small"
          onValueChange={ handleChangeSeatSideSize } />
        <NumberField
          label="Размер метки"
          min={ 10 }
          value={ rowConfiguration.rowLabelSize }
          size="small"
          onValueChange={ handleChangeLabelSize } 
          disabled={ !rowConfiguration.createLabel } />
      </Box>
      <Box sx={{
        display: "flex",
        flexDirection: "column"
      }}>
        <FormControlLabel 
          control={
            <Checkbox
              defaultChecked={ true }
              value={ rowConfiguration.createLabel }
              onChange={ handleChangeCreateLabelFlag } />
          }
          label="Добавлять метку"
        />
        <FormControlLabel 
          control={
            <Checkbox 
              defaultChecked={ false } 
              value={ showRoundingRadius } 
              onChange={ handleChangeRoundedFlag } />
          }
          label="Закруглить ряд"
        />
      </Box>
      <RoundingRadius 
        show={ showRoundingRadius } 
        value={ rowConfiguration.roundingRadius }
        step={ roundingRadiusStep }
        onValueChange={ handleChangeRoundingRadius } 
        onStepChange={ handleChangeRoundingRadiusStep } />
      <Box sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch"
      }}>
        <FormControl size="small">
          <InputLabel id="seat-numbering-label">Нумерация мест</InputLabel>
          <Select 
            labelId="seat-numbering-label"
            id="seat-numbering-widget"
            label="Нумерация мест"
            value={ rowConfiguration.numerationDirection } 
            onChange={ handleChangeNumberingDirection }
          >
            <MenuItem value="left-right">Слева направо</MenuItem>
            <MenuItem value="right-left">Справа налево</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
}