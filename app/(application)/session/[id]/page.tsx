import Box from "@mui/material/Box";
import SeatSelectionPageWrapper from "./components/SeatSelectionPageWrapper";

export default async function SeatSelectionPage({
  params
} : {
  params: Promise<{ id: number }>
}) {

  const { id } = await params;

  return (
    <Box sx={{
      height: "100%"
    }}
    >
      <SeatSelectionPageWrapper id={ id } />
    </Box>
  );

}