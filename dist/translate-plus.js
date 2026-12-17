// @description Translates messages from the message menu or a chat bar button, or every message in selected channels, and your own before they are sent, using Kagi or Google
// @version 0.4.0
// @author amaanq, Ven, AshtonMemer, koish1
// @permissions gateway http discord-write
(() => {
  // src/languages.ts
  var GOOGLE_LANGUAGES = [
    [
      "auto",
      "Detect language"
    ],
    [
      "af",
      "Afrikaans"
    ],
    [
      "sq",
      "Albanian"
    ],
    [
      "am",
      "Amharic"
    ],
    [
      "ar",
      "Arabic"
    ],
    [
      "hy",
      "Armenian"
    ],
    [
      "as",
      "Assamese"
    ],
    [
      "ay",
      "Aymara"
    ],
    [
      "az",
      "Azerbaijani"
    ],
    [
      "bm",
      "Bambara"
    ],
    [
      "eu",
      "Basque"
    ],
    [
      "be",
      "Belarusian"
    ],
    [
      "bn",
      "Bengali"
    ],
    [
      "bho",
      "Bhojpuri"
    ],
    [
      "bs",
      "Bosnian"
    ],
    [
      "bg",
      "Bulgarian"
    ],
    [
      "ca",
      "Catalan"
    ],
    [
      "ceb",
      "Cebuano"
    ],
    [
      "ny",
      "Chichewa"
    ],
    [
      "zh-CN",
      "Chinese (Simplified)"
    ],
    [
      "zh-TW",
      "Chinese (Traditional)"
    ],
    [
      "co",
      "Corsican"
    ],
    [
      "hr",
      "Croatian"
    ],
    [
      "cs",
      "Czech"
    ],
    [
      "da",
      "Danish"
    ],
    [
      "dv",
      "Dhivehi"
    ],
    [
      "doi",
      "Dogri"
    ],
    [
      "nl",
      "Dutch"
    ],
    [
      "en",
      "English"
    ],
    [
      "eo",
      "Esperanto"
    ],
    [
      "et",
      "Estonian"
    ],
    [
      "ee",
      "Ewe"
    ],
    [
      "tl",
      "Filipino"
    ],
    [
      "fi",
      "Finnish"
    ],
    [
      "fr",
      "French"
    ],
    [
      "fy",
      "Frisian"
    ],
    [
      "gl",
      "Galician"
    ],
    [
      "ka",
      "Georgian"
    ],
    [
      "de",
      "German"
    ],
    [
      "el",
      "Greek"
    ],
    [
      "gn",
      "Guarani"
    ],
    [
      "gu",
      "Gujarati"
    ],
    [
      "ht",
      "Haitian Creole"
    ],
    [
      "ha",
      "Hausa"
    ],
    [
      "haw",
      "Hawaiian"
    ],
    [
      "iw",
      "Hebrew"
    ],
    [
      "hi",
      "Hindi"
    ],
    [
      "hmn",
      "Hmong"
    ],
    [
      "hu",
      "Hungarian"
    ],
    [
      "is",
      "Icelandic"
    ],
    [
      "ig",
      "Igbo"
    ],
    [
      "ilo",
      "Ilocano"
    ],
    [
      "id",
      "Indonesian"
    ],
    [
      "ga",
      "Irish"
    ],
    [
      "it",
      "Italian"
    ],
    [
      "ja",
      "Japanese"
    ],
    [
      "jw",
      "Javanese"
    ],
    [
      "kn",
      "Kannada"
    ],
    [
      "kk",
      "Kazakh"
    ],
    [
      "km",
      "Khmer"
    ],
    [
      "rw",
      "Kinyarwanda"
    ],
    [
      "gom",
      "Konkani"
    ],
    [
      "ko",
      "Korean"
    ],
    [
      "kri",
      "Krio"
    ],
    [
      "ku",
      "Kurdish (Kurmanji)"
    ],
    [
      "ckb",
      "Kurdish (Sorani)"
    ],
    [
      "ky",
      "Kyrgyz"
    ],
    [
      "lo",
      "Lao"
    ],
    [
      "la",
      "Latin"
    ],
    [
      "lv",
      "Latvian"
    ],
    [
      "ln",
      "Lingala"
    ],
    [
      "lt",
      "Lithuanian"
    ],
    [
      "lg",
      "Luganda"
    ],
    [
      "lb",
      "Luxembourgish"
    ],
    [
      "mk",
      "Macedonian"
    ],
    [
      "mai",
      "Maithili"
    ],
    [
      "mg",
      "Malagasy"
    ],
    [
      "ms",
      "Malay"
    ],
    [
      "ml",
      "Malayalam"
    ],
    [
      "mt",
      "Maltese"
    ],
    [
      "mi",
      "Maori"
    ],
    [
      "mr",
      "Marathi"
    ],
    [
      "mni-Mtei",
      "Meiteilon (Manipuri)"
    ],
    [
      "lus",
      "Mizo"
    ],
    [
      "mn",
      "Mongolian"
    ],
    [
      "my",
      "Myanmar (Burmese)"
    ],
    [
      "ne",
      "Nepali"
    ],
    [
      "no",
      "Norwegian"
    ],
    [
      "or",
      "Odia (Oriya)"
    ],
    [
      "om",
      "Oromo"
    ],
    [
      "ps",
      "Pashto"
    ],
    [
      "fa",
      "Persian"
    ],
    [
      "pl",
      "Polish"
    ],
    [
      "pt",
      "Portuguese"
    ],
    [
      "pa",
      "Punjabi"
    ],
    [
      "qu",
      "Quechua"
    ],
    [
      "ro",
      "Romanian"
    ],
    [
      "ru",
      "Russian"
    ],
    [
      "sm",
      "Samoan"
    ],
    [
      "sa",
      "Sanskrit"
    ],
    [
      "gd",
      "Scots Gaelic"
    ],
    [
      "nso",
      "Sepedi"
    ],
    [
      "sr",
      "Serbian"
    ],
    [
      "st",
      "Sesotho"
    ],
    [
      "sn",
      "Shona"
    ],
    [
      "sd",
      "Sindhi"
    ],
    [
      "si",
      "Sinhala"
    ],
    [
      "sk",
      "Slovak"
    ],
    [
      "sl",
      "Slovenian"
    ],
    [
      "so",
      "Somali"
    ],
    [
      "es",
      "Spanish"
    ],
    [
      "su",
      "Sundanese"
    ],
    [
      "sw",
      "Swahili"
    ],
    [
      "sv",
      "Swedish"
    ],
    [
      "tg",
      "Tajik"
    ],
    [
      "ta",
      "Tamil"
    ],
    [
      "tt",
      "Tatar"
    ],
    [
      "te",
      "Telugu"
    ],
    [
      "th",
      "Thai"
    ],
    [
      "ti",
      "Tigrinya"
    ],
    [
      "ts",
      "Tsonga"
    ],
    [
      "tr",
      "Turkish"
    ],
    [
      "tk",
      "Turkmen"
    ],
    [
      "ak",
      "Twi"
    ],
    [
      "uk",
      "Ukrainian"
    ],
    [
      "ur",
      "Urdu"
    ],
    [
      "ug",
      "Uyghur"
    ],
    [
      "uz",
      "Uzbek"
    ],
    [
      "vi",
      "Vietnamese"
    ],
    [
      "cy",
      "Welsh"
    ],
    [
      "xh",
      "Xhosa"
    ],
    [
      "yi",
      "Yiddish"
    ],
    [
      "yo",
      "Yoruba"
    ],
    [
      "zu",
      "Zulu"
    ]
  ];
  var KAGI_LANGUAGES = [
    [
      "auto",
      "Detect language"
    ],
    [
      "en",
      "English"
    ],
    [
      "om",
      "(Afan)/Oromoor/Oriya"
    ],
    [
      "ab",
      "Abkhazian"
    ],
    [
      "ace",
      "Acehnese"
    ],
    [
      "ach",
      "Acholi"
    ],
    [
      "aa",
      "Afar"
    ],
    [
      "af",
      "Afrikaans"
    ],
    [
      "ak",
      "Akan"
    ],
    [
      "sq",
      "Albanian"
    ],
    [
      "alz",
      "Alur"
    ],
    [
      "am",
      "Amharic"
    ],
    [
      "ar",
      "Arabic"
    ],
    [
      "an",
      "Aragonese"
    ],
    [
      "hy",
      "Armenian"
    ],
    [
      "as",
      "Assamese"
    ],
    [
      "av",
      "Avaric"
    ],
    [
      "ae",
      "Avestan"
    ],
    [
      "ava",
      "Awadhi"
    ],
    [
      "ay",
      "Aymara"
    ],
    [
      "az",
      "Azerbaijani"
    ],
    [
      "ban",
      "Balinese"
    ],
    [
      "bal",
      "Baluchi"
    ],
    [
      "bm",
      "Bambara"
    ],
    [
      "bci",
      "Baoul\xE9"
    ],
    [
      "ba",
      "Bashkir"
    ],
    [
      "eu",
      "Basque"
    ],
    [
      "btk",
      "Batak"
    ],
    [
      "bar",
      "Bavarian"
    ],
    [
      "be",
      "Belarusian"
    ],
    [
      "bem",
      "Bemba"
    ],
    [
      "bn",
      "Bengali"
    ],
    [
      "bew",
      "Betawi"
    ],
    [
      "bho",
      "Bhojpuri"
    ],
    [
      "dz",
      "Bhutani"
    ],
    [
      "bh",
      "Bihari"
    ],
    [
      "bcl",
      "Bikol"
    ],
    [
      "bi",
      "Bislama"
    ],
    [
      "bs",
      "Bosnian"
    ],
    [
      "br",
      "Breton"
    ],
    [
      "bg",
      "Bulgarian"
    ],
    [
      "my",
      "Burmese"
    ],
    [
      "bua",
      "Buryat"
    ],
    [
      "km",
      "Cambodian"
    ],
    [
      "yue",
      "Cantonese"
    ],
    [
      "ca",
      "Catalan"
    ],
    [
      "ceb",
      "Cebuano"
    ],
    [
      "ch",
      "Chamorro"
    ],
    [
      "ce",
      "Chechen"
    ],
    [
      "chr",
      "Cherokee"
    ],
    [
      "ny",
      "Chichewa"
    ],
    [
      "zh_cn",
      "Chinese (Simplified)"
    ],
    [
      "zh_tw",
      "Chinese (Traditional)"
    ],
    [
      "cu",
      "Church Slavonic"
    ],
    [
      "chk",
      "Chuukese"
    ],
    [
      "cv",
      "Chuvash"
    ],
    [
      "kw",
      "Cornish"
    ],
    [
      "co",
      "Corsican"
    ],
    [
      "cr",
      "Cree"
    ],
    [
      "crh",
      "Crimean Tatar"
    ],
    [
      "hr",
      "Croatian"
    ],
    [
      "cs",
      "Czech"
    ],
    [
      "da",
      "Danish"
    ],
    [
      "din",
      "Dinka"
    ],
    [
      "div",
      "Divehi"
    ],
    [
      "doi",
      "Dogri"
    ],
    [
      "dov",
      "Dombe"
    ],
    [
      "nl",
      "Dutch"
    ],
    [
      "dyu",
      "Dyula"
    ],
    [
      "en_gb",
      "English (UK)"
    ],
    [
      "en_us",
      "English (US)"
    ],
    [
      "eo",
      "Esperanto"
    ],
    [
      "et",
      "Estonian"
    ],
    [
      "ee",
      "Ewe"
    ],
    [
      "fo",
      "Faroese"
    ],
    [
      "fj",
      "Fiji"
    ],
    [
      "fil",
      "Filipino"
    ],
    [
      "fi",
      "Finnish"
    ],
    [
      "fon",
      "Fon"
    ],
    [
      "fr",
      "French"
    ],
    [
      "fy",
      "Frisian"
    ],
    [
      "fur",
      "Friulian"
    ],
    [
      "ff",
      "Fulah"
    ],
    [
      "gaa",
      "Ga"
    ],
    [
      "gl",
      "Galician"
    ],
    [
      "lg",
      "Ganda"
    ],
    [
      "ka",
      "Georgian"
    ],
    [
      "de",
      "German"
    ],
    [
      "hac",
      "Gorani (Hawrami)"
    ],
    [
      "el",
      "Greek"
    ],
    [
      "kl",
      "Greenlandic"
    ],
    [
      "gn",
      "Guarani"
    ],
    [
      "gu",
      "Gujarati"
    ],
    [
      "ht",
      "Haitian"
    ],
    [
      "ha",
      "Hausa"
    ],
    [
      "haw",
      "Hawaiian"
    ],
    [
      "he",
      "Hebrew"
    ],
    [
      "hz",
      "Herero"
    ],
    [
      "hil",
      "Hiligaynon"
    ],
    [
      "hi",
      "Hindi"
    ],
    [
      "ho",
      "Hiri Motu"
    ],
    [
      "hu",
      "Hungarian"
    ],
    [
      "hrx",
      "Hunsrik"
    ],
    [
      "iba",
      "Iban"
    ],
    [
      "is",
      "Icelandic"
    ],
    [
      "io",
      "Ido"
    ],
    [
      "ig",
      "Igbo"
    ],
    [
      "ilo",
      "Ilocano"
    ],
    [
      "id",
      "Indonesian"
    ],
    [
      "ia",
      "Interlingua"
    ],
    [
      "ie",
      "Interlingue"
    ],
    [
      "iu",
      "Inuktitut"
    ],
    [
      "ik",
      "Inupiak"
    ],
    [
      "ga",
      "Irish Gaelic"
    ],
    [
      "it",
      "Italian"
    ],
    [
      "jam",
      "Jamaican Patois"
    ],
    [
      "ja",
      "Japanese"
    ],
    [
      "jv",
      "Javanese"
    ],
    [
      "cpe",
      "Jingpo"
    ],
    [
      "kn",
      "Kannada"
    ],
    [
      "kr",
      "Kanuri"
    ],
    [
      "ks",
      "Kashmiri"
    ],
    [
      "kk",
      "Kazakh"
    ],
    [
      "kha",
      "Khasi"
    ],
    [
      "ki",
      "Kikuyu"
    ],
    [
      "rw",
      "Kinyarwanda"
    ],
    [
      "ky",
      "Kirghiz"
    ],
    [
      "rn",
      "Kirundi"
    ],
    [
      "ktu",
      "Kituba"
    ],
    [
      "kv",
      "Komi"
    ],
    [
      "kg",
      "Kongo"
    ],
    [
      "kok",
      "Konkani"
    ],
    [
      "ko",
      "Korean"
    ],
    [
      "kj",
      "Kuanyama"
    ],
    [
      "ku",
      "Kurdish (Kurmanji)"
    ],
    [
      "ckb",
      "Kurdish (Sorani)"
    ],
    [
      "sdh",
      "Kurdish (Xwarin)"
    ],
    [
      "lo",
      "Laothian"
    ],
    [
      "ltg",
      "Latgalian"
    ],
    [
      "la",
      "Latin"
    ],
    [
      "lv",
      "Latvian"
    ],
    [
      "lij",
      "Ligurian"
    ],
    [
      "li",
      "Limburgan"
    ],
    [
      "lim",
      "Limburgish"
    ],
    [
      "ln",
      "Lingala"
    ],
    [
      "lt",
      "Lithuanian"
    ],
    [
      "lmo",
      "Lombard"
    ],
    [
      "lu",
      "Luba_Katanga"
    ],
    [
      "luo",
      "Luo"
    ],
    [
      "lb",
      "Luxembourgish"
    ],
    [
      "mk",
      "Macedonian"
    ],
    [
      "mad",
      "Madurese"
    ],
    [
      "mai",
      "Maithili"
    ],
    [
      "mak",
      "Makassar"
    ],
    [
      "mg",
      "Malagasy"
    ],
    [
      "ms",
      "Malay"
    ],
    [
      "ml",
      "Malayalam"
    ],
    [
      "mt",
      "Maltese"
    ],
    [
      "gv",
      "Manx Gaelic"
    ],
    [
      "mi",
      "Maori"
    ],
    [
      "mr",
      "Marathi"
    ],
    [
      "mh",
      "Marshallese"
    ],
    [
      "mwr",
      "Marwadi"
    ],
    [
      "mo",
      "Moldavian"
    ],
    [
      "mn",
      "Mongolian"
    ],
    [
      "cnr",
      "Montenegrin"
    ],
    [
      "nqo",
      "NKo"
    ],
    [
      "nhe",
      "Nahuatl"
    ],
    [
      "na",
      "Nauru"
    ],
    [
      "nv",
      "Navajo"
    ],
    [
      "ndc",
      "Ndau"
    ],
    [
      "ng",
      "Ndonga"
    ],
    [
      "new",
      "Nepalbhasa"
    ],
    [
      "ne",
      "Nepali"
    ],
    [
      "nd",
      "North Ndebele"
    ],
    [
      "se",
      "Northern Sami"
    ],
    [
      "ns",
      "Northern Sotho"
    ],
    [
      "no",
      "Norwegian"
    ],
    [
      "nb",
      "Norwegian (Bokm\xE5l)"
    ],
    [
      "nn",
      "Norwegian (Nynorsk)"
    ],
    [
      "nus",
      "Nuer"
    ],
    [
      "oc",
      "Occitan"
    ],
    [
      "oj",
      "Ojibwa"
    ],
    [
      "or",
      "Oriya"
    ],
    [
      "os",
      "Ossetian"
    ],
    [
      "pi",
      "Pali"
    ],
    [
      "pag",
      "Pangasinan"
    ],
    [
      "pap",
      "Papiamento"
    ],
    [
      "ps",
      "Pashto/Pushto"
    ],
    [
      "fa",
      "Persian"
    ],
    [
      "pl",
      "Polish"
    ],
    [
      "pt_br",
      "Portuguese (Brazil)"
    ],
    [
      "pt_pt",
      "Portuguese (Portugal)"
    ],
    [
      "pa",
      "Punjabi"
    ],
    [
      "qu",
      "Quechua"
    ],
    [
      "kek",
      "Q\u02BCeqchi\u02BC"
    ],
    [
      "rm",
      "Rhaeto_Romanic"
    ],
    [
      "rom",
      "Romani"
    ],
    [
      "ro",
      "Romanian"
    ],
    [
      "ru",
      "Russian"
    ],
    [
      "sm",
      "Samoan"
    ],
    [
      "sg",
      "Sangro"
    ],
    [
      "sa",
      "Sanskrit"
    ],
    [
      "sat",
      "Santali"
    ],
    [
      "sc",
      "Sardinian"
    ],
    [
      "sco",
      "Scots"
    ],
    [
      "gd",
      "Scottish Gaelic"
    ],
    [
      "sr",
      "Serbian"
    ],
    [
      "sh",
      "Serbo_Croatian"
    ],
    [
      "st",
      "Sesotho"
    ],
    [
      "seto",
      "Seto"
    ],
    [
      "shn",
      "Shan"
    ],
    [
      "sn",
      "Shona"
    ],
    [
      "ii",
      "Sichuan Yi"
    ],
    [
      "scn",
      "Sicilian"
    ],
    [
      "szl",
      "Silesian"
    ],
    [
      "sd",
      "Sindhi"
    ],
    [
      "si",
      "Sinhalese"
    ],
    [
      "ss",
      "Siswati"
    ],
    [
      "sk",
      "Slovak"
    ],
    [
      "sl",
      "Slovenian"
    ],
    [
      "so",
      "Somali"
    ],
    [
      "sb",
      "Sorbian"
    ],
    [
      "nr",
      "South Ndebele"
    ],
    [
      "sma",
      "Southern Sami"
    ],
    [
      "es",
      "Spanish"
    ],
    [
      "su",
      "Sundanese"
    ],
    [
      "sus",
      "Susu"
    ],
    [
      "sx",
      "Sutu"
    ],
    [
      "sw",
      "Swahili"
    ],
    [
      "sv",
      "Swedish"
    ],
    [
      "gsw",
      "Swiss German"
    ],
    [
      "syr",
      "Syriac"
    ],
    [
      "tl",
      "Tagalog"
    ],
    [
      "ty",
      "Tahitian"
    ],
    [
      "tg",
      "Tajik"
    ],
    [
      "ta",
      "Tamil"
    ],
    [
      "tt",
      "Tatar"
    ],
    [
      "te",
      "Telugu"
    ],
    [
      "tet",
      "Tetum"
    ],
    [
      "th",
      "Thai"
    ],
    [
      "bo",
      "Tibetan"
    ],
    [
      "ti",
      "Tigrinya"
    ],
    [
      "tiv",
      "Tiv"
    ],
    [
      "tpi",
      "Tok Pisin"
    ],
    [
      "to",
      "Tonga"
    ],
    [
      "ts",
      "Tsonga"
    ],
    [
      "tn",
      "Tswana"
    ],
    [
      "tum",
      "Tumbuka"
    ],
    [
      "tr",
      "Turkish"
    ],
    [
      "tk",
      "Turkmen"
    ],
    [
      "tyv",
      "Tuvan"
    ],
    [
      "tw",
      "Twi"
    ],
    [
      "udm",
      "Udmurt"
    ],
    [
      "ug",
      "Uighur"
    ],
    [
      "uk",
      "Ukrainian"
    ],
    [
      "ur",
      "Urdu"
    ],
    [
      "uz",
      "Uzbek"
    ],
    [
      "ve",
      "Venda"
    ],
    [
      "vec",
      "Venetian"
    ],
    [
      "vi",
      "Vietnamese"
    ],
    [
      "vo",
      "Volapuk"
    ],
    [
      "vro",
      "V\xF5ro"
    ],
    [
      "wa",
      "Walloon"
    ],
    [
      "war",
      "Waray"
    ],
    [
      "cy",
      "Welsh"
    ],
    [
      "wo",
      "Wolof"
    ],
    [
      "xh",
      "Xhosa"
    ],
    [
      "sah",
      "Yakut"
    ],
    [
      "yi",
      "Yiddish"
    ],
    [
      "yo",
      "Yoruba"
    ],
    [
      "yua",
      "Yucatec Maya"
    ],
    [
      "zap",
      "Zapotec"
    ],
    [
      "diq",
      "Zazaki"
    ],
    [
      "za",
      "Zhuang"
    ],
    [
      "zu",
      "Zulu"
    ]
  ];
  var KAGI_TO_GOOGLE = {
    zh_cn: "zh-CN",
    zh_tw: "zh-TW",
    en_us: "en",
    en_gb: "en",
    pt_br: "pt",
    pt_pt: "pt",
    he: "iw",
    jv: "jw",
    fil: "tl",
    div: "dv",
    kok: "gom",
    nb: "no",
    nn: "no"
  };
  var SETTINGS_INPUT_OPTIONS = GOOGLE_LANGUAGES.map(([value, label]) => ({
    value,
    label
  }));
  var SETTINGS_OUTPUT_OPTIONS = GOOGLE_LANGUAGES.slice(1).map(([value, label]) => ({
    value,
    label
  }));
  var SETTINGS_INPUT_CODES = new Set(SETTINGS_INPUT_OPTIONS.map((o) => o.value));
  var SETTINGS_OUTPUT_CODES = new Set(SETTINGS_OUTPUT_OPTIONS.map((o) => o.value));
  function languagesFor(service) {
    return service === "google" ? GOOGLE_LANGUAGES : KAGI_LANGUAGES;
  }
  function baseLanguage(code) {
    return code.split(/[-_]/)[0].toLowerCase();
  }
  function googleCode(code) {
    return KAGI_TO_GOOGLE[code] ?? code;
  }
  function knownLanguageName(code) {
    if (!code || code === "auto") {
      return null;
    }
    const lower = code.toLowerCase();
    for (const [entry, name] of GOOGLE_LANGUAGES) {
      if (entry.toLowerCase() === lower) return name;
    }
    for (const [entry, name] of KAGI_LANGUAGES) {
      if (entry.toLowerCase() === lower) return name;
    }
    return null;
  }
  function filterLanguages(slice, current, query) {
    const q = query.trim().toLowerCase();
    if (!q) return slice;
    return slice.filter(([code, label]) => code === current || code === "auto" || label.toLowerCase().includes(q) || code.toLowerCase().includes(q));
  }

  // src/translate.ts
  var GOOGLE_KEY = "AIzaSyDLEeFI5OtFBwYBIoK_jj5m32rZK5CkCXA";
  var cachedLanguageNames = null;
  async function fetchLanguageNames() {
    if (cachedLanguageNames) {
      return cachedLanguageNames;
    }
    try {
      const res = await phoenix.fetch(`https://translate-pa.googleapis.com/v1/supportedLanguages?client=gtx&display_language=en&key=${GOOGLE_KEY}`);
      if (res.status !== 200) return {};
      const parsed = res.json();
      const map = {};
      if (parsed && Array.isArray(parsed.sourceLanguages)) {
        for (const entry of parsed.sourceLanguages) {
          if (entry && entry.language && entry.name) {
            map[entry.language] = entry.name;
          }
        }
      }
      cachedLanguageNames = map;
      return map;
    } catch {
      return {};
    }
  }
  async function languageName(code) {
    const known = knownLanguageName(code);
    if (known) return known;
    if (!code) return "";
    const map = await fetchLanguageNames();
    return map[code] ?? code;
  }
  async function translateGoogle(text, source, target, needLabel) {
    const query = [
      [
        "params.client",
        "gtx"
      ],
      [
        "dataTypes",
        "TRANSLATION"
      ],
      [
        "key",
        GOOGLE_KEY
      ],
      [
        "query.sourceLanguage",
        source
      ],
      [
        "query.targetLanguage",
        target
      ],
      [
        "query.text",
        text
      ]
    ].map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
    const res = await phoenix.fetch(`https://translate-pa.googleapis.com/v1/translate?${query}`);
    if (res.status !== 200) {
      throw new Error(`Google answered ${res.status}`);
    }
    let parsed;
    try {
      parsed = res.json();
    } catch {
      throw new Error("Google answered something that is not JSON");
    }
    if (!parsed || typeof parsed.translation !== "string") {
      throw new Error("Google answered something that is not JSON");
    }
    const from = typeof parsed.sourceLanguage === "string" ? parsed.sourceLanguage : "";
    const label = needLabel ? await languageName(from) : "";
    return {
      text: parsed.translation,
      from,
      label
    };
  }
  async function translateKagi(token, best, text, source, target, needLabel) {
    const res = await phoenix.fetch(`https://translate.kagi.com/api/translate?token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text,
        source_lang: source,
        target_lang: target,
        skip_definition: true,
        model: best ? "best" : "standard"
      })
    });
    if (res.status === 429) {
      phoenix.log.warn("Kagi quota exceeded, using Google");
      return translateGoogle(text, googleCode(source), googleCode(target), needLabel);
    }
    if (res.status === 401 || res.status === 403) {
      throw new Error("Kagi rejected the session token");
    }
    if (res.status !== 200) {
      const snippet = String(res.text() || "").trim();
      if (snippet) {
        phoenix.log.warn(`Kagi answered ${res.status}: ${snippet}`);
      }
      throw new Error(`Kagi answered ${res.status}`);
    }
    let parsed;
    try {
      parsed = res.json();
    } catch {
      throw new Error("Kagi answered something that is not JSON");
    }
    if (!parsed || typeof parsed.translation !== "string") {
      throw new Error("Kagi answered something that is not JSON");
    }
    let from = "";
    let label = "";
    if (parsed.detected_language) {
      from = parsed.detected_language.iso ?? "";
      label = parsed.detected_language.label ?? "";
    } else if (source !== "auto") {
      from = source;
      label = needLabel ? await languageName(from) : "";
    }
    return {
      text: parsed.translation,
      from,
      label
    };
  }
  async function translateText(service, kagiToken, text, source, target, needLabel) {
    if (service === "google") {
      return translateGoogle(text, source, target, needLabel);
    }
    const token = kagiToken.trim();
    if (!token) {
      phoenix.log.warn("Kagi is selected without a session token, using Google");
      return translateGoogle(text, googleCode(source), googleCode(target), needLabel);
    }
    return translateKagi(token, service === "kagi-best", text, source, target, needLabel);
  }

  // src/index.ts
  var MAX_NOTES = 512;
  var ON_TINT = 4280526170;
  var ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 96 960 960"><path fill="#000" d="m475 976 181-480h82l186 480h-87l-41-126H604l-47 126h-82Zm151-196h142l-70-194h-2l-70 194Zm-466 76-55-55 204-204q-38-44-67.5-88.5T190 416h87q17 33 37.5 62.5T361 539q45-47 75-97.5T487 336H40v-80h280v-80h80v80h280v80H567q-22 69-58.5 135.5T419 598l98 99-30 81-127-122-200 200Z"/></svg>';
  var LANGUAGES = [
    {
      key: "receivedInput",
      input: true,
      title: "Language incoming messages are translated from",
      fallback: () => "auto"
    },
    {
      key: "receivedOutput",
      input: false,
      title: "Language incoming messages are translated to",
      fallback: () => {
        const target = String(settings.target || "").trim();
        return target || "en";
      }
    },
    {
      key: "sentInput",
      input: true,
      title: "Language your messages are translated from",
      fallback: () => "auto"
    },
    {
      key: "sentOutput",
      input: false,
      title: "Language your messages are translated to",
      fallback: () => "en"
    }
  ];
  var isDesktop = () => phoenix.platform === "linux" || phoenix.platform === "windows" || phoenix.platform === "macos";
  var supportsPageControls = () => typeof phoenix.ui.showFloatingPanel === "function";
  var notes = /* @__PURE__ */ new Map();
  var button = null;
  var sendHook = null;
  var page = null;
  var panel = null;
  var filterQuery = "";
  var settings = phoenix.settings.define({
    channels: {
      type: "text",
      title: "Channels",
      description: "Channel IDs to translate, separated by commas",
      default: ""
    },
    target: {
      type: "text",
      title: "Target language",
      description: "Language code to translate into, like en or de, until one is picked in the Translate panel",
      default: "en",
      onChange(val) {
        phoenix.storage.delete("receivedOutput");
        const trimmed = val.trim();
        if (SETTINGS_OUTPUT_CODES.has(trimmed)) {
          settings.receivedOutput = trimmed;
        }
      }
    },
    service: {
      type: "select",
      title: "Service",
      default: "google",
      options: [
        {
          value: "google",
          label: "Google Translate"
        },
        {
          value: "kagi",
          label: "Kagi, standard quality"
        },
        {
          value: "kagi-best",
          label: "Kagi, best quality (about 10x the usage)"
        }
      ],
      onChange() {
        for (const lang of LANGUAGES) {
          phoenix.storage.delete(lang.key);
        }
      }
    },
    receivedInput: {
      type: "select",
      title: "Language incoming messages are translated from",
      default: "auto",
      options: SETTINGS_INPUT_OPTIONS,
      onChange(picked) {
        phoenix.storage.set("receivedInput", picked);
      }
    },
    receivedOutput: {
      type: "select",
      title: "Language incoming messages are translated to",
      default: "en",
      options: SETTINGS_OUTPUT_OPTIONS,
      onChange(picked) {
        phoenix.storage.set("receivedOutput", picked);
      }
    },
    sentInput: {
      type: "select",
      title: "Language your messages are translated from",
      default: "auto",
      options: SETTINGS_INPUT_OPTIONS,
      onChange(picked) {
        phoenix.storage.set("sentInput", picked);
      }
    },
    sentOutput: {
      type: "select",
      title: "Language your messages are translated to",
      default: "en",
      options: SETTINGS_OUTPUT_OPTIONS,
      onChange(picked) {
        phoenix.storage.set("sentOutput", picked);
      }
    },
    kagiToken: {
      type: "secret",
      title: "Kagi session token",
      description: "The token from the Session Link in kagi.com/settings/user_details",
      default: ""
    },
    showButton: {
      type: "switch",
      title: "Show the chat bar button",
      description: "A button beside the message box that opens the Translate panel. Desktop only",
      default: true,
      onChange() {
        syncButton();
      }
    },
    autoTranslate: {
      type: "switch",
      title: "Auto Translate",
      description: "Automatically translate your messages before sending. Desktop only",
      default: false,
      onChange(on) {
        syncAutoTranslate(on);
      }
    }
  });
  function currentService() {
    const s = settings.service;
    if (s === "kagi" || s === "kagi-best") return s;
    return "google";
  }
  function getSettingLanguage(key) {
    switch (key) {
      case "receivedInput":
        return settings.receivedInput;
      case "receivedOutput":
        return settings.receivedOutput;
      case "sentInput":
        return settings.sentInput;
      case "sentOutput":
        return settings.sentOutput;
    }
  }
  function setSettingLanguage(key, code) {
    switch (key) {
      case "receivedInput":
        settings.receivedInput = code;
        break;
      case "receivedOutput":
        settings.receivedOutput = code;
        break;
      case "sentInput":
        settings.sentInput = code;
        break;
      case "sentOutput":
        settings.sentOutput = code;
        break;
    }
  }
  function getLanguage(lang) {
    const saved = phoenix.storage.get(lang.key);
    if (typeof saved === "string" && saved.length > 0) {
      return saved;
    }
    const configured = getSettingLanguage(lang.key);
    if (configured.length > 0) {
      return configured;
    }
    return lang.fallback();
  }
  function setLanguage(lang, code) {
    phoenix.storage.set(lang.key, code);
    const allowed = lang.input ? SETTINGS_INPUT_CODES : SETTINGS_OUTPUT_CODES;
    if (allowed.has(code)) {
      setSettingLanguage(lang.key, code);
    }
  }
  var accessory = phoenix.ui.addMessageAccessory({
    placement: "content",
    priority: 0,
    render(ctx) {
      return notes.get(ctx.messageId) ?? null;
    }
  });
  function showUnder(messageId, text) {
    notes.delete(messageId);
    notes.set(messageId, text);
    while (notes.size > MAX_NOTES) {
      const oldest = notes.keys().next().value;
      if (oldest === void 0) break;
      notes.delete(oldest);
    }
    accessory.update?.(messageId);
  }
  function clearUnder(messageId) {
    if (notes.delete(messageId)) {
      accessory.update?.(messageId);
    }
  }
  function formatError(err) {
    if (err instanceof Error && err.message) return err.message;
    return String(err);
  }
  async function translateMessage(messageId, content, quiet) {
    const trimmed = String(content ?? "").trim();
    if (!trimmed) return;
    const source = getLanguage(LANGUAGES[0]);
    const target = getLanguage(LANGUAGES[1]);
    try {
      const result = await translateText(currentService(), settings.kagiToken, trimmed, source, target, true);
      if (baseLanguage(result.from) === baseLanguage(target) || result.text.trim() === trimmed) {
        if (!quiet) {
          const name = await languageName(baseLanguage(target));
          showUnder(messageId, `Already in ${name}`);
        }
        return;
      }
      showUnder(messageId, result.label ? `${result.text} (${result.label})` : result.text);
    } catch (err) {
      const message = formatError(err);
      if (!quiet) {
        showUnder(messageId, `Translation failed: ${message}`);
      } else {
        phoenix.log.warn(`translating ${messageId}: ${message}`);
      }
    }
  }
  async function pickLanguage(lang, slice) {
    try {
      const idx = await phoenix.ui.choose({
        title: lang.title,
        options: slice.map(([, label]) => label)
      });
      if (idx >= 0 && idx < slice.length) {
        setLanguage(lang, slice[idx][0]);
        openPanel();
      }
    } catch (err) {
      const message = formatError(err);
      phoenix.log.error(`choose failed: ${message}`);
      phoenix.ui.toast(`Language picker failed: ${message}`);
    }
  }
  function panelSections() {
    const table = languagesFor(currentService());
    if (supportsPageControls()) {
      const sections2 = [
        {
          type: "field",
          title: "Filter languages",
          value: filterQuery,
          onInput(text) {
            filterQuery = text;
            refreshPanel();
          }
        }
      ];
      for (const lang of LANGUAGES) {
        const slice = lang.input ? table : table.slice(1);
        const current = getLanguage(lang);
        const value = slice.some(([code]) => code === current) ? current : slice[0][0];
        const filtered = filterLanguages(slice, value, filterQuery);
        sections2.push({
          type: "select",
          title: lang.title,
          value,
          options: filtered.map(([code, label]) => ({
            value: code,
            label
          })),
          onChange(picked) {
            setLanguage(lang, picked);
            refreshPanel();
          }
        });
      }
      sections2.push({
        type: "switch",
        title: "Auto Translate",
        description: "Automatically translate your messages before sending",
        value: settings.autoTranslate,
        onToggle(on) {
          settings.autoTranslate = on;
          syncAutoTranslate(on);
          refreshPanel();
        }
      });
      return sections2;
    }
    const sections = [];
    for (const lang of LANGUAGES) {
      const slice = lang.input ? table : table.slice(1);
      const current = getLanguage(lang);
      const currentEntry = slice.find(([code]) => code === current) ?? slice[0];
      sections.push({
        type: "text",
        text: lang.title
      });
      sections.push({
        type: "buttons",
        buttons: [
          {
            label: currentEntry[1],
            onPress() {
              void pickLanguage(lang, slice);
            }
          }
        ]
      });
    }
    const autoOn = settings.autoTranslate;
    sections.push({
      type: "text",
      text: "Auto Translate"
    });
    sections.push({
      type: "buttons",
      buttons: [
        {
          label: autoOn ? "Auto Translate: On" : "Auto Translate: Off",
          onPress() {
            const next = !settings.autoTranslate;
            settings.autoTranslate = next;
            syncAutoTranslate(next);
            openPanel();
          }
        }
      ]
    });
    return sections;
  }
  function refreshPanel() {
    if (panel) {
      if (!panel.update({
        title: "Translate",
        sections: panelSections()
      })) {
        panel = null;
      }
      return;
    }
    if (page) {
      openPanel();
    }
  }
  function openPanel() {
    try {
      if (supportsPageControls() && phoenix.ui.showFloatingPanel) {
        if (panel) {
          panel.close();
          panel = null;
          return;
        }
        filterQuery = "";
        const opened = phoenix.ui.showFloatingPanel({
          title: "Translate",
          sections: panelSections(),
          onClose() {
            panel = null;
            filterQuery = "";
          }
        });
        if (opened.minimize(false)) {
          panel = opened;
          return;
        }
      }
      page = phoenix.ui.openPage({
        title: "Translate",
        sections: panelSections()
      });
    } catch (err) {
      const message = formatError(err);
      phoenix.log.error(`openPage failed: ${message}`);
      phoenix.ui.toast(`Translate panel failed: ${message}`);
    }
  }
  function syncButton() {
    if (!settings.showButton || !isDesktop()) {
      if (button) {
        button();
        button = null;
      }
      return;
    }
    const active = Boolean(sendHook);
    if (button) {
      button.update({
        tint: active ? ON_TINT : null
      });
      return;
    }
    button = phoenix.ui.addComposerButton({
      icon: ICON,
      label: "Open Translate Panel",
      tint: active ? ON_TINT : void 0,
      onPress() {
        openPanel();
      }
    });
  }
  function syncAutoTranslate(on) {
    if (!on || !isDesktop()) {
      if (sendHook) {
        sendHook();
        sendHook = null;
      }
      button?.update({
        tint: null
      });
      return;
    }
    if (!sendHook) {
      sendHook = phoenix.discord.onRequest({
        method: "POST",
        pathPrefix: "/channels/",
        pathSuffix: "/messages"
      }, async (req) => {
        if (!settings.autoTranslate) return;
        const bare = req.path.split(/[?#]/)[0];
        if (!/^\/channels\/\d+\/messages$/.test(bare)) return;
        const payload = req.json();
        if (!payload || typeof payload.content !== "string") return;
        const content = payload.content;
        if (!content.trim()) return;
        const source = getLanguage(LANGUAGES[2]);
        const target = getLanguage(LANGUAGES[3]);
        if (source !== "auto" && source.toLowerCase() === target.toLowerCase()) {
          return;
        }
        try {
          const result = await translateText(currentService(), settings.kagiToken, content, source, target, false);
          if (result.text !== content) {
            return {
              body: {
                ...payload,
                content: result.text
              }
            };
          }
        } catch (err) {
          phoenix.ui.toast(`Translation failed: ${formatError(err)}`);
        }
      });
    }
    button?.update({
      tint: ON_TINT
    });
  }
  var action = phoenix.ui.addMessageAction({
    label: "Translate",
    priority: 0,
    visible(ctx) {
      return Boolean(ctx.message?.content?.trim());
    },
    onPress(ctx) {
      if (!ctx.messageId) return;
      if (notes.has(ctx.messageId)) {
        clearUnder(ctx.messageId);
        return;
      }
      void translateMessage(ctx.messageId, ctx.message?.content, false);
    }
  });
  phoenix.on(phoenix.gateway.messageCreate, (msg) => {
    if (!msg?.id || !msg.channel_id) return;
    const listed = settings.channels.split(",").map((part) => part.trim()).filter(Boolean);
    if (!listed.includes(msg.channel_id)) return;
    void translateMessage(msg.id, msg.content, true);
  });
  syncAutoTranslate(settings.autoTranslate);
  syncButton();
  phoenix.onUnload(() => {
    if (panel) {
      panel.close();
      panel = null;
    }
    if (page) {
      page.close();
      page = null;
    }
    if (button) {
      button();
      button = null;
    }
    if (sendHook) {
      sendHook();
      sendHook = null;
    }
    accessory();
    action();
  });
})();
