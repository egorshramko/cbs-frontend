import NumberField from "@/app/(application)/components/NumberField";
import RowConfigData from "@/app/(application)/lib/hall-editor/events/data/RowConfigData";
import Box from "@mui/material/Box";

export default function RowLabelConfiguration({
  rowLabelConfiguration,
  onChangeConfiguration
} : {
  rowLabelConfiguration: RowConfigData,
  onChangeConfiguration: (config: RowConfigData) => void
}) {

  function handleChangeRowNumber(value: number | null) {
    const config = {...rowLabelConfiguration};
    config.rowNumber = value !== null ? value : undefined;
    onChangeConfiguration(config); 
  }

  return (
    <Box sx={{
      display: "flex", 
      flexDirection: "column",
      gap: "10px"
    }}>
      <NumberField
        label="Номер ряда"
        size="small"
        min={ 0 }
        value={ !rowLabelConfiguration.rowNumber ? null : rowLabelConfiguration.rowNumber }
        onValueChange={ handleChangeRowNumber } />
    </Box>
  );

}