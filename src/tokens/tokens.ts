/**
 * ELA+ design tokens — generated verbatim from design-reference/tokens.json.
 * Do not edit by hand; the JSON reference is the source of truth.
 */
export const tokens = {
  "color": {
    "brand": {
      "plum": {
        "base": "#42102B",
        "hover": "#531436",
        "active": "#2C0B1C",
        "050": "#F3EBEF"
      },
      "champagne": {
        "base": "#DAA67A",
        "icon": "#C48855",
        "text": "#9B5E2A",
        "050": "#F8EDE3"
      },
      "lilac": {
        "base": "#A88AA7",
        "text": "#6E4F6C",
        "050": "#EFE7EE"
      },
      "graphite": "#1E1E1E",
      "offwhite": "#FAF8F5"
    },
    "surface": {
      "page": "#FAF8F5",
      "card": "#FFFFFF",
      "raised": "#F3EFEA",
      "brand": "#42102B",
      "soft": "#EFE7EE",
      "gold": "#F8EDE3",
      "disabled": "#F1EDE9"
    },
    "text": {
      "primary": "#1E1E1E",
      "secondary": "#5C5560",
      "onBrand": "#FAF8F5",
      "onBrandSoft": "rgba(250,248,245,0.72)",
      "gold": "#9B5E2A",
      "disabled": "#B8B0AA",
      "link": "#9B5E2A"
    },
    "border": {
      "subtle": "#F0EAE3",
      "default": "#E6DFD8",
      "strong": "#D6CBC0",
      "gold": "#DAA67A"
    },
    "semantic": {
      "success": {
        "fg": "#2F5B44",
        "surface": "#E9F0EB",
        "border": "#CBDCD1"
      },
      "error": {
        "fg": "#8E3A38",
        "surface": "#F8EDEC",
        "border": "#E4CBC9"
      },
      "warning": {
        "fg": "#7A5A2E",
        "surface": "#F9F0E0",
        "border": "#E7D4B4"
      },
      "info": {
        "fg": "#3F4F70",
        "surface": "#ECEEF4",
        "border": "#C9CFDD"
      }
    }
  },
  "typography": {
    "family": {
      "display": "'Playfair Display', Georgia, serif",
      "sans": "'Montserrat', 'Helvetica Neue', Arial, sans-serif"
    },
    "weight": {
      "regular": 400,
      "medium": 500,
      "semibold": 600
    },
    "mobile": {
      "display": {
        "size": 40,
        "line": 44,
        "tracking": -0.5,
        "family": "display",
        "weight": 400
      },
      "h1": {
        "size": 32,
        "line": 38,
        "tracking": -0.4,
        "family": "display",
        "weight": 400
      },
      "h2": {
        "size": 26,
        "line": 32,
        "tracking": -0.2,
        "family": "display",
        "weight": 400
      },
      "h3": {
        "size": 20,
        "line": 26,
        "tracking": 0,
        "family": "sans",
        "weight": 600
      },
      "h4": {
        "size": 17,
        "line": 24,
        "tracking": 0.2,
        "family": "sans",
        "weight": 600
      },
      "body": {
        "size": 15,
        "line": 24,
        "tracking": 0,
        "family": "sans",
        "weight": 400
      },
      "small": {
        "size": 13,
        "line": 20,
        "tracking": 0.1,
        "family": "sans",
        "weight": 400
      },
      "caption": {
        "size": 11,
        "line": 16,
        "tracking": 0.6,
        "family": "sans",
        "weight": 500,
        "case": "uppercase"
      },
      "button": {
        "size": 15,
        "line": 20,
        "tracking": 0.4,
        "family": "sans",
        "weight": 600
      }
    },
    "desktop": {
      "display": {
        "size": 64,
        "line": 68,
        "tracking": -1.2
      },
      "h1": {
        "size": 48,
        "line": 54,
        "tracking": -0.8
      },
      "h2": {
        "size": 36,
        "line": 42,
        "tracking": -0.4
      },
      "h3": {
        "size": 24,
        "line": 30,
        "tracking": 0
      },
      "h4": {
        "size": 20,
        "line": 28,
        "tracking": 0.2
      },
      "body": {
        "size": 16,
        "line": 26,
        "tracking": 0
      },
      "small": {
        "size": 14,
        "line": 22,
        "tracking": 0.1
      },
      "caption": {
        "size": 12,
        "line": 16,
        "tracking": 0.8
      },
      "button": {
        "size": 16,
        "line": 20,
        "tracking": 0.4
      }
    }
  },
  "space": {
    "1": 4,
    "2": 8,
    "3": 12,
    "4": 16,
    "5": 20,
    "6": 24,
    "8": 32,
    "10": 40,
    "12": 48,
    "16": 64
  },
  "layout": {
    "gutterMobile": 20,
    "gutterDesktop": 32,
    "touchMin": 44,
    "maxTextWidth": "72ch"
  },
  "radius": {
    "xs": 4,
    "sm": 8,
    "md": 12,
    "lg": 16,
    "xl": 24,
    "full": 999
  },
  "shadow": {
    "e1": "0 2px 8px rgba(61,27,53,0.06)",
    "e2": "0 8px 24px rgba(61,27,53,0.10)",
    "e3": "0 -8px 40px rgba(61,27,53,0.16)",
    "focus": "0 0 0 3px rgba(168,138,167,0.45)"
  },
  "motion": {
    "fast": 120,
    "base": 200,
    "slow": 320,
    "easing": "cubic-bezier(0.2,0.8,0.2,1)"
  },
  "night": {
    "color": {
      "ameixa": "#3D122E",
      "ameixaProfunda": "#2A0F22",
      "vinho": "#6A2148",
      "bege": "#DAA67A",
      "begeHover": "#E9C3A2",
      "champagne": "#E5D8CD",
      "lilasSuave": "#CDBFC6",
      "lilasCapa": "#EFE6EE",
      "uvaEscuro": "#4C2A53",
      "lilasQueimado": "#A18198",
      "branco": "#FFFFFF"
    },
    "tint": {
      "divider": "rgba(229,216,205,0.20)",
      "monogram": "rgba(218,166,122,0.14)",
      "rowBadge": "rgba(218,166,122,0.16)",
      "tabActiveIos": "rgba(218,166,122,0.16)",
      "tabIndicatorAndroid": "rgba(218,166,122,0.20)",
      "perforation": "rgba(218,166,122,0.50)",
      "toggleOff": "rgba(255,255,255,0.22)",
      "skeletonRow": "rgba(255,255,255,0.05)",
      "skeletonBase": "rgba(255,255,255,0.06)",
      "skeletonShine": "rgba(255,255,255,0.18)",
      "scrim": "rgba(42,15,34,0.72)"
    },
    "semantic": {
      "error": {
        "fg": "#F4A9A0",
        "surface": "rgba(244,169,160,0.14)"
      },
      "success": {
        "fg": "#A8D8B9",
        "surface": "rgba(168,216,185,0.14)"
      },
      "warning": {
        "fg": "#EDCB8E",
        "surface": "rgba(237,203,142,0.14)"
      },
      "info": {
        "fg": "#BFC9EC",
        "surface": "rgba(191,201,236,0.14)"
      }
    },
    "background": {
      "top": "#3D122E",
      "bottom": "#2A0F22",
      "glows": [
        {
          "color": "rgba(128,44,86,0.50)",
          "x": 1.0,
          "y": 0.0,
          "width": 0.9,
          "height": 0.45,
          "fade": 0.7
        },
        {
          "color": "rgba(185,132,125,0.22)",
          "x": 0.0,
          "y": 0.4,
          "width": 0.8,
          "height": 0.4,
          "fade": 0.7
        },
        {
          "color": "rgba(128,44,86,0.28)",
          "x": 1.0,
          "y": 0.78,
          "width": 0.8,
          "height": 0.4,
          "fade": 0.7
        }
      ],
      "cross": {
        "size": 300,
        "top": -36,
        "right": -96,
        "opacity": 0.4,
        "stroke": 1
      }
    },
    "glass": {
      "panel": {
        "fill": "rgba(61,18,46,0.55)",
        "blur": 28,
        "solid": "#3A1630"
      },
      "light": {
        "fill": "rgba(255,255,255,0.08)",
        "blur": 24,
        "solid": "#4D253F"
      },
      "field": {
        "fill": "rgba(255,255,255,0.10)",
        "blur": 0,
        "solid": "#502A43"
      },
      "barIos": {
        "fill": "rgba(42,15,34,0.55)",
        "blur": 24,
        "solid": "#2A0F22"
      },
      "barAndroid": {
        "fill": "rgba(42,15,34,0.85)",
        "blur": 24,
        "solid": "#2A0F22"
      }
    },
    "memberCard": {
      "from": "#6A2148",
      "to": "#2A0F22",
      "waveOpacity": 0.55,
      "height": 168,
      "padding": 18
    },
    "coupon": {
      "width": 276,
      "coverHeight": 112,
      "notchRadius": 10,
      "sealHeight": 26,
      "sealRadius": 4
    },
    "socialButton": {
      "height": 50,
      "apple": {
        "background": "#000000",
        "foreground": "#FFFFFF",
        "size": 16,
        "weight": 500
      },
      "google": {
        "background": "#F2F2F2",
        "foreground": "#1F1F1F",
        "family": "Roboto",
        "size": 14,
        "line": 20,
        "weight": 500
      }
    },
    "typography": {
      "weight": {
        "extraLight": 200,
        "light": 300,
        "regular": 400,
        "medium": 500
      },
      "cover": {
        "family": "display",
        "weight": 400,
        "size": 46,
        "line": 50,
        "tracking": -0.01
      },
      "screenTitle": {
        "family": "display",
        "weight": 400,
        "size": 34,
        "line": 42,
        "tracking": -0.01
      },
      "backTitle": {
        "family": "display",
        "weight": 400,
        "size": 32,
        "line": 38,
        "tracking": -0.01
      },
      "sectionTitle": {
        "family": "display",
        "weight": 400,
        "size": 26,
        "line": 34,
        "tracking": 0
      },
      "panelTitle": {
        "family": "display",
        "weight": 400,
        "size": 20,
        "line": 26,
        "tracking": 0
      },
      "cardName": {
        "family": "display",
        "weight": 400,
        "size": 24,
        "line": 30,
        "tracking": 0,
        "italic": true
      },
      "monogram": {
        "family": "display",
        "weight": 400,
        "size": 16,
        "line": 20,
        "tracking": 0,
        "italic": true
      },
      "overline": {
        "family": "sans",
        "weight": 500,
        "size": 11,
        "line": 16,
        "tracking": 0.16,
        "case": "uppercase"
      },
      "slogan": {
        "family": "sans",
        "weight": 500,
        "size": 9,
        "line": 12,
        "tracking": 0.2,
        "case": "uppercase"
      },
      "number": {
        "family": "sans",
        "weight": 200,
        "size": 36,
        "line": 42,
        "tracking": 0
      },
      "partnerName": {
        "family": "sans",
        "weight": 400,
        "size": 18,
        "line": 26,
        "tracking": 0
      },
      "listName": {
        "family": "sans",
        "weight": 400,
        "size": 16,
        "line": 22,
        "tracking": 0
      },
      "blockTitle": {
        "family": "sans",
        "weight": 400,
        "size": 15,
        "line": 20,
        "tracking": 0
      },
      "bodyLarge": {
        "family": "sans",
        "weight": 300,
        "size": 16,
        "line": 24,
        "tracking": 0
      },
      "body": {
        "family": "sans",
        "weight": 300,
        "size": 14,
        "line": 20,
        "tracking": 0
      },
      "bodySmall": {
        "family": "sans",
        "weight": 300,
        "size": 13,
        "line": 18,
        "tracking": 0
      },
      "caption": {
        "family": "sans",
        "weight": 300,
        "size": 12,
        "line": 16,
        "tracking": 0
      },
      "button": {
        "family": "sans",
        "weight": 400,
        "size": 16,
        "line": 20,
        "tracking": 0.02
      },
      "buttonSmall": {
        "family": "sans",
        "weight": 400,
        "size": 14,
        "line": 20,
        "tracking": 0
      },
      "link": {
        "family": "sans",
        "weight": 400,
        "size": 13,
        "line": 18,
        "tracking": 0
      }
    },
    "platform": {
      "ios": {
        "gutter": 20,
        "top": 64,
        "touch": 44,
        "radius": {
          "button": 999,
          "field": 14,
          "card": 24,
          "row": 20,
          "tag": 999,
          "panel": 32,
          "seal": 4,
          "search": 14
        },
        "field": {
          "height": 52,
          "labelGap": 6,
          "gap": 14
        },
        "button": {
          "height": 54,
          "smallHeight": 44
        },
        "tabBar": {
          "height": 64,
          "inset": 20,
          "bottom": 24,
          "itemHeight": 52,
          "label": 11,
          "shadow": "0 12px 32px rgba(0,0,0,0.28)"
        }
      },
      "android": {
        "gutter": 24,
        "top": 56,
        "touch": 48,
        "radius": {
          "button": 16,
          "field": 12,
          "card": 20,
          "row": 16,
          "tag": 8,
          "panel": 32,
          "seal": 4,
          "search": 28
        },
        "field": {
          "height": 56,
          "labeledHeight": 60,
          "gap": 12
        },
        "button": {
          "height": 52,
          "smallHeight": 48
        },
        "tabBar": {
          "height": 80,
          "indicatorWidth": 64,
          "indicatorHeight": 32,
          "label": 12
        }
      }
    },
    "motion": {
      "press": {
        "scale": 0.97,
        "opacity": 0.85,
        "duration": 150,
        "easing": "ease"
      },
      "search": {
        "duration": 500,
        "easing": "cubic-bezier(0.2,0.8,0.2,1)"
      },
      "skeleton": {
        "duration": 1400
      }
    },
    "icon": {
      "stroke": 1.3,
      "box": 24
    }
  }
} as const;

export type ElaTokens = typeof tokens;
