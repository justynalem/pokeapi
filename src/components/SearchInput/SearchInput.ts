import { InputBase } from "@mui/material";
import { styled } from "@mui/material/styles";

export const SearchInput = styled(InputBase)(() => ({
  '& .MuiInputBase-input': {
    background: '#1E1E1E',
    borderRadius: '20px',
    color: '#555866',
    padding: '8px 12px',
    minWidth: '120px'
  }
}));