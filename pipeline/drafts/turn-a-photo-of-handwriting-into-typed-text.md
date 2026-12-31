---
title: 'Turn a photo of handwriting into typed text'
summary: 'Photograph handwritten pages properly, send them to a vision model image-first, and check the transcription where it matters.'
category: ai
publishDate: 2026-12-31
seoTitle: 'Turn handwriting photos into typed text'
metaDescription: 'Send a photo of handwriting to a vision model and get typed text back, with the image limits, quality rules and checks that matter.'
verification: researched
sources:
  - 'https://platform.claude.com/docs/en/build-with-claude/vision'
tags:
  - 'vision-model'
  - 'handwriting'
  - 'ocr'
  - 'claude-api'
---
A notebook of handwritten meeting notes, a form filled in by hand, a recipe card in a relative's handwriting. Retyping is slow and nobody volunteers. A vision model — an AI you can send a picture as well as words — reads the photo back as text you can edit. Handwriting is its hardest case, so how you photograph the page and how you check the result both matter more than usual.

## Check the format and the size before anything else

Claude accepts JPEG, PNG, GIF and WebP images. Animations are not supported; only the first frame is used.

The maximum dimensions for a single image are 8000 by 8000 pixels. If one request carries more than twenty images, a stricter per-image limit applies to every image in it, so for a long notebook either resize each page so neither side exceeds 3,000 pixels or keep each request to twenty images or fewer.

Reference: [Vision: Supported formats](https://platform.claude.com/docs/en/build-with-claude/vision#supported-formats)

## Take the photo so the writing survives the trip

The documentation's image quality guidance is where handwriting lives or dies. Keep the image clear and not blurry or pixelated. If the image contains important text, make sure it is legible and not too small — and do not crop away the surrounding context just to make the text bigger.

Two things then quietly destroy the strokes before the model ever sees them.

The first is resizing. A photo that is too large may be resized, which the documentation notes can make text less legible, so it suggests pre-resizing or cropping yourself rather than leaving it to chance.

The second is compression. Saving as JPEG or WebP shrinks the request and the waiting, but it can introduce artefacts that hurt accuracy, and heavy JPEG compression in particular can make text difficult to read. Repeated compression passes are worse — which is exactly what happens when a photo travels through a chat app on its way to you.

So: fill the frame with the page, hold the camera square to it, avoid casting a shadow across the writing, and send the original file rather than the copy a messaging app shrank.

Reference: [Vision](https://platform.claude.com/docs/en/build-with-claude/vision)

## Put the image before your question

This one is free. The documentation says Claude works best when images come before text, in the same way that putting a long document before your query improves results in a text-only prompt. Images after the text still perform well, but prefer image-then-text where you can.

With the API, that means the `image` content block comes first in the message and the `text` block second:

```bash
BASE64_IMAGE_DATA=$(base64 notes.jpg | tr -d '\n')

curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2026-10-21" \
  -H "content-type: application/json" \
  -d @- <<EOF
{
  "model": "claude-opus-5-6",
  "max_tokens": 1024,
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "image",
          "source": {
            "type": "base64",
            "media_type": "image/jpeg",
            "data": "$BASE64_IMAGE_DATA"
          }
        },
        {
          "type": "text",
          "text": "Transcribe the handwriting in this image exactly. Keep the line breaks. Where a word is unclear, write [?] instead of guessing."
        }
      ]
    }
  ]
}
EOF
```

Reference: [Vision](https://platform.claude.com/docs/en/build-with-claude/vision)

## Expected result

You get the text of the page, line by line, with `[?]` wherever the writing defeated it. Those markers are the useful part: they tell you which five words to check instead of leaving you to re-read all four hundred.

## Several pages at once

For a multi-page notebook, several images can go in one request and Claude reads them together. Label each one with a short text block before it — `Image 1:`, `Image 2:` — so you can refer to them by name in the prompt and in follow-up questions.

Reference: [Vision](https://platform.claude.com/docs/en/build-with-claude/vision)

## Check the numbers yourself, always

The limitations are documented plainly: Claude might hallucinate or make mistakes when interpreting low-quality, rotated, or very small images under 200 pixels. Handwritten digits are the dangerous case, because a misread 7 looks exactly as confident as a correct one.

Read the dates, amounts and names against the photo before the transcription goes anywhere.

Reference: [Vision](https://platform.claude.com/docs/en/build-with-claude/vision)
