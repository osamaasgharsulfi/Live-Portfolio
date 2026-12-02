import { createGlobalStyle } from 'styled-components';

const toCssVariables = (tokens = {}) => Object.entries(tokens)
  .map(([key, value]) => `--${key}: ${value};`)
  .join('\n');

const GlobalStyles = createGlobalStyle`
  :root {
    ${({ theme }) => toCssVariables(theme.tokens)}
    color-scheme: ${({ theme }) => theme.colorScheme};
  }

  body {
    background: var(--bg);
    color: var(--fg);
    transition: background-color 0.4s ease, color 0.4s ease;
  }
`;

export default GlobalStyles;
