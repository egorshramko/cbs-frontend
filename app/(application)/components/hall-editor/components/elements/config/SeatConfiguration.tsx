import NumberField from "@/app/(application)/components/NumberField";
import SeatConfigData from "@/app/(application)/lib/hall-editor/events/data/SeatConfigData";
import Box from "@mui/material/Box";

export default function SeatConfiguration({
  seatConfiguration,
  onChangeSeatConfiguration
} : {
  seatConfiguration: SeatConfigData,
  onChangeSeatConfiguration: (config: SeatConfigData) => void
}) {

  function handleChangeElementsCount(value: number | null) {
    const config = {...seatConfiguration};
    if (value !== null) {
      config.seatsCount = value;
      onChangeSeatConfiguration(config);
    }
  }

  function handleChangeSeatSideSize(value: number | null) {
    const config = {...seatConfiguration};
    if (value !== null) {
      config.seatSize = value;
      onChangeSeatConfiguration(config);
    }
  }

  return (
    <Box sx={{
      display: "flex",
      flexDirection: "column",
      gap: "10px"
    }}>
      <NumberField 
        label="Количество элементов" 
        min={ 1 } 
        max={ 400 } 
        value = { seatConfiguration.seatsCount }
        size="small" 
        helperText="Значение должно быть от 1 до 400" 
        onValueChange={ handleChangeElementsCount } />
      <NumberField
        label="Размер места"
        min={ 20 }
        max={ 100 }
        value = { seatConfiguration.seatSize }
        size="small"
        onValueChange={ handleChangeSeatSideSize }
      />
    </Box>
  );

}