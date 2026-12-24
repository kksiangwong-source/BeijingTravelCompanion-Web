BEIJING JOURNEY — HSK FULL DATA PATCH

Replace these existing repository files:
- hsk-vocab-data.js
- hsk-vocabulary.js
- sw.js

Do NOT upload the ZIP itself into the website root and do NOT replace index.html.
The existing index.html already loads these three files.

Dataset: HearMandarin HSK 3.0 Word List Dataset
Attribution: HearMandarin (https://hearmandarin.com)
Homepage: https://hearmandarin.com/datasets/
License: CC BY 4.0
License URL: https://creativecommons.org/licenses/by/4.0/
Source described by dataset: Official 2025 HSK 3.0 exam syllabus word list and 2015 HSK 2.0 word list.
Dataset metadata/version are preserved in window.BJ_HSK_META.

This patch maps all 11,147 source entries to the app's HSK data format.
Fields include simplified Chinese, traditional Chinese, Pinyin, English gloss,
part of speech, HSK 3.0 band/sequence, and HSK 2.0 level when present.
Thai translations are not supplied by the source and are therefore not fabricated.

The app UI supports search by Chinese/traditional/Pinyin/English/POS, HSK bands,
favorites, and Chinese speech synthesis. It shows up to 300 matches at a time;
narrow the search to browse larger result sets.
