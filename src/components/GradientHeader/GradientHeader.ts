import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const GradientHeader = styled(Typography)(() => ({
  background: "linear-gradient(90deg, #FF6D00, #FF9700)",
  'background-clip': "text",
  '-webkit-background-clip': "text", /* Chrome/Safari/Edge */
  color: "transparent",
  '-webkit-text-fill-color': "transparent", /* Safari/Chrome */
}));
