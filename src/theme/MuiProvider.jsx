import { useMemo } from 'react'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'

function readCssVar(name, fallback) {
  if (typeof window === 'undefined') return fallback
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return value || fallback
}

export default function MuiProvider({ children }) {
  const theme = useMemo(
    () =>
      createTheme({
        cssVariables: true,
        breakpoints: {
          values: {
            xs: 0,
            sm: 600,
            md: 900,
            lg: 1200,
            xl: 1536,
          },
        },
        typography: {
          fontFamily: "'Manrope', sans-serif",
          h1: { fontFamily: "'Sora', sans-serif" },
          h2: { fontFamily: "'Sora', sans-serif" },
          h3: { fontFamily: "'Sora', sans-serif" },
          h4: { fontFamily: "'Sora', sans-serif" },
          button: { textTransform: 'none', fontWeight: 600 },
        },
        shape: { borderRadius: 16 },
        palette: {
          mode: 'dark',
          primary: { main: readCssVar('--theme-copper', '#ff5a1f') },
          secondary: { main: readCssVar('--theme-mint', '#2dd4bf') },
          background: {
            default: readCssVar('--theme-ink', '#0b1220'),
            paper: readCssVar('--theme-panel', '#121a2b'),
          },
          text: {
            primary: readCssVar('--theme-paper', '#e8eef8'),
            secondary: readCssVar('--theme-fog', '#94a3b8'),
          },
          divider: readCssVar('--theme-line', '#243049'),
        },
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              body: {
                backgroundColor: 'transparent',
              },
            },
          },
          MuiContainer: {
            defaultProps: {
              maxWidth: 'lg',
            },
            styleOverrides: {
              root: {
                paddingLeft: 20,
                paddingRight: 20,
                '@media (min-width:900px)': {
                  paddingLeft: 32,
                  paddingRight: 32,
                },
              },
            },
          },
        },
      }),
    [],
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      {children}
    </ThemeProvider>
  )
}
