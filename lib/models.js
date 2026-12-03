// Roboflow models for Bihasa. "rf_" keys are Roboflow publishable keys, made for use in the browser.
// Word models put spaces between detected signs; letter models join letters into words.
export const MODEL_GROUPS = [
  {
    label: "Words",
    joinWith: " ",
    models: [
      { id: "single-10", name: "Single V10", modelKey: "tinig-single", version: "10", apiKey: "rf_OqiemtLXppAB27qqz44X" },
      { id: "base-2", name: "tinig_base v2 (YOLOv5)", modelKey: "tinig_base", version: "2", apiKey: "rf_Im2zzGX4QmStLH7TNlG3WXNnYlO2" },
      { id: "base-11", name: "tinig_base v11 (YOLOv5)", modelKey: "tinig_base", version: "11", apiKey: "rf_Im2zzGX4QmStLH7TNlG3WXNnYlO2" },
      { id: "single-1", name: "tinig_single v1 (Roboflow)", modelKey: "tinig_single", version: "1", apiKey: "rf_EfwTZMgihcV11xhMsZTVqpkzdKD2" },
      { id: "single-2", name: "tinig_single v2 (YOLOv8)", modelKey: "tinig_single", version: "2", apiKey: "rf_EfwTZMgihcV11xhMsZTVqpkzdKD2" },
    ],
  },
  {
    label: "Letters",
    joinWith: "",
    models: [
      { id: "alpha-v7", name: "Alphabet V7", modelKey: "appreciate-alphabet", version: "7", apiKey: "rf_VQTph0YRX7EUfazTRU18" },
      { id: "all-1", name: "alphabet_all v1 (YOLOv8)", modelKey: "alphabet_all", version: "1", apiKey: "rf_yRT4Z51EDybxTNiVqpfNdYwz5dC2" },
      { id: "all-3", name: "alphabet_all v3 (YOLOv8)", modelKey: "alphabet_all", version: "3", apiKey: "rf_yRT4Z51EDybxTNiVqpfNdYwz5dC2" },
      { id: "all-7", name: "alphabet_all v7 (YOLOv8)", modelKey: "alphabet_all", version: "7", apiKey: "rf_yRT4Z51EDybxTNiVqpfNdYwz5dC2" },
      { id: "all-8", name: "alphabet_all v8 (YOLOv8)", modelKey: "alphabet_all", version: "8", apiKey: "rf_yRT4Z51EDybxTNiVqpfNdYwz5dC2" },
      { id: "all-9", name: "alphabet_all v9 (YOLOv8)", modelKey: "alphabet_all", version: "9", apiKey: "rf_yRT4Z51EDybxTNiVqpfNdYwz5dC2" },
      { id: "hand-1", name: "hand-sign-yhknu v1 (YOLOv5)", modelKey: "hand-sign-yhknu", version: "1", apiKey: "rf_OoDSh3cVfzWaqk0bcLjG9mWnAEl1" },
    ],
  },
];

export const MODELS = MODEL_GROUPS.flatMap((g) => g.models.map((m) => ({ ...m, joinWith: g.joinWith })));
