# Image prompts (ChatGPT)

Save every image you keep into `public/images/` and note it in `public/images/CREDITS.md` as "Generated with ChatGPT, <date>".

## 1. Hero sky

**Settings:**
- Landscape format; ask for 1536 x 1024.
- Make three or four versions and choose the one with the calmest centre.

**Prompt:**

```
A photorealistic, dreamy wide-angle photograph of the sky above Chamarel in south-west Mauritius, mid-morning, shot on a medium-format camera with a 35mm lens, looking slightly upwards.

The upper two thirds is a deep, clean sky blue (close to #1F7FD0 at the top) fading softly to a pale, luminous blue near the horizon (close to #CFE9FB). Large, soft cumulus clouds drift in from the left and right edges, catching bright white sunlight on their tops with gentle cool-blue shadows underneath. A few thin, wispy high clouds sit higher up. The centre of the frame is calm open sky with only faint haze, leaving clear empty space for text and interface cards.

Along the very bottom edge, a low silhouette of the green volcanic ridges of south-west Mauritius, softened by atmospheric haze into misty blue-grey, occupying no more than the bottom 12 percent of the frame.

Light is soft, bright and airy, slightly overexposed in the highlights, like a fine-art travel photograph or a premium technology brand campaign. Subtle natural film grain, fine detail, high dynamic range, no lens flare.

No people, no birds, no buildings, no aircraft, no text, no logos, no sun disc visible. Colour palette cool and clean: blues and whites only, no orange, purple or golden-hour tones.
```

**If the result is too busy:**

```
Same image, but with fewer clouds in the centre, softer cloud edges and more open sky in the middle third.
```

**Optional second image for the closing section:**

```
Same style and colour palette, but looking straight up into the sky with a single large, soft cloud drifting across the top right, and the rest of the frame open, airy blue. No horizon.
```

## 2. Blog covers (pixel art)

**Settings:**
- Landscape format, ask for 1536 x 1024. Covers are cropped to 4:3.
- Paste the style block first, then one scene. Keep the style block identical for every cover so the set matches.

**Style block (paste first, every time):**

```
Detailed pixel art illustration in the style of a 16-bit era landscape painting, crisp square pixels clearly visible, no anti-aliasing blur, limited palette of about 24 colours. Bright daylight, a vivid sky blue sky with big, dramatic, puffy white cumulus clouds shaded in soft blues and lavender, rendered with careful pixel clusters. Rich, calm and optimistic mood, like a beautifully drawn book cover. Clean composition with one clear subject, a strong horizon, and generous sky. No text, no letters, no logos, no people in the foreground, no border or frame.
```

**Scenes (add one after the style block):**

1. **Getting started**
   ```
   Scene: Le Morne Brabant mountain in Mauritius seen from the turquoise lagoon at morning, a small white sailing boat setting out across the water, towering clouds behind the mountain.
   ```
2. **Automation**
   ```
   Scene: inside an old stone sugar mill in Mauritius converted into a bright modern workshop, sleek white robotic arms neatly sorting stacks of paper documents on a long table, tall arched windows showing blue sky and clouds outside.
   ```
3. **Guardrails and safety**
   ```
   Scene: a white lighthouse on a rocky Mauritian headland, bright clear day, waves breaking gently below, a calm sea stretching to the horizon, huge clouds overhead.
   ```
4. **Data protection**
   ```
   Scene: the Seven Coloured Earths of Chamarel, rolling dunes of red, ochre, violet and blue-grey earth in soft layers, surrounded by green forest, under a vast blue sky with clouds.
   ```
5. **Evaluations and testing**
   ```
   Scene: a white satellite dish observatory on top of the Trou aux Cerfs volcanic crater rim in Mauritius, green crater below, the dish pointed up into big clouds.
   ```
6. **Scaling overseas**
   ```
   Scene: Port Louis harbour in Mauritius, a large container ship sailing out past the harbour mouth towards the open ocean, mountains behind the city, bright clouds above.
   ```
7. **Regulation and compliance**
   ```
   Scene: the modern glass towers of Ebène Cybercity in Mauritius seen from a green hillside with sugar cane fields in the foreground, clouds reflecting in the glass.
   ```
8. **Chamarel Labs story**
   ```
   Scene: the Chamarel waterfall in Mauritius plunging into a lush green gorge, mist rising, tropical forest, a deep blue sky with towering clouds above the cliffs.
   ```

**If the style drifts between covers:**

```
Match the exact pixel size, palette and cloud style of the previous image.
```

After generating, send me the files and I will run them through `scripts/prepare-covers.py` to crop and upscale them.

## 3. Covers for the first six blog posts

Paste the whole block below into one ChatGPT chat. It makes one cover per reply; type "next" for each of the rest. Save each as `brand/blog-covers/<post-slug>.png`, named after its post so browsers never show a stale cover.

```
I need six blog cover illustrations for an AI consultancy in Mauritius. Make them one at a time, in order. After each one, wait for me to say "next".

STYLE (identical for all six, so they look like one set of book covers):
Detailed pixel art in the style of a 16-bit era landscape painting. Crisp square pixels clearly visible, no anti-aliasing or blur, limited palette of about 24 colours. Bright daylight, a vivid sky-blue sky with big, puffy white cumulus clouds shaded in soft blues and lavender, built from careful pixel clusters. Calm, optimistic, premium mood, like a beautifully drawn book cover. One clear subject, a strong horizon and generous sky in the top third. Mauritian setting and light. No text, letters, numbers, logos or brand names anywhere. No people in the foreground (tiny distant figures are fine). No border or frame. Landscape format, 1536 x 1024, with the main subject kept inside the central 4:3 area.

1. Data protection rules for 2027:
An old colonial stone archive building in Port Louis with tall open green shutters. Through the windows, rows of neatly labelled document boxes on wooden shelves. A large brass key rests on a stone windowsill in the foreground. Palm trees and a flag on the roof, clouds above.

2. AI chips and why AI is getting cheaper:
A vast landscape where the fields are giant green circuit boards laid out like sugar cane plots, with silver chips standing like small factories and glowing blue tracks running like roads. Volcanic Mauritian mountains on the horizon. A small truck carries a stack of shining silicon wafers along a track toward the sea.

3. Recursive self-improvement:
On a grassy cliff above a turquoise lagoon, a spiral tower shaped like a nautilus shell rises into the clouds. Small white robots on each level build the next, slightly larger level above them. Scaffolding at the top disappears into a cloud. Calm, curious, not threatening.

4. AI inside your CRM:
Inside a bright Mauritian covered market hall with iron arches and hanging baskets of fruit. Along one wall, a huge wooden cabinet of hundreds of small index-card drawers. A friendly white robot on a rolling ladder files cards, and thin coloured threads run from the drawers to the market stalls. Daylight and blue sky through the glass roof.

5. How companies are really using AI:
Port Louis harbour at mid-morning. Tall white automated cranes load colourful shipping containers onto a cargo ship, each crane with a small robot cabin. Neat stacks of containers in sky blue, white and ochre. The mountains behind the city and big clouds above.

6. Prompt injection, the risk hiding in documents:
A wooden jetty at a lagoon on a clear day. A delivered wooden crate of paper documents sits on the jetty, lid slightly open. A white lighthouse on the nearby headland shines a beam onto the crate, revealing a tiny wooden horse hidden among the papers. Calm water, clouds above.
```

**If a cover drifts from the set:** "Redo this one with exactly the same pixel size, palette and cloud style as cover 1."
