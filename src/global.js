import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    --nb-bg: ${({ theme }) => theme.bg};
    --nb-surface: ${({ theme }) => theme.surface};
    --nb-surface-alt: ${({ theme }) => theme.surfaceAlt};
    --nb-text: ${({ theme }) => theme.text};
    --nb-muted: ${({ theme }) => theme.muted};
    --nb-border: ${({ theme }) => theme.border};
    --nb-accent: ${({ theme }) => theme.accent};
    --nb-accent-hover: ${({ theme }) => theme.accentHover};
    --nb-accent-text: ${({ theme }) => theme.accentText};
    --nb-radius: 14px;
  }

  html, body {
    margin: 0;
    padding: 0;
    min-height: 100%;
    overflow-x: hidden;
  }

  *, *::after, *::before {
    box-sizing: border-box;
  }

  body {
    background: var(--nb-bg);
    color: var(--nb-text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    transition: background-color 180ms ease, color 180ms ease;
  }

  a {
    color: var(--nb-accent);
    text-decoration: none;
  }

  button, input, select {
    font-family: inherit;
  }
`;
