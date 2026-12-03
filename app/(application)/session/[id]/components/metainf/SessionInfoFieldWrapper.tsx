import { Box } from "@mui/material";
import SessionInfoField from "./SessionInfoField";

export default function SessionInfoFieldWrapper({
  header,
  value
} : {
  header: string,
  value: string
}) {

  return (
    <Box sx={{
      display: "flex",
      justifyContent: "center",
      width: "100%"
    }}>
      <SessionInfoField
        header = { header }
        value = { value } />
    </Box>
  );

}