import MovieTextInformation from "@/app/(application)/movie/[id]/components/MovieTextInformation";
import Box from "@mui/material/Box";
import SessionInfo from "../metainf/SessionInfo";
import { Divider } from "@mui/material";
import { SessionData } from "../../lib/SessionData";

export default function DetailedSessionInformation({
  sessionFullInformation
} : {
  sessionFullInformation: SessionData
}) {
  return (
    <Box sx = {{
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      width: "100%"
    }}>
      <MovieTextInformation 
        movie={ sessionFullInformation.movie } 
        singleLineInformation
      />
      <Divider orientation="horizontal" flexItem />
      <SessionInfo sessionInfo={ sessionFullInformation.sessionInfo } />
      <Divider orientation="horizontal" flexItem />
    </Box>
  );
}