import { Box, Divider } from "@mui/material";
import SessionInfoData from "../../lib/SessionInfoData";
import SessionInfoFieldWrapper from "./SessionInfoFieldWrapper";
import { DateUtils } from "@/app/(application)/lib/utils/DateUtils";

export default function SessionInfo({
  sessionInfo
} : {
  sessionInfo: SessionInfoData
}) {

  function getDateString(date: Date) {
    const localDateString = date.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long"
    });

    const weekDay = DateUtils.getTodayOrWeekDay(date, true);
    return localDateString + ", " + weekDay;
  } 

  return (
    <Box
      sx={{
        display: "flex",
        gap: "10px",
        width: "100%",
        justifyContent: "space-between"
      }}
    >
      <SessionInfoFieldWrapper 
        header = { "Кинотеатр" }
        value = { sessionInfo.cinema } />
      <Divider orientation="vertical" flexItem />
      <SessionInfoFieldWrapper 
        header = { "Зал" }
        value = { sessionInfo.hall } />
      <Divider orientation="vertical" flexItem />
      <SessionInfoFieldWrapper
        header = { "Дата" }
        value = { getDateString(sessionInfo.datetime) } />
      <Divider orientation="vertical" flexItem />
      <SessionInfoFieldWrapper
        header = { "Время" }
        value = { sessionInfo.datetime.toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit"
        }) } />
    </Box>
  );

}