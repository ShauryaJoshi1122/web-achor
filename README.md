# Earthin AI News Anchor — Google Colab

A free-first Gujarati/Hindi talking-news-anchor starter using gTTS and SadTalker.

## Included

- `Earthin_AI_News_Anchor_Colab.ipynb` — Colab notebook for GPU setup, SadTalker installation, anchor portrait upload, Gujarati/Hindi narration, speech generation, lip-sync rendering, MP4 preview/download, and optional Google Drive backup.

## Run

1. Open the notebook in GitHub and choose **Open in Colab**.
2. In Colab, select a GPU runtime if one is available.
3. Run the cells in order.
4. Upload an anchor portrait you own or have permission to use.
5. Paste a reviewed Gujarati or Hindi news script and choose `gu` or `hi`.
6. Run the generation and download the MP4, or save it to Google Drive.

## Important limitations

- This is a single talking-head prototype, not a complete newsroom editor.
- It does not gather or fact-check news, write scripts with an LLM, add a ticker/lower thirds/B-roll/subtitles, or publish automatically.
- SadTalker uses an older dependency stack. Colab runtime and package changes may require fixes.
- The notebook has not been executed in your Colab account; test the setup cells before relying on it.
- gTTS requires internet access and pronunciation/voice quality can vary.
- Use licensed/consented portraits and clearly disclose synthetic presenter content.

## Upstream

Animation is powered by [OpenTalker/SadTalker](https://github.com/OpenTalker/SadTalker). Review its license and attribution requirements before redistribution or commercial use.
