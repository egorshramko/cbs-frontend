import Movie from "@/app/(application)/movie/[id]/lib/Movie";
import SessionInfoData from "./SessionInfoData";

export interface SessionData {
    movie: Movie,
    sessionInfo: SessionInfoData
}