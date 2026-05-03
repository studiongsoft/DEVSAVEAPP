/* ============================================================================
 * tokens.js — derived from tokens.json
 * ----------------------------------------------------------------------------
 * DO NOT EDIT. Regenerate via: node build/build-tokens.js
 * ========================================================================== */

export const tokens = {
  color: {
    brand: {
      primary: "#E8281A",
      primaryDark: "#C2190D",
      primaryLight: "#FF4B3A",
      primaryA08: "rgba(232, 40, 26, 0.08)",
      primaryA12: "rgba(232, 40, 26, 0.12)",
    },
    ink: {
      "50": "#F4F4F5",
      "100": "#E4E4E7",
      "200": "#D4D4D8",
      "300": "#A1A1AA",
      "400": "#71717A",
      "500": "#52525C",
      "600": "#3A3A42",
      "700": "#27272D",
      "800": "#1A1A1E",
      "900": "#0D0D0F",
    },
    surface: {
      white: "#FFFFFF",
    },
    semantic: {
      success: "#16A34A",
      successA10: "rgba(22, 163, 74, 0.10)",
      warning: "#D97706",
      warningA10: "rgba(217, 119, 6, 0.10)",
      error: "#DC2626",
      errorA10: "rgba(220, 38, 38, 0.10)",
      info: "#2563EB",
      infoA10: "rgba(37, 99, 235, 0.10)",
      pending: "#7C3AED",
      pendingA10: "rgba(124, 58, 237, 0.10)",
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    "2xl": 24,
    "3xl": 32,
    "4xl": 40,
    "5xl": 48,
    "6xl": 64,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    "2xl": 28,
    full: 9999,
  },
  borderWidth: {
    none: 0,
    thin: 1,
    medium: 2,
    thick: 3,
  },
  opacity: {
    transparent: 0,
    deemphasized: 0.6,
    muted: 0.5,
    disabled: 0.4,
    subtle: 0.08,
    soft: 0.12,
    full: 1,
  },
  focusRing: {
    width: 2,
    offset: 2,
    color: "#E8281A",
  },
  controlSize: {
    xs: 28,
    sm: 32,
    md: 40,
    lg: 44,
    xl: 52,
  },
  fontSize: {
    xs: 11,
    sm: 12,
    base: 14,
    md: 15,
    lg: 17,
    xl: 20,
    "2xl": 24,
    "3xl": 28,
    "4xl": 36,
  },
  fontWeight: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    heavy: "800",
    black: "850",
  },
  lineHeight: {
    tight: 1.05,
    snug: 1.25,
    normal: 1.45,
    relaxed: 1.625,
  },
  letterSpacing: {
    tight: -0.9,
    normal: 0,
    wide: 0.6,
    wider: 0.8,
  },
  fontFamily: {
    base: "Inter",
    mono: "SF Mono",
  },
  shadow: {
    sm: {
      web: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)",
      rn: {
        shadowColor: "rgba(0, 0, 0, 0.08)",
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 1,
      },
    },
    md: {
      web: "0 4px 12px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.07)",
      rn: {
        shadowColor: "rgba(0, 0, 0, 0.10)",
        shadowOffset: {
          width: 0,
          height: 4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 3,
      },
    },
    lg: {
      web: "0 12px 32px rgba(0,0,0,0.14), 0 4px 12px rgba(0,0,0,0.08)",
      rn: {
        shadowColor: "rgba(0, 0, 0, 0.14)",
        shadowOffset: {
          width: 0,
          height: 12,
        },
        shadowOpacity: 0.14,
        shadowRadius: 32,
        elevation: 8,
      },
    },
    xl: {
      web: "0 24px 48px rgba(0,0,0,0.18), 0 8px 20px rgba(0,0,0,0.10)",
      rn: {
        shadowColor: "rgba(0, 0, 0, 0.18)",
        shadowOffset: {
          width: 0,
          height: 24,
        },
        shadowOpacity: 0.18,
        shadowRadius: 48,
        elevation: 16,
      },
    },
    focusRing: {
      web: "0 0 0 3px rgba(232, 40, 26, 0.08)",
      rn: {
        shadowColor: "rgba(232, 40, 26, 0.08)",
        shadowOffset: {
          width: 0,
          height: 0,
        },
        shadowOpacity: 0.08,
        shadowRadius: 0,
        elevation: 0,
      },
    },
    focusRingError: {
      web: "0 0 0 3px rgba(220, 38, 38, 0.10)",
      rn: {
        shadowColor: "rgba(220, 38, 38, 0.10)",
        shadowOffset: {
          width: 0,
          height: 0,
        },
        shadowOpacity: 0.1,
        shadowRadius: 0,
        elevation: 0,
      },
    },
  },
  motion: {
    durationMs: {
      fast: 150,
      base: 250,
      slow: 400,
      spring: 350,
      tap: 100,
      stagger: 30,
    },
    easing: {
      standard: [0.4, 0, 0.2, 1],
      spring: [0.34, 1.56, 0.64, 1],
    },
  },
  layout: {
    screenMaxWidth: 430,
    headerHeight: 64,
    bottomSafeMin: 16,
    viewportFullWidth: "100vw",
    viewportFullHeight: "100vh",
  },
};

export default tokens;
