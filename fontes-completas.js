const baseFontFamilies = [
  {
    "f": "Roboto",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext math symbols vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Open Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext hebrew latin latin-ext math symbols vietnamese",
    "v": "300 regular 500 600 700 800 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Google Sans",
    "c": "sans-serif",
    "s": "armenian bengali canadian-aboriginal cyrillic cyrillic-ext devanagari ethiopic georgian greek greek-ext gujarati gurmukhi hebrew khmer lao latin latin-ext malayalam oriya sinhala symbols tamil telugu thai vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Noto Sans JP",
    "c": "sans-serif",
    "s": "cyrillic japanese latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Inter",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Montserrat",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Poppins",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Lato",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 100italic 300 300italic regular italic 700 700italic 900 900italic"
  },
  {
    "f": "Material Icons",
    "c": "monospace",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Roboto Condensed",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Arimo",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext hebrew latin latin-ext vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Roboto Mono",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 100italic 200italic 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Oswald",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Noto Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext devanagari greek greek-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Raleway",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Nunito",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Nunito Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Playfair Display",
    "c": "serif",
    "s": "cyrillic latin latin-ext vietnamese",
    "v": "regular 500 600 700 800 900 italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Rubik",
    "c": "sans-serif",
    "s": "arabic cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Ubuntu",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext",
    "v": "300 300italic regular italic 500 500italic 700 700italic"
  },
  {
    "f": "Roboto Slab",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Merriweather",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "DM Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Noto Sans KR",
    "c": "sans-serif",
    "s": "cyrillic korean latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Work Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Material Symbols Outlined",
    "c": "monospace",
    "s": "latin",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "PT Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Kanit",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Mulish",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Lora",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext math symbols vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Manrope",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Archivo",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Quicksand",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Noto Sans TC",
    "c": "sans-serif",
    "s": "chinese-traditional cyrillic latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Outfit",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Fira Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Inconsolata",
    "c": "monospace",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Bebas Neue",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "IBM Plex Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 100italic 200italic 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Barlow",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Figtree",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Prompt",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Source Sans 3",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Material Symbols Rounded",
    "c": "monospace",
    "s": "latin",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Karla",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700 800 200italic 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "PT Serif",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Material Icons Outlined",
    "c": "monospace",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Serif",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext math vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Saira",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Heebo",
    "c": "sans-serif",
    "s": "hebrew latin latin-ext math symbols",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Titillium Web",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 200italic 300 300italic regular italic 600 600italic 700 700italic 900"
  },
  {
    "f": "Jost",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Dancing Script",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700"
  },
  {
    "f": "Archivo Black",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Hind Siliguri",
    "c": "sans-serif",
    "s": "bengali latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Share Tech",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Smooch Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Libre Baskerville",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Noto Color Emoji",
    "c": "sans-serif",
    "s": "emoji",
    "v": "regular"
  },
  {
    "f": "EB Garamond",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "regular 500 600 700 800 italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Tinos",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext hebrew latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Josefin Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 100italic 200italic 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Source Code Pro",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Noto Serif JP",
    "c": "serif",
    "s": "cyrillic japanese latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Libre Franklin",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Cairo",
    "c": "sans-serif",
    "s": "arabic latin latin-ext",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Plus Jakarta Sans",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 200italic 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Nanum Gothic",
    "c": "sans-serif",
    "s": "korean latin",
    "v": "regular 700 800"
  },
  {
    "f": "Anton",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Schibsted Grotesk",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 800 900 italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Public Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Dosis",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Barlow Condensed",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Noto Sans SC",
    "c": "sans-serif",
    "s": "chinese-simplified cyrillic latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Bitter",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Cabin",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Roboto Flex",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Material Icons Round",
    "c": "monospace",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Space Grotesk",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Pacifico",
    "c": "handwriting",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Mukta",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Changa One",
    "c": "display",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Assistant",
    "c": "sans-serif",
    "s": "hebrew latin latin-ext",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Ramabhadra",
    "c": "sans-serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Oxygen",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 700"
  },
  {
    "f": "Noto Sans Telugu",
    "c": "sans-serif",
    "s": "latin latin-ext telugu",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Hind",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Red Hat Display",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Anek Telugu",
    "c": "sans-serif",
    "s": "latin latin-ext telugu",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Lobster",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Alfa Slab One",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Exo 2",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Crimson Text",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular italic 600 600italic 700 700italic"
  },
  {
    "f": "Lexend",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Comfortaa",
    "c": "display",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "M PLUS Rounded 1c",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext hebrew japanese latin latin-ext vietnamese",
    "v": "100 300 regular 500 700 800 900"
  },
  {
    "f": "Sora",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Urbanist",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Cormorant Garamond",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Caveat",
    "c": "handwriting",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Tajawal",
    "c": "sans-serif",
    "s": "arabic latin",
    "v": "200 300 regular 500 700 800 900"
  },
  {
    "f": "PT Sans Narrow",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Inter Tight",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Arvo",
    "c": "serif",
    "s": "latin",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Slabo 27px",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Overpass",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Fjalla One",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Rajdhani",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "DM Serif Display",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Abel",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Almarai",
    "c": "sans-serif",
    "s": "arabic latin",
    "v": "300 regular 700 800"
  },
  {
    "f": "Noto Sans Arabic",
    "c": "sans-serif",
    "s": "arabic latin latin-ext math symbols",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Material Icons Sharp",
    "c": "monospace",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Fira Sans Condensed",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Gravitas One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Symbols",
    "c": "sans-serif",
    "s": "latin latin-ext symbols",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Teko",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Merriweather Sans",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Source Serif 4",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Lexend Deca",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Satisfy",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Barlow Semi Condensed",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Asap",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Indie Flower",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Shadows Into Light",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Material Icons Two Tone",
    "c": "monospace",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Domine",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Lilita One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Thai",
    "c": "sans-serif",
    "s": "latin latin-ext thai",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Maven Pro",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "IBM Plex Mono",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "M PLUS 1p",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext hebrew japanese latin latin-ext vietnamese",
    "v": "100 300 regular 500 700 800 900"
  },
  {
    "f": "Orbitron",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "IBM Plex Sans Arabic",
    "c": "sans-serif",
    "s": "arabic cyrillic-ext latin latin-ext",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Varela Round",
    "c": "sans-serif",
    "s": "hebrew latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Chakra Petch",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Questrial",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Abril Fatface",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Play",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Cinzel",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "Zilla Slab",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Be Vietnam Pro",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "IBM Plex Serif",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Bodoni Moda",
    "c": "serif",
    "s": "latin latin-ext math symbols",
    "v": "regular 500 600 700 800 900 italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Great Vibes",
    "c": "handwriting",
    "s": "cyrillic cyrillic-ext greek-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Nanum Myeongjo",
    "c": "serif",
    "s": "korean latin",
    "v": "regular 700 800"
  },
  {
    "f": "Instrument Serif",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Exo",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Kalam",
    "c": "handwriting",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 700"
  },
  {
    "f": "Archivo Narrow",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Bricolage Grotesque",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Cormorant",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Marcellus",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Serif KR",
    "c": "serif",
    "s": "cyrillic korean latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Zen Kaku Gothic New",
    "c": "sans-serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "300 regular 500 700 900"
  },
  {
    "f": "Albert Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "ABeeZee",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Vollkorn",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "regular 500 600 700 800 900 italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Google Sans Flex",
    "c": "sans-serif",
    "s": "canadian-aboriginal cherokee latin latin-ext math nushu symbols syriac tifinagh vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Fredoka",
    "c": "sans-serif",
    "s": "hebrew latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Bree Serif",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Spectral",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic"
  },
  {
    "f": "Permanent Marker",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Signika",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Yanone Kaffeesatz",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext math symbols vietnamese",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Unbounded",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Saira Condensed",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Catamaran",
    "c": "sans-serif",
    "s": "latin latin-ext tamil",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Google Sans Code",
    "c": "monospace",
    "s": "adlam canadian-aboriginal cherokee latin latin-ext math old-permic symbols symbols2 syriac vietnamese",
    "v": "300 regular 500 600 700 800 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Rowdies",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 700"
  },
  {
    "f": "JetBrains Mono",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Sarabun",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic"
  },
  {
    "f": "Noto Serif SC",
    "c": "serif",
    "s": "chinese-simplified cyrillic latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Instrument Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Frank Ruhl Libre",
    "c": "serif",
    "s": "hebrew latin latin-ext",
    "v": "300 regular 500 600 700 800 900"
  },
  {
    "f": "Geologica",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Kufi Arabic",
    "c": "sans-serif",
    "s": "arabic latin latin-ext math symbols",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Alegreya Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 100italic 300 300italic regular italic 500 500italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Sofia Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Titan One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Luckiest Guy",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "League Spartan",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Advent Pro",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Acme",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Display",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Alegreya",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "regular 500 600 700 800 900 italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Red Hat Text",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Noto Serif TC",
    "c": "serif",
    "s": "chinese-traditional cyrillic latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "DM Mono",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "300 300italic regular italic 500 500italic"
  },
  {
    "f": "Signika Negative",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Sanchez",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Roboto Serif",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Encode Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Hind Madurai",
    "c": "sans-serif",
    "s": "latin latin-ext tamil",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Montserrat Alternates",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Onest",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Geist",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "STIX Two Text",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Unna",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Space Mono",
    "c": "monospace",
    "s": "latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Newsreader",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 200italic 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Crimson Pro",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Cardo",
    "c": "serif",
    "s": "gothic greek greek-ext hebrew latin latin-ext old-italic runic",
    "v": "regular italic 700"
  },
  {
    "f": "Hanken Grotesk",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Oleo Script",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Amiri",
    "c": "serif",
    "s": "arabic latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Amatic SC",
    "c": "handwriting",
    "s": "cyrillic hebrew latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Lobster Two",
    "c": "display",
    "s": "latin",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Zen Maru Gothic",
    "c": "sans-serif",
    "s": "cyrillic greek japanese latin latin-ext",
    "v": "300 regular 500 700 900"
  },
  {
    "f": "Prata",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin vietnamese",
    "v": "regular"
  },
  {
    "f": "Russo One",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Courgette",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Creepster",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Libre Caslon Text",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic 700"
  },
  {
    "f": "Antic Slab",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Rubik Mono One",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Righteous",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gothic A1",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext korean latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Atkinson Hyperlegible",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Chivo",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "DM Serif Text",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Comic Neue",
    "c": "handwriting",
    "s": "latin",
    "v": "300 300italic regular italic 700 700italic"
  },
  {
    "f": "Rethink Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 800 italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "News Cycle",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Kumbh Sans",
    "c": "sans-serif",
    "s": "latin latin-ext math symbols",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Paytone One",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Literata",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Martel",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "200 300 regular 600 700 800 900"
  },
  {
    "f": "Noticia Text",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Changa",
    "c": "sans-serif",
    "s": "arabic latin latin-ext",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Patua One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Fraunces",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Yellowtail",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Alumni Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Crete Round",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Courier Prime",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Aleo",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Nanum Gothic Coding",
    "c": "handwriting",
    "s": "korean latin",
    "v": "regular 700"
  },
  {
    "f": "Passion One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 700 900"
  },
  {
    "f": "Alata",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Delius",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Sawarabi Mincho",
    "c": "serif",
    "s": "braille japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Philosopher",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Tenor Sans",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Quattrocento",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Shippori Mincho",
    "c": "serif",
    "s": "japanese latin latin-ext",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "League Gothic",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Old Standard TT",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular italic 700"
  },
  {
    "f": "Readex Pro",
    "c": "sans-serif",
    "s": "arabic latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Hammersmith One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kaushan Script",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Yantramanav",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "100 300 regular 500 700 900"
  },
  {
    "f": "Baskervville",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Cantarell",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Allura",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Gloria Hallelujah",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Patrick Hand",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "PT Sans Caption",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Encode Sans Condensed",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Andada Pro",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700 800 italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Material Symbols Sharp",
    "c": "monospace",
    "s": "latin",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Press Start 2P",
    "c": "display",
    "s": "cyrillic cyrillic-ext greek latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Oxanium",
    "c": "display",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Francois One",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Syne",
    "c": "sans-serif",
    "s": "greek latin latin-ext",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Asap Condensed",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Ubuntu Condensed",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Viga",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Actor",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Josefin Slab",
    "c": "serif",
    "s": "latin",
    "v": "100 200 300 regular 500 600 700 100italic 200italic 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Bungee",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Libre Barcode 39",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Sacramento",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sawarabi Gothic",
    "c": "sans-serif",
    "s": "cyrillic japanese latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Fira Code",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext symbols2",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Baloo 2",
    "c": "display",
    "s": "devanagari latin latin-ext vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Berkshire Swash",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Didact Gothic",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sen",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "BIZ UDPGothic",
    "c": "sans-serif",
    "s": "cyrillic greek-ext japanese latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Taviraj",
    "c": "serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Bangers",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "IBM Plex Sans Condensed",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Commissioner",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Gruppo",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Fugaz One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Rammetto One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Mono",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Pridi",
    "c": "serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Rokkitt",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Vazirmatn",
    "c": "sans-serif",
    "s": "arabic latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Special Elite",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Libre Bodoni",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Noto Naskh Arabic",
    "c": "serif",
    "s": "arabic latin latin-ext math symbols",
    "v": "regular 500 600 700"
  },
  {
    "f": "Zeyada",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Quattrocento Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Playfair",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Mitr",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Epilogue",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Alexandria",
    "c": "sans-serif",
    "s": "arabic latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Eczar",
    "c": "serif",
    "s": "devanagari greek greek-ext latin latin-ext",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Amaranth",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Zen Old Mincho",
    "c": "serif",
    "s": "cyrillic greek japanese latin latin-ext",
    "v": "regular 500 600 700 900"
  },
  {
    "f": "Concert One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Parisienne",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Tamil",
    "c": "sans-serif",
    "s": "latin latin-ext tamil",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Ropa Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Neuton",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "200 300 regular italic 700 800"
  },
  {
    "f": "Tangerine",
    "c": "handwriting",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "PT Mono",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Khand",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Architects Daughter",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "El Messiri",
    "c": "sans-serif",
    "s": "arabic cyrillic latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Cookie",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Lusitana",
    "c": "serif",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "Forum",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Handlee",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Bai Jamjuree",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Antonio",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Poiret One",
    "c": "display",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rock Salt",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playfair Display SC",
    "c": "serif",
    "s": "cyrillic latin latin-ext vietnamese",
    "v": "regular italic 700 700italic 900 900italic"
  },
  {
    "f": "Kosugi Maru",
    "c": "sans-serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Golos Text",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Bengali",
    "c": "sans-serif",
    "s": "bengali latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Sorts Mill Goudy",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Homemade Apple",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Chango",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Italianno",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Gilda Display",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Jura",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext kayah-li latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Black Han Sans",
    "c": "sans-serif",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Krub",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Pathway Gothic One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Volkhov",
    "c": "serif",
    "s": "latin",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Staatliches",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lexend Giga",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Eater",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Calistoga",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Sans Devanagari",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Lustria",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "VT323",
    "c": "monospace",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Monoton",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Anuphan",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Gelasio",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Audiowide",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Unica One",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Yeseva One",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Reenie Beanie",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Padauk",
    "c": "sans-serif",
    "s": "latin latin-ext myanmar",
    "v": "regular 700"
  },
  {
    "f": "Saira Extra Condensed",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans HK",
    "c": "sans-serif",
    "s": "chinese-hongkong cyrillic latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Dela Gothic One",
    "c": "display",
    "s": "cyrillic greek japanese latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Arsenal",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Quantico",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Radio Canada",
    "c": "sans-serif",
    "s": "canadian-aboriginal latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Alex Brush",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Geist Mono",
    "c": "monospace",
    "s": "cyrillic latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "M PLUS 1",
    "c": "sans-serif",
    "s": "japanese latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Serif Bengali",
    "c": "serif",
    "s": "bengali latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Faustina",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Amita",
    "c": "handwriting",
    "s": "devanagari latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Parkinsans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800"
  },
  {
    "f": "Sofia Sans Condensed",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Merienda",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 900"
  },
  {
    "f": "Cuprum",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Abhaya Libre",
    "c": "serif",
    "s": "latin latin-ext sinhala",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Ultra",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Alice",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playball",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Caveat Brush",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Istok Web",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Petrona",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Macondo",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Hebrew",
    "c": "sans-serif",
    "s": "cyrillic-ext greek-ext hebrew latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Material Symbols",
    "c": "monospace",
    "s": "latin",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Goldman",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Vidaloka",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Nanum Pen Script",
    "c": "handwriting",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Anonymous Pro",
    "c": "monospace",
    "s": "cyrillic greek latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Pinyon Script",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Ubuntu Mono",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Pragati Narrow",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Mukta Malar",
    "c": "sans-serif",
    "s": "latin latin-ext tamil",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Nothing You Could Do",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Saira Semi Condensed",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Itim",
    "c": "handwriting",
    "s": "latin latin-ext thai vietnamese",
    "v": "regular"
  },
  {
    "f": "Hind Guntur",
    "c": "sans-serif",
    "s": "latin latin-ext telugu",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Hind Vadodara",
    "c": "sans-serif",
    "s": "gujarati latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Pangolin",
    "c": "handwriting",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Funnel Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Mr Dafoe",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Share Tech Mono",
    "c": "monospace",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Mada",
    "c": "sans-serif",
    "s": "arabic latin latin-ext",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Pontano Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Caprasimo",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Andika",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Sriracha",
    "c": "handwriting",
    "s": "latin latin-ext thai vietnamese",
    "v": "regular"
  },
  {
    "f": "Tomorrow",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Monda",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700"
  },
  {
    "f": "Gabarito",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "Cinzel Decorative",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 700 900"
  },
  {
    "f": "Black Ops One",
    "c": "display",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Varela",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bad Script",
    "c": "handwriting",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Young Serif",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Carter One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Sofia",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Fira Sans Extra Condensed",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Cousine",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext greek greek-ext hebrew latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Cormorant Infant",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Six Caps",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "IBM Plex Sans JP",
    "c": "sans-serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Shrikhand",
    "c": "display",
    "s": "gujarati latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Syncopate",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Blinker",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 600 700 800 900"
  },
  {
    "f": "Racing Sans One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gochi Hand",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Gudea",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic 700"
  },
  {
    "f": "GFS Didot",
    "c": "serif",
    "s": "greek greek-ext latin vietnamese",
    "v": "regular"
  },
  {
    "f": "Julius Sans One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Atkinson Hyperlegible Next",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700 800 200italic 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Belanosima",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 600 700"
  },
  {
    "f": "Damion",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Belleza",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Cabin Condensed",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700"
  },
  {
    "f": "Fira Mono",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext symbols2",
    "v": "regular 500 700"
  },
  {
    "f": "Caladea",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Michroma",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lalezar",
    "c": "sans-serif",
    "s": "arabic latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Just Another Hand",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Marck Script",
    "c": "handwriting",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ruda",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext vietnamese",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "Noto Serif Display",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Palanquin Dark",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "MuseoModerno",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Yrsa",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Cedarville Cursive",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Palanquin",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Economica",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Biryani",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "200 300 regular 600 700 800 900"
  },
  {
    "f": "Leckerli One",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Tilt Warp",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Mona Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Reddit Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Niramit",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Arapey",
    "c": "serif",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Ms Madi",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "IBM Plex Sans Thai",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext thai",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Jua",
    "c": "sans-serif",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Balsamiq Sans",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Averia Serif Libre",
    "c": "display",
    "s": "latin",
    "v": "300 300italic regular italic 700 700italic"
  },
  {
    "f": "Shippori Mincho B1",
    "c": "serif",
    "s": "japanese latin latin-ext",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Reem Kufi",
    "c": "sans-serif",
    "s": "arabic latin latin-ext vietnamese",
    "v": "regular 500 600 700"
  },
  {
    "f": "Georama",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Secular One",
    "c": "sans-serif",
    "s": "hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sansita",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Besley",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 800 900 italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Adamina",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Bungee Spice",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Lateef",
    "c": "serif",
    "s": "arabic latin latin-ext",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Chewy",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Khula",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 600 700 800"
  },
  {
    "f": "Pirata One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Squada One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "BenchNine",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 700"
  },
  {
    "f": "Nixie One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Afacad",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext math symbols vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Noto Sans Malayalam",
    "c": "sans-serif",
    "s": "latin latin-ext malayalam",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Sarala",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Sofia Sans Extra Condensed",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Bevan",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular italic"
  },
  {
    "f": "Boogaloo",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Kaisei Decol",
    "c": "serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular 500 700"
  },
  {
    "f": "Wix Madefor Text",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular italic 500 500italic 600 600italic 700 700italic 800 800italic"
  },
  {
    "f": "Mrs Saint Delafield",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Covered By Your Grace",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Do Hyeon",
    "c": "sans-serif",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Londrina Solid",
    "c": "display",
    "s": "latin",
    "v": "100 300 regular 900"
  },
  {
    "f": "Alef",
    "c": "sans-serif",
    "s": "hebrew latin",
    "v": "regular 700"
  },
  {
    "f": "Chonburi",
    "c": "display",
    "s": "latin latin-ext thai vietnamese",
    "v": "regular"
  },
  {
    "f": "Potta One",
    "c": "display",
    "s": "japanese latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Basic",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Italiana",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Nastaliq Urdu",
    "c": "serif",
    "s": "arabic latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Rufina",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Lemonada",
    "c": "display",
    "s": "arabic latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Hachi Maru Pop",
    "c": "handwriting",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Charm",
    "c": "handwriting",
    "s": "latin latin-ext thai vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Alegreya Sans SC",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 100italic 300 300italic regular italic 500 500italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Cutive Mono",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rakkas",
    "c": "display",
    "s": "arabic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "La Belle Aurore",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Zen Kaku Gothic Antique",
    "c": "sans-serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "300 regular 500 700 900"
  },
  {
    "f": "K2D",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic"
  },
  {
    "f": "Electrolize",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Cabin Sketch",
    "c": "display",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "Wix Madefor Display",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Shadows Into Light Two",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kreon",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Spline Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Tektur",
    "c": "display",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "Gloock",
    "c": "serif",
    "s": "cyrillic-ext latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Martel Sans",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "200 300 regular 600 700 800 900"
  },
  {
    "f": "Coda",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 800"
  },
  {
    "f": "Yatra One",
    "c": "display",
    "s": "devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Livvic",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 900 900italic"
  },
  {
    "f": "Grandstander",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Overpass Mono",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Marcellus SC",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Aclonica",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bowlby One SC",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Share",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Mali",
    "c": "handwriting",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Days One",
    "c": "sans-serif",
    "s": "cyrillic latin",
    "v": "regular"
  },
  {
    "f": "Bona Nova SC",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek hebrew latin latin-ext vietnamese",
    "v": "regular italic 700"
  },
  {
    "f": "Akshar",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Red Rose",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Ovo",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Aboreto",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Stardos Stencil",
    "c": "display",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "Allerta Stencil",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Corben",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Fredericka the Great",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Neucha",
    "c": "handwriting",
    "s": "cyrillic latin",
    "v": "regular"
  },
  {
    "f": "Judson",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular italic 700"
  },
  {
    "f": "Armata",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Cormorant Upright",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Laila",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Darker Grotesque",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 900"
  },
  {
    "f": "Kameron",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Kiwi Maru",
    "c": "serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "300 regular 500"
  },
  {
    "f": "Pattaya",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext thai vietnamese",
    "v": "regular"
  },
  {
    "f": "Spinnaker",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Fustat",
    "c": "sans-serif",
    "s": "arabic latin latin-ext",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Rozha One",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Mandali",
    "c": "sans-serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Vina Sans",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Inria Serif",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "300 300italic regular italic 700 700italic"
  },
  {
    "f": "Yuji Mai",
    "c": "serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rye",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Averia Libre",
    "c": "display",
    "s": "latin",
    "v": "300 300italic regular italic 700 700italic"
  },
  {
    "f": "M PLUS 2",
    "c": "sans-serif",
    "s": "japanese latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Limelight",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Nanum Brush Script",
    "c": "handwriting",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Rochester",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Whisper",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Nova Square",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sintony",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Protest Revolution",
    "c": "display",
    "s": "latin latin-ext math symbols vietnamese",
    "v": "regular"
  },
  {
    "f": "Candal",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Athiti",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Radley",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Sevillana",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Fahkwang",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Herr Von Muellerhoff",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Baloo Da 2",
    "c": "display",
    "s": "bengali latin latin-ext vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "REM",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Nobile",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext",
    "v": "regular italic 500 500italic 700 700italic"
  },
  {
    "f": "Castoro",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Anek Bangla",
    "c": "sans-serif",
    "s": "bengali latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Gowun Batang",
    "c": "serif",
    "s": "korean latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Glegoo",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Podkova",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Alatsi",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Krona One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Murecho",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek japanese latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Karma",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Caudex",
    "c": "serif",
    "s": "greek greek-ext latin latin-ext runic vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Aldrich",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "UnifrakturMaguntia",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "PT Serif Caption",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Glory",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Atkinson Hyperlegible Mono",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700 800 200italic 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "BIZ UDGothic",
    "c": "sans-serif",
    "s": "cyrillic greek-ext japanese latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Brygada 1918",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Proza Libre",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic 500 500italic 600 600italic 700 700italic 800 800italic"
  },
  {
    "f": "Montagu Slab",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Goudy Bookletter 1911",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Kosugi",
    "c": "sans-serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Metrophobic",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Allison",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Schoolbell",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Original Surfer",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Graduate",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Oooh Baby",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Koulen",
    "c": "display",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Coming Soon",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Lexend Exa",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Faster One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Host Grotesk",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Mate",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Gantari",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Hepta Slab",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Cantata One",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lexend Peta",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Klee One",
    "c": "handwriting",
    "s": "cyrillic greek-ext japanese latin latin-ext",
    "v": "regular 600"
  },
  {
    "f": "Bellefair",
    "c": "serif",
    "s": "hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Overlock",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic 900 900italic"
  },
  {
    "f": "Sofia Sans Semi Condensed",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Antic",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "SUSE",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Anek Latin",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Norican",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Annie Use Your Telescope",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rancho",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Mina",
    "c": "sans-serif",
    "s": "bengali latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Cairo Play",
    "c": "sans-serif",
    "s": "arabic latin latin-ext",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Enriqueta",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Encode Sans Expanded",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Honk",
    "c": "display",
    "s": "latin latin-ext math symbols vietnamese",
    "v": "regular"
  },
  {
    "f": "Dongle",
    "c": "sans-serif",
    "s": "korean latin latin-ext vietnamese",
    "v": "300 regular 700"
  },
  {
    "f": "Jockey One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Amiko",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 600 700"
  },
  {
    "f": "Allerta",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Mountains of Christmas",
    "c": "display",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "Oranienbaum",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Fondamento",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Arbutus Slab",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Libre Caslon Display",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kristi",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Monsieur La Doulaise",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Familjen Grotesk",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Geo",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Agbalumo",
    "c": "display",
    "s": "cyrillic-ext ethiopic latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Love Ya Like A Sister",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Grand Hotel",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Wallpoet",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Croissant One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Silkscreen",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Trirong",
    "c": "serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Libre Barcode 128",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Bentham",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Alegreya SC",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "regular italic 500 500italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Quintessential",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Anton SC",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Suez One",
    "c": "serif",
    "s": "hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Dawning of a New Day",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Tiro Bangla",
    "c": "serif",
    "s": "bengali latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "DotGothic16",
    "c": "sans-serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Over the Rainbow",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Edu SA Beginner",
    "c": "handwriting",
    "s": "latin",
    "v": "regular 500 600 700"
  },
  {
    "f": "Ubuntu Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Arizonia",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Style Script",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Knewave",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Irish Grover",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Contrail One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "BioRhyme",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Chivo Mono",
    "c": "monospace",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Azeret Mono",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Yesteryear",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Oxygen Mono",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Halant",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Petit Formal Script",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Mochiy Pop One",
    "c": "sans-serif",
    "s": "japanese latin",
    "v": "regular"
  },
  {
    "f": "Noto Serif Khojki",
    "c": "serif",
    "s": "khojki latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "DynaPuff",
    "c": "display",
    "s": "cyrillic-ext latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Libre Barcode 39 Text",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Major Mono Display",
    "c": "monospace",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Antic Didone",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Calligraffitti",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Telex",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Mansalva",
    "c": "handwriting",
    "s": "greek latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Marmelad",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Hina Mincho",
    "c": "serif",
    "s": "cyrillic japanese latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Trocchi",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ma Shan Zheng",
    "c": "handwriting",
    "s": "chinese-simplified latin",
    "v": "regular"
  },
  {
    "f": "Baloo Bhaijaan 2",
    "c": "display",
    "s": "arabic latin latin-ext vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Fjord One",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Manjari",
    "c": "sans-serif",
    "s": "latin latin-ext malayalam",
    "v": "100 regular 700"
  },
  {
    "f": "RocknRoll One",
    "c": "sans-serif",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rampart One",
    "c": "display",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Average Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Cormorant SC",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "IM Fell English",
    "c": "serif",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Yusei Magic",
    "c": "sans-serif",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bellota Text",
    "c": "display",
    "s": "cyrillic latin latin-ext vietnamese",
    "v": "300 300italic regular italic 700 700italic"
  },
  {
    "f": "Niconne",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kode Mono",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Patrick Hand SC",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Markazi Text",
    "c": "serif",
    "s": "arabic latin latin-ext vietnamese",
    "v": "regular 500 600 700"
  },
  {
    "f": "Lexend Zetta",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Cormorant Unicase",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Solway",
    "c": "serif",
    "s": "latin",
    "v": "300 regular 500 700 800"
  },
  {
    "f": "Freehand",
    "c": "display",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Bungee Inline",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Sigmar One",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Bayon",
    "c": "sans-serif",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "ADLaM Display",
    "c": "display",
    "s": "adlam latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Waiting for the Sunrise",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Maitree",
    "c": "serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Encode Sans Semi Condensed",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Pixelify Sans",
    "c": "display",
    "s": "cyrillic latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Turret Road",
    "c": "display",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 700 800"
  },
  {
    "f": "Hahmlet",
    "c": "serif",
    "s": "korean latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Grenze Gotisch",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Modak",
    "c": "display",
    "s": "devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lekton",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "regular italic 700"
  },
  {
    "f": "Licorice",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Baloo Thambi 2",
    "c": "display",
    "s": "latin latin-ext tamil vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Rosario",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Noto Emoji",
    "c": "sans-serif",
    "s": "emoji",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Notable",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Saira Stencil One",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Vast Shadow",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Encode Sans Semi Expanded",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Charis SIL",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "ZCOOL XiaoWei",
    "c": "sans-serif",
    "s": "chinese-simplified latin",
    "v": "regular"
  },
  {
    "f": "Average",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Megrim",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "BIZ UDPMincho",
    "c": "serif",
    "s": "cyrillic greek-ext japanese latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Sniglet",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 800"
  },
  {
    "f": "Funnel Display",
    "c": "display",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800"
  },
  {
    "f": "Gabriela",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bowlby One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Fasthand",
    "c": "display",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Skranji",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Barriecito",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Carrois Gothic",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Kantumruy Pro",
    "c": "sans-serif",
    "s": "khmer latin latin-ext",
    "v": "100 200 300 regular 500 600 700 100italic 200italic 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Bubblegum Sans",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Meddon",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "IM Fell English SC",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Cherry Bomb One",
    "c": "display",
    "s": "japanese latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Bigshot One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Fauna One",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "IBM Plex Sans KR",
    "c": "sans-serif",
    "s": "korean latin latin-ext",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Seaweed Script",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ibarra Real Nova",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Tilt Neon",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Miriam Libre",
    "c": "sans-serif",
    "s": "hebrew latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Fragment Mono",
    "c": "monospace",
    "s": "cyrillic-ext latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Lacquer",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Nova Mono",
    "c": "monospace",
    "s": "greek latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Birthstone",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Carlito",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Scada",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "IBM Plex Sans Hebrew",
    "c": "sans-serif",
    "s": "cyrillic-ext hebrew latin latin-ext",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Gurajada",
    "c": "sans-serif",
    "s": "latin latin-ext telugu",
    "v": "regular"
  },
  {
    "f": "Syne Mono",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Amarante",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rasa",
    "c": "serif",
    "s": "gujarati latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Inria Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 300italic regular italic 700 700italic"
  },
  {
    "f": "Sarina",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Copse",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Baloo Chettan 2",
    "c": "display",
    "s": "latin latin-ext malayalam vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Noto Sans Sinhala",
    "c": "sans-serif",
    "s": "latin latin-ext sinhala",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Kadwa",
    "c": "serif",
    "s": "devanagari latin",
    "v": "regular 700"
  },
  {
    "f": "Pathway Extreme",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Metamorphous",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Mouse Memoirs",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Zen Dots",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Agdasima",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Radio Canada Big",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Spectral SC",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic"
  },
  {
    "f": "Quando",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Hurricane",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Magra",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Afacad Flux",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Fanwood Text",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Recursive",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 900"
  },
  {
    "f": "Kelly Slab",
    "c": "display",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Meie Script",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Marvel",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "David Libre",
    "c": "serif",
    "s": "hebrew latin latin-ext math symbols vietnamese",
    "v": "regular 500 700"
  },
  {
    "f": "Zen Antique",
    "c": "serif",
    "s": "cyrillic greek japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "IM Fell DW Pica",
    "c": "serif",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Sunflower",
    "c": "sans-serif",
    "s": "korean",
    "v": "300 500 700"
  },
  {
    "f": "Hanuman",
    "c": "serif",
    "s": "khmer latin",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Rambla",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Corinthia",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "KoHo",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "WindSong",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500"
  },
  {
    "f": "Sansita Swashed",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 900"
  },
  {
    "f": "Alike",
    "c": "serif",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Red Hat Mono",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Tienne",
    "c": "serif",
    "s": "latin",
    "v": "regular 700 900"
  },
  {
    "f": "Big Shoulders",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Fuzzy Bubbles",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Noto Serif Hebrew",
    "c": "serif",
    "s": "hebrew latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "B612 Mono",
    "c": "monospace",
    "s": "latin",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Farro",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 700"
  },
  {
    "f": "Della Respira",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Jomhuria",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ruslan Display",
    "c": "display",
    "s": "cyrillic latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Atma",
    "c": "display",
    "s": "bengali latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Piazzolla",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Prosto One",
    "c": "display",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "McLaren",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Jaldi",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Bokor",
    "c": "display",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Aguafina Script",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sue Ellen Francisco",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Kufam",
    "c": "sans-serif",
    "s": "arabic latin latin-ext vietnamese",
    "v": "regular 500 600 700 800 900 italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Mallanna",
    "c": "sans-serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Cambay",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Voltaire",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Baloo Paaji 2",
    "c": "display",
    "s": "gurmukhi latin latin-ext vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Coustard",
    "c": "serif",
    "s": "latin",
    "v": "regular 900"
  },
  {
    "f": "Noto Serif Devanagari",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Vibur",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Battambang",
    "c": "display",
    "s": "khmer latin",
    "v": "100 300 regular 700 900"
  },
  {
    "f": "Chelsea Market",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Medula One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Kablammo",
    "c": "display",
    "s": "cyrillic cyrillic-ext emoji latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Inder",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Vujahday Script",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Kalnia",
    "c": "serif",
    "s": "latin latin-ext math",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Give You Glory",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Euphoria Script",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gotu",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Sofadi One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Kaisei Opti",
    "c": "serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular 500 700"
  },
  {
    "f": "Slackey",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Capriola",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Thasadith",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Asul",
    "c": "serif",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "Anybody",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Happy Monkey",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rouge Script",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Codystar",
    "c": "display",
    "s": "latin latin-ext",
    "v": "300 regular"
  },
  {
    "f": "MedievalSharp",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Baloo Tamma 2",
    "c": "display",
    "s": "kannada latin latin-ext vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Qwitcher Grypen",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Coiny",
    "c": "display",
    "s": "latin latin-ext tamil vietnamese",
    "v": "regular"
  },
  {
    "f": "AR One Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700"
  },
  {
    "f": "Molengo",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Pompiere",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Vesper Libre",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 500 700 900"
  },
  {
    "f": "Noto Sans Myanmar",
    "c": "sans-serif",
    "s": "myanmar",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Orelega One",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Georgian",
    "c": "sans-serif",
    "s": "cyrillic-ext georgian greek-ext latin latin-ext math symbols",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Expletus Sans",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Bakbak One",
    "c": "display",
    "s": "devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bungee Shade",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Yuji Boku",
    "c": "serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kodchasan",
    "c": "sans-serif",
    "s": "latin latin-ext thai vietnamese",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Wendy One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gentium Plus",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Noto Sans Lao Looped",
    "c": "sans-serif",
    "s": "lao latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Wire One",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Poetsen One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kurale",
    "c": "serif",
    "s": "cyrillic cyrillic-ext devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Qwigley",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Allan",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Puritan",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Mr De Haviland",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Iceberg",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Julee",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Poly",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Aref Ruqaa",
    "c": "serif",
    "s": "arabic latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Slabo 13px",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Iceland",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Crafty Girls",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Anaheim",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Federo",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Monomaniac One",
    "c": "sans-serif",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Tenali Ramakrishna",
    "c": "sans-serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "B612",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Esteban",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Supermercado One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kaisei Tokumin",
    "c": "serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular 500 700 800"
  },
  {
    "f": "Noto Sans Kannada",
    "c": "sans-serif",
    "s": "kannada latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "League Script",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Rubik Bubbles",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Shantell Sans",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Oregano",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "ZCOOL KuaiLe",
    "c": "sans-serif",
    "s": "chinese-simplified latin",
    "v": "regular"
  },
  {
    "f": "Goblin One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Ephesis",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Gaegu",
    "c": "handwriting",
    "s": "korean latin",
    "v": "300 regular 700"
  },
  {
    "f": "Truculenta",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Inknut Antiqua",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 500 600 700 800 900"
  },
  {
    "f": "Walter Turncoat",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Balthazar",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Unkempt",
    "c": "display",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "Short Stack",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Fresca",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Tiro Devanagari Hindi",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Mukta Vaani",
    "c": "sans-serif",
    "s": "gujarati latin latin-ext",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Rubik Glitch",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Hi Melody",
    "c": "handwriting",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Brawler",
    "c": "serif",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "Hedvig Letters Serif",
    "c": "serif",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Aladin",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Montez",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Anek Devanagari",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Odibee Sans",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Salsa",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Kranky",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Viaoda Libre",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Meow Script",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Jaro",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Voces",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sarpanch",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "Amethysta",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Special Gothic",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Ribeye",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "The Girl Next Door",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Henny Penny",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Mukta Mahee",
    "c": "sans-serif",
    "s": "gurmukhi latin latin-ext",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Cutive",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Zen Antique Soft",
    "c": "serif",
    "s": "cyrillic greek japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sunshiney",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Zen Kurenaido",
    "c": "sans-serif",
    "s": "cyrillic greek japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Artifika",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Maiden Orange",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rubik Dirt",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Elsie",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 900"
  },
  {
    "f": "Train One",
    "c": "display",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Just Me Again Down Here",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "ZCOOL QingKe HuangYou",
    "c": "sans-serif",
    "s": "chinese-simplified latin",
    "v": "regular"
  },
  {
    "f": "Doppio One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bilbo Swash Caps",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Redressed",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Fontdiner Swanky",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Arima",
    "c": "display",
    "s": "greek greek-ext latin latin-ext malayalam tamil vietnamese",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Loved by the King",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Waterfall",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "New Rocker",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Mako",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Numans",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Cambo",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Cal Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Sans Khmer",
    "c": "sans-serif",
    "s": "khmer latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Imprima",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Uncial Antiqua",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gowun Dodum",
    "c": "sans-serif",
    "s": "korean latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Square Peg",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Buenard",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Almendra",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Holtwood One SC",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gamja Flower",
    "c": "handwriting",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Cherry Cream Soda",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Freeman",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Zalando Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Xanh Mono",
    "c": "monospace",
    "s": "latin latin-ext vietnamese",
    "v": "regular italic"
  },
  {
    "f": "Oleo Script Swash Caps",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Sancreek",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Finger Paint",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Shanti",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "IM Fell Double Pica",
    "c": "serif",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Noto Sans Meetei Mayek",
    "c": "sans-serif",
    "s": "latin latin-ext meetei-mayek",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Nosifer",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sedgwick Ave",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Zain",
    "c": "sans-serif",
    "s": "arabic latin",
    "v": "200 300 300italic regular italic 700 800 900"
  },
  {
    "f": "Poller One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Grape Nuts",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Shojumaru",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Reddit Sans Condensed",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Math",
    "c": "sans-serif",
    "s": "cyrillic latin math",
    "v": "regular"
  },
  {
    "f": "Shippori Antique",
    "c": "sans-serif",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Arya",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Noto Serif Georgian",
    "c": "serif",
    "s": "georgian latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Gluten",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Flow Circular",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Bellota",
    "c": "display",
    "s": "cyrillic latin latin-ext vietnamese",
    "v": "300 300italic regular italic 700 700italic"
  },
  {
    "f": "TikTok Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 900"
  },
  {
    "f": "Averia Sans Libre",
    "c": "display",
    "s": "latin",
    "v": "300 300italic regular italic 700 700italic"
  },
  {
    "f": "Playpen Sans",
    "c": "handwriting",
    "s": "cyrillic cyrillic-ext emoji greek latin latin-ext math vietnamese",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Madimi One",
    "c": "sans-serif",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Prociono",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Crushed",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Baloo Bhai 2",
    "c": "display",
    "s": "gujarati latin latin-ext vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Monofett",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Charmonman",
    "c": "handwriting",
    "s": "latin latin-ext thai vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Lily Script One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Road Rage",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Libre Barcode 39 Extended Text",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Scheherazade New",
    "c": "serif",
    "s": "arabic latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Platypi",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Delicious Handrawn",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Nokora",
    "c": "sans-serif",
    "s": "khmer latin",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Raleway Dots",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Spicy Rice",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Nova Round",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Angkor",
    "c": "display",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Noto Serif HK",
    "c": "serif",
    "s": "chinese-hongkong cyrillic latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Stick No Bills",
    "c": "sans-serif",
    "s": "latin latin-ext sinhala",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Alike Angular",
    "c": "serif",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Dynalight",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Delius Unicase",
    "c": "handwriting",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "Chicle",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Thai Looped",
    "c": "sans-serif",
    "s": "latin latin-ext thai",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Baumans",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Fuggles",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Mochiy Pop P One",
    "c": "sans-serif",
    "s": "japanese latin",
    "v": "regular"
  },
  {
    "f": "Eagle Lake",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Vollkorn SC",
    "c": "serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular 600 700 900"
  },
  {
    "f": "Asar",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Suranna",
    "c": "serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Noto Sans Gujarati",
    "c": "sans-serif",
    "s": "gujarati latin latin-ext math symbols",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Teachers",
    "c": "sans-serif",
    "s": "greek-ext latin latin-ext",
    "v": "regular 500 600 700 800 italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "NTR",
    "c": "sans-serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Kavivanar",
    "c": "handwriting",
    "s": "latin latin-ext tamil",
    "v": "regular"
  },
  {
    "f": "Carattere",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Vampiro One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Moul",
    "c": "display",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Rosarivo",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Denk One",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Anek Malayalam",
    "c": "sans-serif",
    "s": "latin latin-ext malayalam",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Martian Mono",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Tiny5",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Beth Ellen",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Jersey 10",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "MonteCarlo",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Swanky and Moo Moo",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Timmana",
    "c": "sans-serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "M PLUS 1 Code",
    "c": "monospace",
    "s": "japanese latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Modern Antiqua",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Life Savers",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 700 800"
  },
  {
    "f": "Clicker Script",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Macondo Swash Caps",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Libre Barcode 128 Text",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "IM Fell Great Primer",
    "c": "serif",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Ysabeau Office",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext math symbols vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Dokdo",
    "c": "display",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Bubbler One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Galada",
    "c": "display",
    "s": "bengali latin",
    "v": "regular"
  },
  {
    "f": "Anta",
    "c": "sans-serif",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Nerko One",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "IM Fell French Canon",
    "c": "serif",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Peralta",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rhodium Libre",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Grenze",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 100italic 200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Mirza",
    "c": "serif",
    "s": "arabic latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Cantora One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "UnifrakturCook",
    "c": "display",
    "s": "latin",
    "v": "700"
  },
  {
    "f": "Baloo Tammudu 2",
    "c": "display",
    "s": "latin latin-ext telugu vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Convergence",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sumana",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Germania One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Nova Flat",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gemunu Libre",
    "c": "sans-serif",
    "s": "latin latin-ext sinhala",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Jersey 25",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Orienta",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "IM Fell DW Pica SC",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Benne",
    "c": "serif",
    "s": "kannada latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sour Gummy",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Almendra Display",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Metal Mania",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Yuji Syuku",
    "c": "serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Abyssinica SIL",
    "c": "serif",
    "s": "ethiopic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lemon",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Borel",
    "c": "handwriting",
    "s": "latin latin-ext math symbols vietnamese",
    "v": "regular"
  },
  {
    "f": "Frijole",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Baloo Bhaina 2",
    "c": "display",
    "s": "latin latin-ext oriya vietnamese",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Reggae One",
    "c": "display",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Trade Winds",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Ceviche One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Carme",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Harmattan",
    "c": "sans-serif",
    "s": "arabic latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Aoboshi One",
    "c": "serif",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Comic Relief",
    "c": "display",
    "s": "cyrillic greek latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Special Gothic Condensed One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Manuale",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Noto Serif Thai",
    "c": "serif",
    "s": "latin latin-ext thai",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Londrina Outline",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Bona Nova",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek hebrew latin latin-ext vietnamese",
    "v": "regular italic 700"
  },
  {
    "f": "Mohave",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Fascinate",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Miniver",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Montaga",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "BhuTuka Expanded One",
    "c": "serif",
    "s": "gurmukhi latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Emilys Candy",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Nova Slim",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Music",
    "c": "sans-serif",
    "s": "latin latin-ext music",
    "v": "regular"
  },
  {
    "f": "Smythe",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Phudu",
    "c": "display",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 800 900"
  },
  {
    "f": "Song Myung",
    "c": "serif",
    "s": "korean",
    "v": "regular"
  },
  {
    "f": "Akatab",
    "c": "sans-serif",
    "s": "latin latin-ext tifinagh",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "Rubik Doodle Shadow",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Nata Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Inclusive Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Freckle Face",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "The Nautigal",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Stylish",
    "c": "sans-serif",
    "s": "korean",
    "v": "regular"
  },
  {
    "f": "Kdam Thmor Pro",
    "c": "sans-serif",
    "s": "khmer latin latin-ext",
    "v": "regular"
  },
  {
    "f": "IM Fell Double Pica SC",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Gayathri",
    "c": "sans-serif",
    "s": "latin malayalam",
    "v": "100 regular 700"
  },
  {
    "f": "Solitreo",
    "c": "handwriting",
    "s": "hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Asset",
    "c": "display",
    "s": "cyrillic-ext latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Khmer",
    "c": "sans-serif",
    "s": "khmer",
    "v": "regular"
  },
  {
    "f": "Badeen Display",
    "c": "display",
    "s": "arabic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Armenian",
    "c": "sans-serif",
    "s": "armenian latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Special Gothic Expanded One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gentium Book Plus",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Genos",
    "c": "sans-serif",
    "s": "cherokee latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Akaya Telivigala",
    "c": "display",
    "s": "latin latin-ext telugu",
    "v": "regular"
  },
  {
    "f": "Zhi Mang Xing",
    "c": "handwriting",
    "s": "chinese-simplified latin",
    "v": "regular"
  },
  {
    "f": "Bitcount Grid Double",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "East Sea Dokdo",
    "c": "handwriting",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Sail",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Moon Dance",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Birthstone Bounce",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500"
  },
  {
    "f": "Belgrano",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Vend Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Scope One",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Caesar Dressing",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Gugi",
    "c": "display",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Imbue",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Delius Swash Caps",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Sono",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Lumanosimo",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lavishly Yours",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Duru Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Varta",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Kenia",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Astloch",
    "c": "display",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "Cherry Swash",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Sometype Mono",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Miltonian Tattoo",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "IM Fell Great Primer SC",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Overlock SC",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ledger",
    "c": "serif",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "IM Fell French Canon SC",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Serif Malayalam",
    "c": "serif",
    "s": "latin latin-ext malayalam",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Stick",
    "c": "sans-serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Serif Telugu",
    "c": "serif",
    "s": "latin latin-ext telugu",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Homenaje",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Protest Strike",
    "c": "display",
    "s": "latin latin-ext math symbols vietnamese",
    "v": "regular"
  },
  {
    "f": "Mystery Quest",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Zilla Slab Highlight",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Sigmar",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Tauri",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rationale",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Pavanam",
    "c": "sans-serif",
    "s": "latin latin-ext tamil",
    "v": "regular"
  },
  {
    "f": "Edu TAS Beginner",
    "c": "handwriting",
    "s": "latin",
    "v": "regular 500 600 700"
  },
  {
    "f": "Mooli",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Akaya Kanadaka",
    "c": "display",
    "s": "kannada latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Habibi",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Atomic Age",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Nova Script",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Anek Tamil",
    "c": "sans-serif",
    "s": "latin latin-ext tamil",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Karantina",
    "c": "display",
    "s": "hebrew latin latin-ext",
    "v": "300 regular 700"
  },
  {
    "f": "Zalando Sans SemiExpanded",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Redacted",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sulphur Point",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 700"
  },
  {
    "f": "Nova Cut",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Yomogi",
    "c": "handwriting",
    "s": "cyrillic japanese latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Akronim",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Thaana",
    "c": "sans-serif",
    "s": "latin latin-ext thaana",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Miltonian",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Nova Oval",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sansation",
    "c": "sans-serif",
    "s": "cyrillic greek latin latin-ext",
    "v": "300 300italic regular italic 700 700italic"
  },
  {
    "f": "Alkatra",
    "c": "display",
    "s": "bengali devanagari latin latin-ext oriya",
    "v": "regular 500 600 700"
  },
  {
    "f": "Poltawski Nowy",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Ysabeau SC",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext math symbols vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Underdog",
    "c": "display",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Comforter Brush",
    "c": "handwriting",
    "s": "cyrillic latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Cute Font",
    "c": "display",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Island Moments",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Sans Symbols 2",
    "c": "sans-serif",
    "s": "braille latin latin-ext math mayan-numerals symbols",
    "v": "regular"
  },
  {
    "f": "Sedgwick Ave Display",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Jolly Lodger",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lexend Mega",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Keania One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Flamenco",
    "c": "display",
    "s": "latin",
    "v": "300 regular"
  },
  {
    "f": "Gafata",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gwendolyn",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Fenix",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Boldonse",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Katibeh",
    "c": "display",
    "s": "arabic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Orbit",
    "c": "sans-serif",
    "s": "korean latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Long Cang",
    "c": "handwriting",
    "s": "chinese-simplified latin",
    "v": "regular"
  },
  {
    "f": "Imperial Script",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Barrio",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Winky Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Hubot Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Noto Sans Oriya",
    "c": "sans-serif",
    "s": "latin latin-ext oriya",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Spline Sans Mono",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Gulzar",
    "c": "serif",
    "s": "arabic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sonsie One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Strait",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Comme",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Darumadrop One",
    "c": "display",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Trispace",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Gupter",
    "c": "serif",
    "s": "latin",
    "v": "regular 500 700"
  },
  {
    "f": "Rubik Wet Paint",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Headland One",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Shalimar",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Srisakdi",
    "c": "display",
    "s": "latin latin-ext thai vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Stalemate",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Unlock",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Single Day",
    "c": "display",
    "s": "korean",
    "v": "regular"
  },
  {
    "f": "Risque",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lovers Quarrel",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Engagement",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Montserrat Underline",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Chau Philomene One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Sree Krushnadevaraya",
    "c": "serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Doto",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Libre Barcode 39 Extended",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Spirax",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Kapakana",
    "c": "handwriting",
    "s": "japanese latin latin-ext",
    "v": "300 regular"
  },
  {
    "f": "IBM Plex Sans Thai Looped",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext thai",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Castoro Titling",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Mate SC",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Jersey 15",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Chocolate Classical Sans",
    "c": "sans-serif",
    "s": "chinese-traditional cyrillic latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Mynerve",
    "c": "handwriting",
    "s": "greek latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Beau Rivage",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Protest Riot",
    "c": "display",
    "s": "latin latin-ext math symbols vietnamese",
    "v": "regular"
  },
  {
    "f": "Joan",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Stint Ultra Condensed",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Content",
    "c": "display",
    "s": "khmer",
    "v": "regular 700"
  },
  {
    "f": "Suwannaphum",
    "c": "serif",
    "s": "khmer latin",
    "v": "100 300 regular 700 900"
  },
  {
    "f": "Margarine",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ranchers",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Englebert",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Ethiopic",
    "c": "sans-serif",
    "s": "ethiopic latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Kulim Park",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 200italic 300 300italic regular italic 600 600italic 700 700italic"
  },
  {
    "f": "Liu Jian Mao Cao",
    "c": "handwriting",
    "s": "chinese-simplified latin",
    "v": "regular"
  },
  {
    "f": "Anek Gujarati",
    "c": "sans-serif",
    "s": "gujarati latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "BIZ UDMincho",
    "c": "serif",
    "s": "cyrillic greek-ext japanese latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Ramaraja",
    "c": "serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Playwrite US Trad",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Chiron GoRound TC",
    "c": "sans-serif",
    "s": "chinese-traditional cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Port Lligat Slab",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Luxurious Script",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Erica One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Alkalami",
    "c": "serif",
    "s": "arabic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kaisei HarunoUmi",
    "c": "serif",
    "s": "cyrillic japanese latin latin-ext",
    "v": "regular 500 700"
  },
  {
    "f": "Passions Conflict",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "IBM Plex Sans Devanagari",
    "c": "sans-serif",
    "s": "cyrillic-ext devanagari latin latin-ext",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Inika",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Rum Raisin",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Baskervville SC",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "My Soul",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Bonheur Royale",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Jomolhari",
    "c": "serif",
    "s": "latin tibetan",
    "v": "regular"
  },
  {
    "f": "Dekko",
    "c": "handwriting",
    "s": "devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bagel Fat One",
    "c": "display",
    "s": "korean latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ysabeau",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext math symbols vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Anek Kannada",
    "c": "sans-serif",
    "s": "kannada latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Sura",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Water Brush",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Serif Kannada",
    "c": "serif",
    "s": "kannada latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Climate Crisis",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gorditas",
    "c": "display",
    "s": "latin",
    "v": "regular 700"
  },
  {
    "f": "Ruthie",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Farsan",
    "c": "display",
    "s": "gujarati latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Sedan SC",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Stint Ultra Expanded",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Romanesco",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Dangrek",
    "c": "display",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Zen Tokyo Zoo",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Dorsa",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Devonshire",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Micro 5",
    "c": "display",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Texturina",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Paprika",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Tillana",
    "c": "display",
    "s": "devanagari latin latin-ext",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Handjet",
    "c": "display",
    "s": "arabic armenian cyrillic cyrillic-ext greek hebrew latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Gideon Roman",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Carrois Gothic SC",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Victor Mono",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext greek latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 100italic 200italic 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Cactus Classical Serif",
    "c": "serif",
    "s": "chinese-traditional cyrillic latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Rubik Scribble",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Playwrite DE Grund",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Tagalog",
    "c": "sans-serif",
    "s": "latin latin-ext tagalog",
    "v": "regular"
  },
  {
    "f": "Bilbo",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Faculty Glyphic",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Seymour One",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Shippori Antique B1",
    "c": "sans-serif",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Lao",
    "c": "sans-serif",
    "s": "lao latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Tiro Devanagari Sanskrit",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Ballet",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Junge",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Reddit Mono",
    "c": "monospace",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Kavoon",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Braah One",
    "c": "sans-serif",
    "s": "gurmukhi latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Sans Samaritan",
    "c": "sans-serif",
    "s": "latin latin-ext samaritan",
    "v": "regular"
  },
  {
    "f": "Big Shoulders Stencil",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Stoke",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "300 regular"
  },
  {
    "f": "Milonga",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lexend Tera",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Edu NSW ACT Cursive",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Osmanya",
    "c": "sans-serif",
    "s": "latin latin-ext osmanya",
    "v": "regular"
  },
  {
    "f": "Noto Sans Buhid",
    "c": "sans-serif",
    "s": "buhid latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Federant",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Tilt Prism",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Bodoni Moda SC",
    "c": "serif",
    "s": "latin latin-ext math symbols",
    "v": "regular 500 600 700 800 900 italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Tac One",
    "c": "sans-serif",
    "s": "latin latin-ext math symbols vietnamese",
    "v": "regular"
  },
  {
    "f": "Girassol",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ysabeau Infant",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext math symbols vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Alan Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Gurmukhi",
    "c": "sans-serif",
    "s": "gurmukhi latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Condiment",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Gothic",
    "c": "sans-serif",
    "s": "gothic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Text Me One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Jacquard 12",
    "c": "display",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Glass Antiqua",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Yeon Sung",
    "c": "display",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Siemreap",
    "c": "sans-serif",
    "s": "khmer",
    "v": "regular"
  },
  {
    "f": "Offside",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Mogra",
    "c": "display",
    "s": "gujarati latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Alumni Sans Pinstripe",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular italic"
  },
  {
    "f": "Noto Sans Tai Viet",
    "c": "sans-serif",
    "s": "latin latin-ext tai-viet",
    "v": "regular"
  },
  {
    "f": "Plaster",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Cagliostro",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Tourney",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Londrina Shadow",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Yaldevi",
    "c": "sans-serif",
    "s": "latin latin-ext sinhala",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Almendra SC",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Averia Gruesa Libre",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Fascinate Inline",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Autour One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Mea Culpa",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Marhey",
    "c": "display",
    "s": "arabic latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Bungee Hairline",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Kite One",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Chathura",
    "c": "sans-serif",
    "s": "latin telugu",
    "v": "100 300 regular 700 800"
  },
  {
    "f": "Meera Inimai",
    "c": "sans-serif",
    "s": "latin tamil",
    "v": "regular"
  },
  {
    "f": "Nabla",
    "c": "display",
    "s": "cyrillic-ext latin latin-ext math vietnamese",
    "v": "regular"
  },
  {
    "f": "Rubik Moonrocks",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Festive",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Jacques Francois Shadow",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Serif Ahom",
    "c": "serif",
    "s": "ahom latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Simonetta",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular italic 900 900italic"
  },
  {
    "f": "Rubik Gemstones",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Smooch",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Ojuju",
    "c": "sans-serif",
    "s": "latin latin-ext math symbols vietnamese",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Odor Mean Chey",
    "c": "serif",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Agu Display",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Donegal One",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kumar One",
    "c": "display",
    "s": "gujarati latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Poor Story",
    "c": "display",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "New Tegomin",
    "c": "serif",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "New Amsterdam",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Hedvig Letters Sans",
    "c": "sans-serif",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Chilanka",
    "c": "handwriting",
    "s": "latin latin-ext malayalam",
    "v": "regular"
  },
  {
    "f": "Liter",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Reem Kufi Fun",
    "c": "sans-serif",
    "s": "arabic latin latin-ext vietnamese",
    "v": "regular 500 600 700"
  },
  {
    "f": "Jacques Francois",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Preahvihear",
    "c": "sans-serif",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Port Lligat Sans",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Stalinist One",
    "c": "display",
    "s": "cyrillic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Canadian Aboriginal",
    "c": "sans-serif",
    "s": "canadian-aboriginal latin latin-ext math symbols",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Stack Sans Text",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Metal",
    "c": "display",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Qahiri",
    "c": "sans-serif",
    "s": "arabic latin",
    "v": "regular"
  },
  {
    "f": "Trykker",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Edu AU VIC WA NT Hand",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Playwrite IS",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Bruno Ace",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ribeye Marrow",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Serif Sinhala",
    "c": "serif",
    "s": "latin latin-ext sinhala",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Galindo",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Linden Hill",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Ga Maamli",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Beiruti",
    "c": "sans-serif",
    "s": "arabic latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Encode Sans SC",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Chela One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lancelot",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Twinkle Star",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Kotta One",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sixtyfour",
    "c": "monospace",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Lugrasimo",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite CU",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Ruluko",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Buda",
    "c": "display",
    "s": "latin",
    "v": "300"
  },
  {
    "f": "National Park",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Playwrite IN",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Marko One",
    "c": "serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "LXGW WenKai TC",
    "c": "handwriting",
    "s": "chinese-traditional cyrillic cyrillic-ext greek greek-ext latin latin-ext lisu vietnamese",
    "v": "300 regular 700"
  },
  {
    "f": "Smokum",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Comforter",
    "c": "handwriting",
    "s": "cyrillic latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Playwrite VN Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Amiri Quran",
    "c": "serif",
    "s": "arabic latin",
    "v": "regular"
  },
  {
    "f": "Ewert",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Arsenal SC",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Asta Sans",
    "c": "sans-serif",
    "s": "korean latin",
    "v": "300 regular 500 600 700 800"
  },
  {
    "f": "Sirin Stencil",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Wellfleet",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Koh Santepheap",
    "c": "serif",
    "s": "khmer latin",
    "v": "100 300 regular 700 900"
  },
  {
    "f": "Tiro Devanagari Marathi",
    "c": "serif",
    "s": "devanagari latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Joti One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Hubballi",
    "c": "sans-serif",
    "s": "kannada latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bruno Ace SC",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Monomakh",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Finlandica",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Noto Sans Sora Sompeng",
    "c": "sans-serif",
    "s": "latin latin-ext sora-sompeng",
    "v": "regular 500 600 700"
  },
  {
    "f": "Tulpen One",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Arbutus",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Grey Qo",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Caramel",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Geostar Fill",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Gasoek One",
    "c": "sans-serif",
    "s": "korean latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Tagesschrift",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite AU NSW",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Serif Lao",
    "c": "serif",
    "s": "lao latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Felipa",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Konkhmer Sleokchher",
    "c": "display",
    "s": "khmer latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Hanalei Fill",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Nuosu SIL",
    "c": "sans-serif",
    "s": "latin latin-ext yi",
    "v": "regular"
  },
  {
    "f": "Luxurious Roman",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Galdeano",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Dr Sugiyama",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Peddana",
    "c": "serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Reem Kufi Ink",
    "c": "sans-serif",
    "s": "arabic latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Elsie Swash Caps",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular 900"
  },
  {
    "f": "Manufacturing Consent",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Anek Gurmukhi",
    "c": "sans-serif",
    "s": "gurmukhi latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Rubik Iso",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Fleur De Leah",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Kirang Haerang",
    "c": "display",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Blaka",
    "c": "display",
    "s": "arabic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Miss Fajardose",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Neonderthaw",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Praise",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Sahitya",
    "c": "serif",
    "s": "devanagari latin",
    "v": "regular 700"
  },
  {
    "f": "Playwrite AU QLD",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Zalando Sans Expanded",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Diplomata SC",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite AU SA",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Passero One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bacasime Antique",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Mr Bedfort",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Moderustic",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek latin latin-ext",
    "v": "300 regular 500 600 700 800"
  },
  {
    "f": "Bahiana",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Explora",
    "c": "handwriting",
    "s": "cherokee latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Fruktur",
    "c": "display",
    "s": "cyrillic-ext latin latin-ext vietnamese",
    "v": "regular italic"
  },
  {
    "f": "Annapurna SIL",
    "c": "serif",
    "s": "devanagari latin latin-ext math symbols",
    "v": "regular 700"
  },
  {
    "f": "Noto Serif Tamil",
    "c": "serif",
    "s": "latin latin-ext tamil",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Updock",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Playwrite PL",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Ponomar",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin",
    "v": "regular"
  },
  {
    "f": "Iansui",
    "c": "handwriting",
    "s": "chinese-traditional latin latin-ext symbols2",
    "v": "regular"
  },
  {
    "f": "Oi",
    "c": "display",
    "s": "arabic cyrillic cyrillic-ext greek latin latin-ext tamil vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Serif Armenian",
    "c": "serif",
    "s": "armenian latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Lakki Reddy",
    "c": "handwriting",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Ravi Prakash",
    "c": "display",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Noto Serif Gujarati",
    "c": "serif",
    "s": "gujarati latin latin-ext math symbols",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Flow Rounded",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Libre Barcode EAN13 Text",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Rubik Distressed",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bungee Outline",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Edu AU VIC WA NT Pre",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Mrs Sheppards",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Griffy",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kumar One Outline",
    "c": "display",
    "s": "gujarati latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Chenla",
    "c": "display",
    "s": "khmer",
    "v": "regular"
  },
  {
    "f": "BioRhyme Expanded",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 700 800"
  },
  {
    "f": "Anek Odia",
    "c": "sans-serif",
    "s": "latin latin-ext oriya",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Purple Purse",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Piedra",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Princess Sofia",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Stack Sans Headline",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Cascadia Code",
    "c": "sans-serif",
    "s": "arabic braille cyrillic cyrillic-ext greek hebrew latin latin-ext symbols2 vietnamese",
    "v": "200 300 regular 500 600 700 200italic 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Jersey 20",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Jim Nightshade",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Jacquard 24",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Dhurjati",
    "c": "sans-serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Dai Banna SIL",
    "c": "serif",
    "s": "latin latin-ext new-tai-lue",
    "v": "300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Gidugu",
    "c": "sans-serif",
    "s": "latin latin-ext telugu",
    "v": "regular"
  },
  {
    "f": "Noto Serif Khmer",
    "c": "serif",
    "s": "khmer latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Inspiration",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Bungee Tint",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Diphylleia",
    "c": "serif",
    "s": "korean latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bigelow Rules",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Uchen",
    "c": "serif",
    "s": "latin tibetan",
    "v": "regular"
  },
  {
    "f": "Tiro Telugu",
    "c": "serif",
    "s": "latin latin-ext telugu",
    "v": "regular italic"
  },
  {
    "f": "Revalia",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Londrina Sketch",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "TASA Orbiter",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Wittgenstein",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 800 900 italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Rubik Glitch Pop",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Ranga",
    "c": "display",
    "s": "devanagari latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Snippet",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Butcherman",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bonbon",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Rubik Vinyl",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Tiro Gurmukhi",
    "c": "serif",
    "s": "gurmukhi latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Tiro Kannada",
    "c": "serif",
    "s": "kannada latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Noto Serif Tibetan",
    "c": "serif",
    "s": "latin latin-ext tibetan",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Epunda Sans",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Lunasima",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext hebrew latin latin-ext vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Trochut",
    "c": "display",
    "s": "latin",
    "v": "regular italic 700"
  },
  {
    "f": "Oldenburg",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Langar",
    "c": "display",
    "s": "gurmukhi latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Flavors",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Babylonica",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Edu VIC WA NT Beginner",
    "c": "handwriting",
    "s": "latin",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Cypro Minoan",
    "c": "sans-serif",
    "s": "cypro-minoan latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Emblema One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ubuntu Sans Mono",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext",
    "v": "regular 500 600 700 italic 500italic 600italic 700italic"
  },
  {
    "f": "Playwrite US Modern",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Playwrite NO",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Serif Balinese",
    "c": "serif",
    "s": "balinese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Molle",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "italic"
  },
  {
    "f": "Momo Trust Display",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Sans Javanese",
    "c": "sans-serif",
    "s": "javanese latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Libertinus Sans",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "regular italic 700"
  },
  {
    "f": "Foldit",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "GFS Neohellenic",
    "c": "sans-serif",
    "s": "greek greek-ext latin vietnamese",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Grechen Fuemen",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Are You Serious",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Send Flowers",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Rubik Beastly",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sedan",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Tsukimi Rounded",
    "c": "sans-serif",
    "s": "japanese latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Alumni Sans Inline One",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular italic"
  },
  {
    "f": "Ancizar Sans",
    "c": "sans-serif",
    "s": "greek latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Noto Rashi Hebrew",
    "c": "serif",
    "s": "greek-ext hebrew latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Science Gothic",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Aref Ruqaa Ink",
    "c": "serif",
    "s": "arabic latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Bahianita",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Diplomata",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kings",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Playwrite HR Lijeva",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Alumni Sans Collegiate One",
    "c": "sans-serif",
    "s": "cyrillic latin latin-ext vietnamese",
    "v": "regular italic"
  },
  {
    "f": "Butterfly Kids",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite DE SAS",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Momo Signature",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Tiro Tamil",
    "c": "serif",
    "s": "latin latin-ext tamil",
    "v": "regular italic"
  },
  {
    "f": "LXGW WenKai Mono TC",
    "c": "monospace",
    "s": "chinese-traditional cyrillic cyrillic-ext greek greek-ext latin latin-ext lisu vietnamese",
    "v": "300 regular 700"
  },
  {
    "f": "LXGW Marker Gothic",
    "c": "sans-serif",
    "s": "chinese-traditional cyrillic cyrillic-ext greek latin latin-ext symbols2 vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Sans Anatolian Hieroglyphs",
    "c": "sans-serif",
    "s": "anatolian-hieroglyphs latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Geom",
    "c": "sans-serif",
    "s": "greek latin latin-ext",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Story Script",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Winky Rough",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Noto Sans Mongolian",
    "c": "sans-serif",
    "s": "latin latin-ext math mongolian symbols",
    "v": "regular"
  },
  {
    "f": "Splash",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Playwrite RO",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Edu NSW ACT Foundation",
    "c": "handwriting",
    "s": "latin",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Syloti Nagri",
    "c": "sans-serif",
    "s": "latin latin-ext syloti-nagri",
    "v": "regular"
  },
  {
    "f": "Danfo",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Rubik Burned",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Libertinus Serif",
    "c": "serif",
    "s": "cyrillic cyrillic-ext greek greek-ext hebrew latin latin-ext vietnamese",
    "v": "regular italic 600 600italic 700 700italic"
  },
  {
    "f": "Jacquarda Bastarda 9",
    "c": "display",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Noto Sans Adlam",
    "c": "sans-serif",
    "s": "adlam latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Labrada",
    "c": "serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Love Light",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Rubik 80s Fade",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sassy Frass",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Cascadia Mono",
    "c": "sans-serif",
    "s": "arabic braille cyrillic cyrillic-ext greek hebrew latin latin-ext symbols2 vietnamese",
    "v": "200 300 regular 500 600 700 200italic 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Bitcount Grid Single",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "TASA Explorer",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Chiron Hei HK",
    "c": "sans-serif",
    "s": "chinese-traditional cyrillic cyrillic-ext greek greek-ext latin latin-ext symbols2 vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Playpen Sans Arabic",
    "c": "handwriting",
    "s": "arabic emoji latin latin-ext math",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Edu AU VIC WA NT Dots",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Redacted Script",
    "c": "display",
    "s": "latin latin-ext",
    "v": "300 regular 700"
  },
  {
    "f": "Flow Block",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Black And White Picture",
    "c": "display",
    "s": "korean latin",
    "v": "regular"
  },
  {
    "f": "Tai Heritage Pro",
    "c": "serif",
    "s": "latin latin-ext tai-viet vietnamese",
    "v": "regular 700"
  },
  {
    "f": "Ancizar Serif",
    "c": "serif",
    "s": "greek latin latin-ext",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Aubrey",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Taprom",
    "c": "display",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Snowburst One",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ruwudu",
    "c": "serif",
    "s": "arabic latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "WDXL Lubrifont SC",
    "c": "sans-serif",
    "s": "chinese-simplified cyrillic latin latin-ext symbols2",
    "v": "regular"
  },
  {
    "f": "Noto Sans Coptic",
    "c": "sans-serif",
    "s": "coptic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Rubik Puddles",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Carian",
    "c": "sans-serif",
    "s": "carian latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Momo Trust Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "200 300 regular 500 600 700 800"
  },
  {
    "f": "Noto Sans Batak",
    "c": "sans-serif",
    "s": "batak latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite GB S",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular 100italic 200italic 300italic italic"
  },
  {
    "f": "Noto Sans Caucasian Albanian",
    "c": "sans-serif",
    "s": "caucasian-albanian latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Workbench",
    "c": "monospace",
    "s": "latin math symbols",
    "v": "regular"
  },
  {
    "f": "Gidole",
    "c": "sans-serif",
    "s": "cyrillic greek latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Rubik Spray Paint",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Huninn",
    "c": "sans-serif",
    "s": "chinese-traditional cyrillic latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Geostar",
    "c": "display",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Stack Sans Notch",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Combo",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Serif Tangut",
    "c": "serif",
    "s": "latin latin-ext tangut",
    "v": "regular"
  },
  {
    "f": "Sixtyfour Convergence",
    "c": "monospace",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Ole",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Playwrite HR",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Playwrite DK Loopet",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Libertinus Mono",
    "c": "monospace",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Hind Mysuru",
    "c": "sans-serif",
    "s": "kannada latin latin-ext",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Protest Guerrilla",
    "c": "display",
    "s": "latin latin-ext math symbols vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Sans Nandinagari",
    "c": "sans-serif",
    "s": "latin latin-ext nandinagari",
    "v": "regular"
  },
  {
    "f": "WDXL Lubrifont JP N",
    "c": "sans-serif",
    "s": "cyrillic japanese latin latin-ext symbols2",
    "v": "regular"
  },
  {
    "f": "Edu QLD Beginner",
    "c": "handwriting",
    "s": "latin",
    "v": "regular 500 600 700"
  },
  {
    "f": "Mozilla Headline",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Noto Sans Brahmi",
    "c": "sans-serif",
    "s": "brahmi latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Alumni Sans SC",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Chokokutai",
    "c": "display",
    "s": "japanese latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Triodion",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Duployan",
    "c": "sans-serif",
    "s": "duployan latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Estonia",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Moulpali",
    "c": "sans-serif",
    "s": "khmer latin",
    "v": "regular"
  },
  {
    "f": "Rubik Microbe",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ruge Boogie",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Matemasie",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Suravaram",
    "c": "serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "BBH Bartle",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Mingzat",
    "c": "sans-serif",
    "s": "latin latin-ext lepcha",
    "v": "regular"
  },
  {
    "f": "Elms Sans",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Asimovian",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Kalnia Glaze",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Noto Serif Ethiopic",
    "c": "serif",
    "s": "ethiopic latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Rock 3D",
    "c": "display",
    "s": "japanese latin",
    "v": "regular"
  },
  {
    "f": "Zen Loop",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular italic"
  },
  {
    "f": "Kolker Brush",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Shizuru",
    "c": "display",
    "s": "japanese latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Old Hungarian",
    "c": "sans-serif",
    "s": "latin latin-ext old-hungarian",
    "v": "regular"
  },
  {
    "f": "Palette Mosaic",
    "c": "display",
    "s": "japanese latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Balinese",
    "c": "sans-serif",
    "s": "balinese latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Lilex",
    "c": "monospace",
    "s": "cyrillic cyrillic-ext greek latin latin-ext symbols2 vietnamese",
    "v": "100 200 300 regular 500 600 700 100italic 200italic 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Petemoss",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "M PLUS Code Latin",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Noto Sans Avestan",
    "c": "sans-serif",
    "s": "avestan latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Serif Vithkuqi",
    "c": "serif",
    "s": "latin latin-ext vithkuqi",
    "v": "regular 500 600 700"
  },
  {
    "f": "Mozilla Text",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700"
  },
  {
    "f": "Cherish",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Serif Yezidi",
    "c": "serif",
    "s": "latin latin-ext yezidi",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Serif Myanmar",
    "c": "serif",
    "s": "myanmar",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Slackside One",
    "c": "handwriting",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Phetsarath",
    "c": "sans-serif",
    "s": "lao",
    "v": "regular 700"
  },
  {
    "f": "Noto Sans Hanunoo",
    "c": "sans-serif",
    "s": "hanunoo latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sekuya",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "BBH Bogle",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Hanalei",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Glagolitic",
    "c": "sans-serif",
    "s": "cyrillic-ext glagolitic latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Grandiflora One",
    "c": "serif",
    "s": "korean latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Cossette Titre",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Noto Sans Palmyrene",
    "c": "sans-serif",
    "s": "latin latin-ext palmyrene",
    "v": "regular"
  },
  {
    "f": "Playwrite NL",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Playwrite CA",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "BBH Hegarty",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite ZA",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Warnes",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Coral Pixels",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Nag Mundari",
    "c": "sans-serif",
    "s": "latin latin-ext nag-mundari",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Tangsa",
    "c": "sans-serif",
    "s": "latin latin-ext tangsa",
    "v": "regular 500 600 700"
  },
  {
    "f": "Vibes",
    "c": "display",
    "s": "arabic latin",
    "v": "regular"
  },
  {
    "f": "Playwrite BE VLG",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Playwrite IT Moderna",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Amarna",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 100italic 200italic 300italic italic 500italic 600italic 700italic"
  },
  {
    "f": "Libertinus Serif Display",
    "c": "display",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Serif Toto",
    "c": "serif",
    "s": "latin latin-ext toto",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Serif NP Hmong",
    "c": "serif",
    "s": "latin nyiakeng-puachue-hmong",
    "v": "regular 500 600 700"
  },
  {
    "f": "Linefont",
    "c": "display",
    "s": "latin",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Old Italic",
    "c": "sans-serif",
    "s": "latin latin-ext old-italic",
    "v": "regular"
  },
  {
    "f": "Rubik Broken Fax",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Syne Tactile",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Parastoo",
    "c": "serif",
    "s": "arabic latin latin-ext vietnamese",
    "v": "regular 500 600 700"
  },
  {
    "f": "Epunda Slab",
    "c": "serif",
    "s": "latin latin-ext",
    "v": "300 regular 500 600 700 800 900 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Playwrite HU",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Syriac Eastern",
    "c": "sans-serif",
    "s": "latin latin-ext syriac",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Moo Lah Lah",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Ingrid Darling",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Moirai One",
    "c": "display",
    "s": "korean latin latin-ext",
    "v": "regular"
  },
  {
    "f": "WDXL Lubrifont TC",
    "c": "sans-serif",
    "s": "chinese-traditional cyrillic latin latin-ext symbols2",
    "v": "regular"
  },
  {
    "f": "Puppies Play",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Tapestry",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Rubik Doodle Triangles",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Noto Sans Egyptian Hieroglyphs",
    "c": "sans-serif",
    "s": "egyptian-hieroglyphs latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Libertinus Math",
    "c": "display",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext math vietnamese",
    "v": "regular"
  },
  {
    "f": "Rubik Marker Hatch",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Chiron Sung HK",
    "c": "serif",
    "s": "chinese-hongkong cyrillic cyrillic-ext greek latin latin-ext symbols2 vietnamese",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "Edu AU VIC WA NT Arrows",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Rubik Pixels",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite MX Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playpen Sans Thai",
    "c": "handwriting",
    "s": "emoji latin latin-ext math thai",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Noto Traditional Nushu",
    "c": "sans-serif",
    "s": "latin latin-ext nushu",
    "v": "300 regular 500 600 700"
  },
  {
    "f": "Noto Sans Multani",
    "c": "sans-serif",
    "s": "latin latin-ext multani",
    "v": "regular"
  },
  {
    "f": "SUSE Mono",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 100italic 200italic 300italic italic 500italic 600italic 700italic 800italic"
  },
  {
    "f": "Playwrite DE LA",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Yi",
    "c": "sans-serif",
    "s": "latin latin-ext yi",
    "v": "regular"
  },
  {
    "f": "Yuji Hentaigana Akari",
    "c": "handwriting",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sirivennela",
    "c": "sans-serif",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Noto Sans Indic Siyaq Numbers",
    "c": "sans-serif",
    "s": "indic-siyaq-numbers latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite MX",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Intel One Mono",
    "c": "monospace",
    "s": "latin latin-ext symbols2 vietnamese",
    "v": "300 300italic regular italic 500 500italic 600 600italic 700 700italic"
  },
  {
    "f": "Noto Sans Adlam Unjoined",
    "c": "sans-serif",
    "s": "adlam latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Cherokee",
    "c": "sans-serif",
    "s": "cherokee latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Rubik Maps",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Edu SA Hand",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Linear A",
    "c": "sans-serif",
    "s": "latin latin-ext linear-a",
    "v": "regular"
  },
  {
    "f": "Playwrite DK Uloopet",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Elbasan",
    "c": "sans-serif",
    "s": "elbasan latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playpen Sans Hebrew",
    "c": "handwriting",
    "s": "emoji hebrew latin latin-ext math",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Bitcount Prop Single",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Syriac",
    "c": "sans-serif",
    "s": "latin latin-ext syriac",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Playwrite BE WAL",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Serif Oriya",
    "c": "serif",
    "s": "latin latin-ext oriya",
    "v": "regular 500 600 700"
  },
  {
    "f": "Kedebideri",
    "c": "sans-serif",
    "s": "latin",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "Cause",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Bitcount",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Cham",
    "c": "sans-serif",
    "s": "cham latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Old North Arabian",
    "c": "sans-serif",
    "s": "latin latin-ext old-north-arabian",
    "v": "regular"
  },
  {
    "f": "Playwrite PT",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Playwrite ES",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Tifinagh",
    "c": "sans-serif",
    "s": "latin latin-ext tifinagh",
    "v": "regular"
  },
  {
    "f": "Rubik Maze",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Gajraj One",
    "c": "display",
    "s": "devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Bytesized",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Blaka Hollow",
    "c": "display",
    "s": "arabic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Lisu Bosa",
    "c": "serif",
    "s": "latin latin-ext lisu",
    "v": "200 200italic 300 300italic regular italic 500 500italic 600 600italic 700 700italic 800 800italic 900 900italic"
  },
  {
    "f": "Noto Sans Takri",
    "c": "sans-serif",
    "s": "latin latin-ext takri",
    "v": "regular"
  },
  {
    "f": "Tuffy",
    "c": "sans-serif",
    "s": "cyrillic cyrillic-ext greek greek-ext latin latin-ext phoenician",
    "v": "regular italic 700 700italic"
  },
  {
    "f": "Noto Sans Osage",
    "c": "sans-serif",
    "s": "latin latin-ext osage",
    "v": "regular"
  },
  {
    "f": "Playwrite AR",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Shafarik",
    "c": "display",
    "s": "cyrillic cyrillic-ext glagolitic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Serif Old Uyghur",
    "c": "serif",
    "s": "latin latin-ext old-uyghur",
    "v": "regular"
  },
  {
    "f": "Jaini",
    "c": "display",
    "s": "devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Serif Todhri",
    "c": "serif",
    "s": "latin latin-ext todhri",
    "v": "regular"
  },
  {
    "f": "Noto Sans Shavian",
    "c": "sans-serif",
    "s": "latin latin-ext shavian",
    "v": "regular"
  },
  {
    "f": "Noto Sans Lisu",
    "c": "sans-serif",
    "s": "latin latin-ext lisu",
    "v": "regular 500 600 700"
  },
  {
    "f": "Blaka Ink",
    "c": "display",
    "s": "arabic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Serif Khitan Small Script",
    "c": "serif",
    "s": "khitan-small-script latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Namdhinggo",
    "c": "serif",
    "s": "latin latin-ext limbu",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Savate",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "200 300 regular 500 600 700 800 900 200italic 300italic italic 500italic 600italic 700italic 800italic 900italic"
  },
  {
    "f": "UoqMunThenKhung",
    "c": "serif",
    "s": "chinese-traditional cyrillic latin symbols2",
    "v": "regular"
  },
  {
    "f": "Noto Serif Dogra",
    "c": "serif",
    "s": "dogra latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Karla Tamil Inclined",
    "c": "sans-serif",
    "s": "tamil",
    "v": "regular 700"
  },
  {
    "f": "Noto Sans Bamum",
    "c": "sans-serif",
    "s": "bamum latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Medefaidrin",
    "c": "sans-serif",
    "s": "latin latin-ext medefaidrin",
    "v": "regular 500 600 700"
  },
  {
    "f": "Playwrite NZ",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Playwrite FR Moderne",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Exile",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite CO",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Playpen Sans Deva",
    "c": "handwriting",
    "s": "devanagari emoji latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800"
  },
  {
    "f": "Noto Sans Newa",
    "c": "sans-serif",
    "s": "latin latin-ext newa",
    "v": "regular"
  },
  {
    "f": "Playwrite GB J",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular 100italic 200italic 300italic italic"
  },
  {
    "f": "Rubik Lines",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Noto Sans Inscriptional Pahlavi",
    "c": "sans-serif",
    "s": "inscriptional-pahlavi latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Znamenny Musical Notation",
    "c": "sans-serif",
    "s": "latin latin-ext math symbols znamenny",
    "v": "regular"
  },
  {
    "f": "Rubik Storm",
    "c": "display",
    "s": "cyrillic cyrillic-ext hebrew latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Vithkuqi",
    "c": "sans-serif",
    "s": "latin latin-ext vithkuqi",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Serif Gurmukhi",
    "c": "serif",
    "s": "gurmukhi latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Edu NSW ACT Hand Pre",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Playwrite AU TAS",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Bitcount Prop Single Ink",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Narnoor",
    "c": "sans-serif",
    "s": "gunjala-gondi latin latin-ext math symbols",
    "v": "regular 500 600 700 800"
  },
  {
    "f": "Noto Sans Miao",
    "c": "sans-serif",
    "s": "latin latin-ext miao",
    "v": "regular"
  },
  {
    "f": "Playwrite VN",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Playwrite NG Modern",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Tai Le",
    "c": "sans-serif",
    "s": "latin latin-ext tai-le",
    "v": "regular"
  },
  {
    "f": "Noto Serif Ottoman Siyaq",
    "c": "serif",
    "s": "latin latin-ext ottoman-siyaq-numbers",
    "v": "regular"
  },
  {
    "f": "Playwrite CZ",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Big Shoulders Inline",
    "c": "display",
    "s": "latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Mro",
    "c": "sans-serif",
    "s": "latin latin-ext mro",
    "v": "regular"
  },
  {
    "f": "Noto Sans Cuneiform",
    "c": "sans-serif",
    "s": "cuneiform latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Edu QLD Hand",
    "c": "handwriting",
    "s": "latin latin-ext vietnamese",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Khojki",
    "c": "sans-serif",
    "s": "khojki latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Karla Tamil Upright",
    "c": "sans-serif",
    "s": "tamil",
    "v": "regular 700"
  },
  {
    "f": "Noto Sans Imperial Aramaic",
    "c": "sans-serif",
    "s": "imperial-aramaic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite AU VIC",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans NKo Unjoined",
    "c": "sans-serif",
    "s": "latin latin-ext nko",
    "v": "regular 500 600 700"
  },
  {
    "f": "Jacquard 12 Charted",
    "c": "display",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Noto Sans Bhaiksuki",
    "c": "sans-serif",
    "s": "bhaiksuki latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Gunjala Gondi",
    "c": "sans-serif",
    "s": "gunjala-gondi latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Edu AU VIC WA NT Guides",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Serif Hentaigana",
    "c": "serif",
    "s": "kana-extended latin latin-ext",
    "v": "200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Old Persian",
    "c": "sans-serif",
    "s": "latin latin-ext old-persian",
    "v": "regular"
  },
  {
    "f": "Wavefont",
    "c": "display",
    "s": "latin",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Mahajani",
    "c": "sans-serif",
    "s": "latin latin-ext mahajani",
    "v": "regular"
  },
  {
    "f": "Matangi",
    "c": "sans-serif",
    "s": "devanagari latin latin-ext",
    "v": "300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Serif Makasar",
    "c": "serif",
    "s": "latin latin-ext makasar",
    "v": "regular"
  },
  {
    "f": "Noto Sans Ol Chiki",
    "c": "sans-serif",
    "s": "latin latin-ext ol-chiki",
    "v": "regular 500 600 700"
  },
  {
    "f": "Playwrite AT",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular 100italic 200italic 300italic italic"
  },
  {
    "f": "Bitcount Prop Double Ink",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans New Tai Lue",
    "c": "sans-serif",
    "s": "latin latin-ext new-tai-lue",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Tai Tham",
    "c": "sans-serif",
    "s": "latin latin-ext tai-tham",
    "v": "regular 500 600 700"
  },
  {
    "f": "Jaini Purva",
    "c": "display",
    "s": "devanagari latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Sogdian",
    "c": "sans-serif",
    "s": "latin latin-ext sogdian",
    "v": "regular"
  },
  {
    "f": "Noto Sans Tagbanwa",
    "c": "sans-serif",
    "s": "latin latin-ext tagbanwa",
    "v": "regular"
  },
  {
    "f": "Playwrite CO Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Sundanese",
    "c": "sans-serif",
    "s": "latin latin-ext sundanese",
    "v": "regular 500 600 700"
  },
  {
    "f": "Libertinus Keyboard",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Edu VIC WA NT Hand",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Menbere",
    "c": "sans-serif",
    "s": "ethiopic latin latin-ext vietnamese",
    "v": "100 200 300 regular 500 600 700"
  },
  {
    "f": "Maname",
    "c": "serif",
    "s": "latin latin-ext sinhala vietnamese",
    "v": "regular"
  },
  {
    "f": "Noto Serif Grantha",
    "c": "serif",
    "s": "grantha latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Wancho",
    "c": "sans-serif",
    "s": "latin latin-ext wancho",
    "v": "regular"
  },
  {
    "f": "Noto Sans Lydian",
    "c": "sans-serif",
    "s": "latin latin-ext lydian",
    "v": "regular"
  },
  {
    "f": "Edu VIC WA NT Hand Pre",
    "c": "handwriting",
    "s": "latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Marchen",
    "c": "sans-serif",
    "s": "latin latin-ext marchen",
    "v": "regular"
  },
  {
    "f": "Bitcount Single Ink",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Playwrite CL",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Playwrite PE",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Pahawh Hmong",
    "c": "sans-serif",
    "s": "latin latin-ext pahawh-hmong",
    "v": "regular"
  },
  {
    "f": "Jersey 20 Charted",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Sankofa Display",
    "c": "sans-serif",
    "s": "latin latin-ext vietnamese",
    "v": "regular"
  },
  {
    "f": "Jacquard 24 Charted",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Padyakke Expanded One",
    "c": "serif",
    "s": "kannada latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Sharada",
    "c": "sans-serif",
    "s": "latin latin-ext sharada",
    "v": "regular"
  },
  {
    "f": "Kay Pho Du",
    "c": "serif",
    "s": "kayah-li latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Warang Citi",
    "c": "sans-serif",
    "s": "latin latin-ext warang-citi",
    "v": "regular"
  },
  {
    "f": "Noto Sans PhagsPa",
    "c": "sans-serif",
    "s": "latin latin-ext math phags-pa symbols",
    "v": "regular"
  },
  {
    "f": "Playwrite IE",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Zanabazar Square",
    "c": "sans-serif",
    "s": "latin latin-ext zanabazar-square",
    "v": "regular"
  },
  {
    "f": "Noto Sans Deseret",
    "c": "sans-serif",
    "s": "deseret latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Ponnala",
    "c": "display",
    "s": "latin telugu",
    "v": "regular"
  },
  {
    "f": "Noto Sans Hanifi Rohingya",
    "c": "sans-serif",
    "s": "hanifi-rohingya latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Tirra",
    "c": "sans-serif",
    "s": "latin latin-ext tifinagh",
    "v": "regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Elymaic",
    "c": "sans-serif",
    "s": "elymaic latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Old South Arabian",
    "c": "sans-serif",
    "s": "latin latin-ext old-south-arabian",
    "v": "regular"
  },
  {
    "f": "Noto Sans Buginese",
    "c": "sans-serif",
    "s": "buginese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Kanchenjunga",
    "c": "sans-serif",
    "s": "kirat-rai latin",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Rejang",
    "c": "sans-serif",
    "s": "latin latin-ext rejang",
    "v": "regular"
  },
  {
    "f": "Bitcount Grid Single Ink",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Vai",
    "c": "sans-serif",
    "s": "latin latin-ext vai",
    "v": "regular"
  },
  {
    "f": "Bitcount Single",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Cossette Texte",
    "c": "sans-serif",
    "s": "latin latin-ext",
    "v": "regular 700"
  },
  {
    "f": "Noto Sans Runic",
    "c": "sans-serif",
    "s": "latin latin-ext runic",
    "v": "regular"
  },
  {
    "f": "Noto Sans Syriac Western",
    "c": "sans-serif",
    "s": "latin latin-ext syriac",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Jersey 15 Charted",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Inscriptional Parthian",
    "c": "sans-serif",
    "s": "inscriptional-parthian latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Micro 5 Charted",
    "c": "display",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Noto Sans NKo",
    "c": "sans-serif",
    "s": "latin latin-ext nko",
    "v": "regular"
  },
  {
    "f": "Playwrite SK",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Pochaevsk",
    "c": "display",
    "s": "cyrillic cyrillic-ext latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Linear B",
    "c": "sans-serif",
    "s": "latin latin-ext linear-b",
    "v": "regular"
  },
  {
    "f": "Noto Sans Sunuwar",
    "c": "sans-serif",
    "s": "latin latin-ext sunuwar",
    "v": "regular"
  },
  {
    "f": "Jersey 25 Charted",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Chakma",
    "c": "sans-serif",
    "s": "chakma latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Grantha",
    "c": "sans-serif",
    "s": "grantha latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite ID",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Mayan Numerals",
    "c": "sans-serif",
    "s": "latin latin-ext mayan-numerals",
    "v": "regular"
  },
  {
    "f": "Noto Sans Kawi",
    "c": "sans-serif",
    "s": "kawi latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Bassa Vah",
    "c": "sans-serif",
    "s": "bassa-vah latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Playwrite US Trad Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Tamil Supplement",
    "c": "sans-serif",
    "s": "latin latin-ext tamil-supplement",
    "v": "regular"
  },
  {
    "f": "Noto Sans Mandaic",
    "c": "sans-serif",
    "s": "latin latin-ext mandaic",
    "v": "regular"
  },
  {
    "f": "Bitcount Prop Double",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Playwrite DE Grund Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite ES Deco",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Psalter Pahlavi",
    "c": "sans-serif",
    "s": "latin latin-ext psalter-pahlavi",
    "v": "regular"
  },
  {
    "f": "Noto Sans Nabataean",
    "c": "sans-serif",
    "s": "latin latin-ext nabataean",
    "v": "regular"
  },
  {
    "f": "Noto Sans Limbu",
    "c": "sans-serif",
    "s": "latin latin-ext limbu",
    "v": "regular"
  },
  {
    "f": "Noto Sans Old Permic",
    "c": "sans-serif",
    "s": "cyrillic-ext latin latin-ext old-permic",
    "v": "regular"
  },
  {
    "f": "Bitcount Ink",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Noto Sans Tirhuta",
    "c": "sans-serif",
    "s": "latin latin-ext tirhuta",
    "v": "regular"
  },
  {
    "f": "Playwrite DE VA",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Saurashtra",
    "c": "sans-serif",
    "s": "latin latin-ext saurashtra",
    "v": "regular"
  },
  {
    "f": "Playwrite TZ",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Serif Dives Akuru",
    "c": "serif",
    "s": "dives-akuru latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Old Turkic",
    "c": "sans-serif",
    "s": "latin latin-ext old-turkic",
    "v": "regular"
  },
  {
    "f": "Noto Sans Cypriot",
    "c": "sans-serif",
    "s": "cypriot latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Mende Kikakui",
    "c": "sans-serif",
    "s": "latin latin-ext mende-kikakui",
    "v": "regular"
  },
  {
    "f": "Noto Sans Masaram Gondi",
    "c": "sans-serif",
    "s": "latin latin-ext masaram-gondi",
    "v": "regular"
  },
  {
    "f": "Noto Sans Modi",
    "c": "sans-serif",
    "s": "latin latin-ext modi",
    "v": "regular"
  },
  {
    "f": "Noto Sans Kaithi",
    "c": "sans-serif",
    "s": "kaithi latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Yuji Hentaigana Akebono",
    "c": "handwriting",
    "s": "japanese latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Hatran",
    "c": "sans-serif",
    "s": "hatran latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans SignWriting",
    "c": "sans-serif",
    "s": "latin latin-ext signwriting",
    "v": "regular"
  },
  {
    "f": "Noto Sans Ugaritic",
    "c": "sans-serif",
    "s": "latin latin-ext ugaritic",
    "v": "regular"
  },
  {
    "f": "Noto Sans Kayah Li",
    "c": "sans-serif",
    "s": "kayah-li latin latin-ext",
    "v": "regular 500 600 700"
  },
  {
    "f": "Noto Sans Khudawadi",
    "c": "sans-serif",
    "s": "khudawadi latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Noto Sans Soyombo",
    "c": "sans-serif",
    "s": "latin latin-ext soyombo",
    "v": "regular"
  },
  {
    "f": "Playwrite PL Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Bitcount Grid Double Ink",
    "c": "display",
    "s": "latin latin-ext",
    "v": "100 200 300 regular 500 600 700 800 900"
  },
  {
    "f": "Playwrite PT Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Lepcha",
    "c": "sans-serif",
    "s": "latin latin-ext lepcha",
    "v": "regular"
  },
  {
    "f": "Noto Sans Old Sogdian",
    "c": "sans-serif",
    "s": "latin latin-ext old-sogdian",
    "v": "regular"
  },
  {
    "f": "Jersey 10 Charted",
    "c": "display",
    "s": "latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite IT Trad",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Yarndings 20",
    "c": "display",
    "s": "latin math symbols",
    "v": "regular"
  },
  {
    "f": "Noto Sans Chorasmian",
    "c": "sans-serif",
    "s": "chorasmian latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Playwrite PE Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Pau Cin Hau",
    "c": "sans-serif",
    "s": "latin latin-ext pau-cin-hau",
    "v": "regular"
  },
  {
    "f": "Yarndings 12",
    "c": "display",
    "s": "latin math symbols",
    "v": "regular"
  },
  {
    "f": "Noto Sans Ogham",
    "c": "sans-serif",
    "s": "latin latin-ext ogham",
    "v": "regular"
  },
  {
    "f": "Playwrite FR Trad",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Nushu",
    "c": "sans-serif",
    "s": "latin latin-ext nushu",
    "v": "regular"
  },
  {
    "f": "Jacquarda Bastarda 9 Charted",
    "c": "display",
    "s": "latin latin-ext math symbols",
    "v": "regular"
  },
  {
    "f": "Noto Sans Manichaean",
    "c": "sans-serif",
    "s": "latin latin-ext manichaean",
    "v": "regular"
  },
  {
    "f": "Noto Sans Phoenician",
    "c": "sans-serif",
    "s": "latin latin-ext phoenician",
    "v": "regular"
  },
  {
    "f": "Noto Sans Meroitic",
    "c": "sans-serif",
    "s": "latin latin-ext meroitic meroitic-cursive meroitic-hieroglyphs",
    "v": "regular"
  },
  {
    "f": "Playwrite BR",
    "c": "handwriting",
    "s": "latin",
    "v": "100 200 300 regular"
  },
  {
    "f": "Noto Sans Siddham",
    "c": "sans-serif",
    "s": "latin latin-ext siddham",
    "v": "regular"
  },
  {
    "f": "Playwrite NL Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Noto Sans Kharoshthi",
    "c": "sans-serif",
    "s": "kharoshthi latin latin-ext",
    "v": "regular"
  },
  {
    "f": "Playwrite TZ Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite NZ Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Yarndings 12 Charted",
    "c": "display",
    "s": "latin math symbols",
    "v": "regular"
  },
  {
    "f": "Noto Sans Lycian",
    "c": "sans-serif",
    "s": "lycian",
    "v": "regular"
  },
  {
    "f": "Playwrite BE WAL Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Yarndings 20 Charted",
    "c": "display",
    "s": "latin math symbols",
    "v": "regular"
  },
  {
    "f": "Playwrite GB J Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Playwrite AU VIC Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite IE Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite DE VA Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite US Modern Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite ES Deco Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite FR Moderne Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite IT Moderna Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite FR Trad Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite IT Trad Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite BR Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite ZA Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite CU Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite DE LA Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite CL Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite ID Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite DK Loopet Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite HR Lijeva Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite DK Uloopet Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite NG Modern Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite GB S Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Playwrite AU SA Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite AU QLD Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite ES Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite AU TAS Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite AT Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular italic"
  },
  {
    "f": "Playwrite HR Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite IN Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite HU Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite IS Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite BE VLG Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite AR Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite DE SAS Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite RO Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite CA Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite NO Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite SK Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite CZ Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  },
  {
    "f": "Playwrite AU NSW Guides",
    "c": "handwriting",
    "s": "latin",
    "v": "regular"
  }
];