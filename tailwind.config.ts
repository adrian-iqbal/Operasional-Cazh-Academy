import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const screens = {
  // => @media (min-width: 360px) { ... }
  mobileS: "360px",
  // => @media (min-width: 480px) { ... }
  mobileM: "480px",
  // => @media (min-width: 640px) { ... }
  mobileL: "640px",
  // => @media (min-width: 768px) { ... }
  tablet: "768px",
  // => @media (min-width: 960px) { ... }
  laptop: "960px",
  // => @media (min-width: 1024px) { ... }
  laptopM: "1024px",
  // => @media (min-width: 1280px) { ... }
  laptopL: "1280px",
  // => @media (min-width: 1440px) { ... }
  desktopL: "1440px",
  // => @media (min-width: 1920px) { ... }
  desktopFullHD: "1920px",
};

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens,
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        border: {
          DEFAULT: "hsl(var(--border))",
          danger: "hsl(var(--border-danger))",
          highlight: "hsl(var(--border-highlight))",
          hover: "hsl(var(--border-hover))",
          info: "hsl(var(--border-info))",
          neutral: "hsl(var(--border-neutral))",
          progress: "hsl(var(--border-progress))",
          strong: "hsl(var(--border-strong))",
          success: "hsl(var(--border-success))",
          warning: "hsl(var(--border-warning))",
        },
        button: {
          DEFAULT: "hsl(var(--button))",
          hover: "var(--button-hover)",
        },
        header: "hsl(var(--header))",
        icon: {
          DEFAULT: "hsl(var(--icon))",
          hover: "hsl(var(--icon-hover))",
        },
        nav: {
          heading: "hsl(var(--nav-heading))",
          hover: "hsl(var(--nav-hover))",
          surface: "hsl(var(--nav-surface))",
        },
        overlay: "hsl(var(--overlay))",
        surface: {
          DEFAULT: "hsl(var(--surface))",
          lowered: "hsl(var(--surface-lowered))",
          raised: "hsl(var(--surface-raised))",
        },
        status: {
          weak: {
            danger: "hsl(var(--status-danger-weak))",
            highlight: "hsl(var(--status-highlight-weak))",
            info: "hsl(var(--status-info-weak))",
            neutral: "hsl(var(--status-neutral-weak))",
            progress: "hsl(var(--status-progress-weak))",
            success: "hsl(var(--status-success-weak))",
            warning: "hsl(var(--status-warning-weak))",
          },
          danger: "hsl(var(--status-danger))",
          highlight: "hsl(var(--status-highlight))",
          info: "hsl(var(--status-info))",
          neutral: "hsl(var(--status-neutral))",
          notification: "hsl(var(--status-notification))",
          progress: "hsl(var(--status-progress))",
          success: "hsl(var(--status-success))",
          warning: "hsl(var(--status-warning))",
        },
        text: {
          DEFAULT: "hsl(var(--text))",
          "neutral-strong": "hsl(var(--text-neutral-strong))",
          "on-accent": "hsl(var(--text-on-accent))",
          "warning-strong": "hsl(var(--text-warning-strong))",
          danger: "hsl(var(--text-danger))",
          error: "hsl(var(--text-error))",
          highlight: "hsl(var(--text-highlight))",
          info: "hsl(var(--text-info))",
          link: "hsl(var(--text-link))",
          neutral: "hsl(var(--text-neutral))",
          progress: "hsl(var(--text-progress))",
          success: "hsl(var(--text-success))",
          warning: "hsl(var(--text-warning))",
          weak: "hsl(var(--text-weak))",
          weaker: "hsl(var(--text-weaker))",
          weakest: "hsl(var(--text-weakest))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      spacing: {
        px: "1px",
        0: "0",
        0.5: "0.125rem",
        1: "0.25rem",
        1.5: "0.375rem",
        2: "0.5rem",
        2.5: "0.625rem",
        3: "0.75rem",
        3.5: "0.875rem",
        4: "1rem",
        5: "1.25rem",
        6: "1.5rem",
        6.5: "1.68rem",
        7: "1.75rem",
        8: "2rem",
        9: "2.25rem",
        10: "2.5rem",
        11: "2.75rem",
        12: "3rem",
        13: "3.25rem",
        14: "3.5rem",
        13.8: "3.8rem",
        16: "4rem",
        18: "4.375rem",
        20: "5rem",
        24: "6rem",
        24.4: "6.4rem",
        31: "7rem",
        31.5: "7.5rem",
        31.8: "7.85rem",
        32: "8rem",
        33: "8.7rem",
        36: "9rem",
        37: "9.375rem",
        40: "10rem",
        41: "10.625rem",
        44: "11rem",
        45: "11.26rem",
        46: "11.9rem",
        48: "12rem",
        50: "13rem",
        56: "14rem",
        60: "15rem",
        64: "16rem",
        68: "17rem",
        72: "18rem",
        76: "19rem",
        80: "20rem",
        81: "21rem",
        83: "22rem",
        84: "22.5rem",
        85: "23rem",
        96: "24rem",
        97: "26.5rem",
        105: "29.75rem",
      },
      borderWidth: {
        DEFAULT: "1px",
        2: "2px",
        3: "3px",
        4: "4px",
        8: "8px",
      },
      container: {
        center: true,
        padding: "1rem",
        screens: {
          mobileL: "640px",
          tablet: "768px",
          laptop: "960px",
          laptopM: "1024px",
          laptopL: "1280px",
          desktopL: "1440px",
          desktopFullHD: "1920px",
        },
      },
      fontSize: {
        "4xs": "0.25rem", // 8px
        "3xs": "0.5rem", // 8px
        xxs: "0.625rem", // 10px
        xs: "0.75rem", // 12px
        sm: "0.875rem", // 14px
        base: "1rem", // 16px
        lg: "1.125rem", // 18px
        xl: "1.25rem", // 20px
        "2xl": "1.5rem", // 24px
        "3xl": "1.875rem", // 30px
        "4xl": "2.25rem", // 36px
        "5xl": "3rem", // 48px
        "6xl": "3.75rem", // 60px
        "7xl": "4.5rem", // 72px
        "8xl": "6rem", // 96px
        "9xl": "8rem", // 144px
      },
      maxWidth: {
        xs: "20rem", // 320px
        sm: "30rem", // 480px
        md: "48rem", // 768px
        lg: "50rem", // 800px
        xl: "60rem", // 960px
        "2xl": "70rem", // 1120px
        "3xl": "80rem", // 1280px
        "4xl": "90rem", // 1440px
        "5xl": "100rem", // 1600px
        full: "100%",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        spinner: {
          from: { opacity: "1" },
          to: { opacity: "0.15" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        spinner: "spinner 1.2s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};
export default config;
