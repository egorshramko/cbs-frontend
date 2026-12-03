import { Box, Button, Typography } from "@mui/material"
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';

export default function BackButton({
  href, text
} : {
  href: string,
  text: string
}) {

  return (
    <Button sx={{
      paddingLeft: 0
    }}
      variant="text"
      href={ href }>
      <Box sx={{
        display: "flex",
        gap: "10px"
      }}>
        <ArrowBackOutlinedIcon />
        <Typography sx={{
          fontWeight: 400,
          fontSize: "14px"
        }}>
          { text }
        </Typography>
      </Box>
    </Button>
  );
}