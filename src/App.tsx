import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, THEME_ID, createTheme } from '@mui/material/styles';

const queryClient = new QueryClient();
const theme = { [THEME_ID]: createTheme() };

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <h1>Hello pokeapi</h1>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
