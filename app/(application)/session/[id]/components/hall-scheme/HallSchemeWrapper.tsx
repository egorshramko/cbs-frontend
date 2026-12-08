import { Box, Typography } from "@mui/material";
import HallScheme from "../../../../components/hall-reader/HallScheme";

export default function HallSchemeWrapper() {
  return (
    <Box sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      <Typography variant="h6">
        Выберите места
      </Typography>
      <HallScheme 
        backgroundColor="#E8E8E8"
        hallSchemeUrl="/galaxy_hall_7.json" />
    </Box>
  );
}