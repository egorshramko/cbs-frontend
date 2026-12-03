import { Box, Typography } from "@mui/material";

export default function SessionTimeInfo({
  dateTime
} : {
  dateTime: Date
}) {

  return (
    <Box>
      <Typography variant="body2">
        Время
      </Typography>
      <Typography>
        { dateTime.toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit"
        }) }
      </Typography>
    </Box>
  );

}