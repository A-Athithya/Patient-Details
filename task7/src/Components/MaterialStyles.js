import { styled } from "@mui/material/styles";
import { Card, Button, TextField } from "@mui/material";

export const GlassCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius,
  boxShadow: "0 8px 30px rgba(17,24,39,0.06)",
  background: "white",
}));

export const PrimaryButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  "&:hover": { backgroundColor: theme.palette.primary.dark },
}));

export const SearchField = styled(TextField)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));
