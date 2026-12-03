import { Box, Typography } from "@mui/material";

export default function SessionMetaInfoField({
  header,
  value
} : {
  header: string,
  value: string
}) {

  return (
    <Box sx={{
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      alignItems: "flex-start"
    }}>
      <Typography variant="body2">
        { header }
      </Typography>
      <Typography 
        sx={{
          fontWeight: 500
        }}
        variant="body1">
        { value }
      </Typography>
    </Box>
  );

}