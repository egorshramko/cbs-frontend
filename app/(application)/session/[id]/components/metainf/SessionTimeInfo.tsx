import { Box, Typography } from "@mui/material";

export default function SessionTimeInfo({
  dateTime
} : {
  dateTime: Date
}) {

  return (
    <Box sx={{
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      alignItems: "flex-start"
    }}>
      <Typography variant="body2">
        Время
      </Typography>
      <Typography 
        sx={{
          fontWeight: 500
        }}
        variant="body1">
        { dateTime.toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit"
        }) }
      </Typography>
    </Box>
  );

}