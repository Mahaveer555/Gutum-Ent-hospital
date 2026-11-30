/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // --- Master Healthcare Design System (Inspired by Kridha Hospital) ---
        primary: {
          DEFAULT: '#1172BD',       // Primary Medical Blue
          topbar: '#105C9F',        // Top Bar Blue
          dark: '#0C4C85',          // Dark Blue
          light: '#E5F2FC',         // Light Blue Background
          50: '#E5F2FC',
          100: '#CCE5F9',
          500: '#1172BD',
          600: '#105C9F',
          700: '#0C4C85',
        },
        accent: {
          red: '#ED1421',           // Appointment Red
          'red-hover': '#C90E19',   // Red Hover
        },
        secondary: {
          DEFAULT: '#1172BD',
          dark: '#0C4C85',
        },
        'bg-soft': '#F2F6FA',       // Light Medical Background
        'bg-light-blue': '#E5F2FC', // Light Blue Background
        'bg-muted': '#E5F2FC',
        border: '#DCE5EE',          // Border Color
        text: {
          DEFAULT: '#172435',       // Primary Text
          secondary: '#526174',     // Secondary Text
          muted: '#526174',
          light: '#526174',
          dark: '#172435',
        },
        whatsappgreen: '#25D366',
        'footer-navy': '#0C192B',   // Footer Navy

        // Legacy compatibility aliases
        medicalred: {
          DEFAULT: '#ED1421',
          dark: '#C90E19',
          50: '#FEF2F2',
          100: '#FEE2E2',
        },
        medicalnavy: {
          DEFAULT: '#0C192B',
          light: '#172435',
          dark: '#0C192B',
        },
        gold: {
          DEFAULT: '#F4B400',
        },
        darkheading: '#172435',
        bodytext: '#526174',
        hospitalgrey: '#F2F6FA',
        bordergrey: '#DCE5EE',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'card': '10px',
        'btn': '8px',
        'xl': '12px',
        '2xl': '14px',
      },
      boxShadow: {
        'hospital': '0 2px 12px rgba(17, 114, 189, 0.06)',
        'hospital-lg': '0 8px 24px rgba(17, 114, 189, 0.10)',
        'blue-btn': '0 4px 12px rgba(17, 114, 189, 0.22)',
        'red-btn': '0 4px 14px rgba(237, 20, 33, 0.25)',
      },
      maxWidth: {
        'container': '1280px',
      },
    },
  },
  plugins: [],
};
