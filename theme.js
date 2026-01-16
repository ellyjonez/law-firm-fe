import { extendTheme } from "@chakra-ui/react";

const customColors = {
  blue: {
    50: '#e4f0ff',
    100: '#bad1ff',
    200: '#90b3ff',
    300: '#6594ff',
    400: '#3b76ff',
    500: '#0449e9',
    600: '#0439b6',
    700: '#032982',
    800: '#02194f',
    900: '#010a1b',
  },
  red: {
    50: '#f7e8e5',
    100: '#ebb1aa',
    200: '#de7a6f',
    300: '#d24334',
    400: '#c62c1f',
    500: '#a24936',
    600: '#7e392b',
    700: '#5a291f',
    800: '#361914',
    900: '#120a09', 
  },
  green: {
    50: '#e5f1e5',
    100: "#E6EDED",
    200: "#CCDADB",
    300: "#B1CDCD",
    400: "#97C0C0",
    500: "#2C6A69",
    600: "#286060",
    700: "#235656",
    800: "#1D4B4B",
    900: "#183F3F"
  },
  caribbeanCurrent: {
    50: '#e6f2f6',
    100: '#bfe4ec',
    200: '#99d5e3',
    300: '#73c7da',
    400: '#4db8d0',
    500: '#257385',
    600: '#1f5b68',
    700: '#1a424c',
    800: '#142a30',
    900: '#0e1113',
  },
  berkeleyBlue: {
    50: '#e9ebf1',
    100: '#c5c7d8',
    200: '#a1a3c0',
    300: '#7c80a7',
    400: '#585d8f',
    500: '#233b5c',
    600: '#1c3049',
    700: '#152537',
    800: '#0e1924',
    900: '#060c12',
  },
  yinmnBlue: {
    50: '#e8eef5',
    100: '#c4ceda',
    200: '#a0aebf',
    300: '#7c8ea4',
    400: '#576e89',
    500: '#344e78',
    600: '#293d5e',
    700: '#1e2c44',
    800: '#131a2a',
    900: '#080911',
  },
  slateGray: {
    50: '#f1f2f7',
    100: '#d9dae0',
    200: '#c1c2c9',
    300: '#a9a9b3',
    400: '#91919c',
    500: '#6c7391',
    600: '#565a73',
    700: '#404156',
    800: '#2a2838',
    900: '#14111b',
  },
  frenchGray: {
    50: '#fafafc',
    100: '#f0f0f5',
    200: '#e6e5ef',
    300: '#dcdbe8',
    400: '#d3d0e2',
    500: '#c7c5d0',
    600: '#a19fa7',
    700: '#7a797e',
    800: '#545355',
    900: '#2d2c2b',
  },
  babyPowder: {
    50: '#ffffff',
    100: '#fefefe',
    200: '#fdfdfd',
    300: '#fcfcfc',
    400: '#fbfbfb',
    500: '#fdfffc',
    600: '#c6c9c7',
    700: '#909392',
    800: '#5a5d5e',
    900: '#252829',
  },
  richBlack: {
    50: '#4c5154',
    100: '#3c3f43',
    200: '#2d2e32',
    300: '#1d1e21',
    400: '#0e0f10',
    500: '#0b131e',
    600: '#090f19',
    700: '#060b13',
    800: '#03060e',
    900: '#000209',
  },
};

const customFonts = {
  fonts: {
    heading: `'Roboto', sans-serif`,
    serif: `'Lora', serif`,
    sansSerif: `'Roboto', sans-serif`,
    body: `'Lora', serif`,
    button: `'Roboto', sans-serif`,
  },
  fontWeights: {
    normal: 400,
    medium: 500,
    bold: 700,
  },
};


const customStyles = {
  styles: {
    global: {
      "address": {
        fontStyle: 'normal',
        fontFamily: `'Roboto', sans-serif`,
      },
      ':root': {
        '--link-color-light': customColors.caribbeanCurrent[500],
        '--link-color-dark': customColors.blue[200],
        '--link-color-hover-light': customColors.caribbeanCurrent[600],
        '--link-color-hover-dark': customColors.blue[300],
      },
      'body.chakra-ui-dark': {
        // Define or override CSS variables for dark mode if needed
        '--link-color': 'var(--link-color-dark)',
        '--link-color-hover': 'var(--link-color-hover-dark)'
      },
      'body.chakra-ui-light': {
        // Define or override CSS variables for light mode if needed
        '--link-color': 'var(--link-color-light)',
        '--link-color-hover': 'var(--link-color-hover-light)'
      },
      ".prose": {
        '& a': {
          color: 'var(--link-color)',
          textDecoration: 'underline',
        },
        '& a:hover': {
          color: 'var(--link-color-hover)',
        },
        '& ul': {
          paddingLeft: '20px',
          marginBottom: '10px',
        },
        '& ol': {
          paddingLeft: '20px',
          marginBottom: '10px',
        },
        '& li': {
          fontSize: '1.1rem',
          marginBottom: '10px',
        },
        '& p': {
          marginBottom: '1.3rem',
          fontSize: '1.1rem'
        },
        '& h2': {
          fontSize: '1.5rem',
          marginBottom: '1.3rem',
          fontWeight: '700',
        },
        '& h3': {
          fontSize: '1.3rem',
          marginBottom: '1.3rem',
          fontWeight: '700',
        },
        '& h4': {
          fontSize: '1.2rem',
          marginBottom: '1.3rem',
          fontWeight: '700',
        },
        '.alert': {
          '& p': {
            marginBottom: '0.5rem',
          },
          '& p:last-child': {
            marginBottom: '0',
          },
          '& ul': {
            marginBottom: '0.5rem',
          },
          '& ol': {
            marginBottom: '0.5rem',
          },
        },
      }
    } 
  }
}


const customComponents = {
  components: {
    Button: {
      baseStyle: {
        fontWeight: 'bold',
        fontFamily: `'Roboto', sans-serif`,
      },
    },
  }
};


const config = {
  config: {
    initialColorMode: "light",
    useSystemColorMode: true,
  },
};

const theme = extendTheme({
  ...customComponents,
  colors: customColors,
  ...customFonts,
  config: config,
  ...customStyles,
});

export default theme;
