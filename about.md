<!--
  This file is the project description on the landing page, between the
  animated example and the visualizer. Edit it and reload the page.

  Supported: headings (# becomes the section heading), paragraphs,
  **bold**, *italic*, `code`, [links](https://example.com), ![images](path.png),
  - bulleted and 1. numbered lists, > quotes, --- rules and ``` code blocks.
  Comments like this one are not shown.
-->

# About

**Provenance Waveform** is an experimental data visualization that transforms the provenance history of an artwork into a soundwave timeline. This visualization thinks of provenance information as a collection of *pulses*, with stronger or weaker signals depending on the specificity of the historical record. As such, it is an attempt to create an unusual type of timeline that captures the more difficult to visualize nuances of provenance data. The visualization is made up of two components: pulses and places, described below. Practically it was inspired by [Voyant's](https://voyant-tools.org/) pitch and sound feature on the bubbles visualization tool, as well as [Sonic Pi](https://sonic-pi.net/index.html). 

## Pulses

The more precise a recorded date is, the higher the pitch. For example, a recorded day renders a high wave and high pitch. A general or vague "19th century" renders a low wave and subdued sound. Dashed stretches are gaps in the record. You may select from the side panel different kinds of waveforms, such as square, saw, triangle, and pulse, as well as changes keys, select scales, and manipulate envelopes.

## Places

Locations in the provenance data are automatically geocoded and placed on a map that can be played alongside the soundwave for a geography of sounds.

## Try it with your own data

Paste a provenance paragraph from a museum catalogue, upload a CSV or JSON file into the side panel, or start from one of the samples. The data parser has been designed specifically for provenance data punctuation and conventions, such as "." and ";."

