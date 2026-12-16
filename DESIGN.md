---
name: 夜航记录
description: 极简呼吸光晕与稀疏环境粒子下的纯黑中文个人博客阅读系统
colors:
  background: "#000000"
  foreground: "#e8eee8"
  muted: "#a7b1a8"
  muted-low: "#7e8a80"
  green: "#88ae8c"
  green-light: "#b7d2b8"
  line: "rgba(232, 238, 232, 0.1)"
  selection: "#24482c"
  copy-soft: "#c0c9c1"
  copy: "#d3dbd4"
  glow-strong: "rgba(36, 88, 46, 0.5)"
  glow-deep: "rgba(25, 68, 34, 0.34)"
  glow-soft: "rgba(29, 76, 39, 0.32)"
  glow-trace: "rgba(17, 47, 24, 0.24)"
  ambient-particle: "rgba(136, 174, 140, 0.64)"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans CJK SC\", sans-serif"
    fontSize: "clamp(2.7rem, 6vw, 4.5rem)"
    fontWeight: 520
    lineHeight: 1.15
    letterSpacing: "0.025em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans CJK SC\", sans-serif"
    fontSize: "clamp(1.8rem, 4vw, 3rem)"
    fontWeight: 520
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans CJK SC\", sans-serif"
    fontSize: "clamp(1.2rem, 2.5vw, 2rem)"
    fontWeight: 520
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans CJK SC\", sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "normal"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans CJK SC\", sans-serif"
    fontSize: "0.8rem"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "0.04em"
rounded:
  zero: "0"
  circle: "50%"
components:
  primary-nav:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.zero}"
  filter-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.zero}"
    padding: "0.45rem 0"
    height: "42px"
  filter-button-active:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.zero}"
  search-input:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.zero}"
    height: "40px"
    padding: "0.35rem 0"
  text-link:
    backgroundColor: "transparent"
    textColor: "{colors.copy-soft}"
    rounded: "{rounded.zero}"
  article-toc:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.zero}"
  ambient-field:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.zero}"
---

# Design System: 夜航记录

## Overview

**Creative North Star: "深海呼吸光场"**

夜航记录是一处以文字为中心的纯黑阅读空间。它以极简呼吸光晕为主视觉：一团或多团低亮度深绿色光场缓慢呼吸、漂移，辅以少量细小、低亮度的环境粒子，像深海微光而不是仪表、数据图或发光装饰。粒子只在光域边缘缓慢浮动，避开文字；移动端减少一层，减少动态效果偏好下保持静止。文字保持稀少、柔和且有明确层级；画面依靠开阔的黑色空间、柔软光域和细少的文案建立静谧。

界面既作为博客索引，也作为阅读器。纯黑是主基底，深绿只用于大范围柔光，前景文字始终清楚可读。拒绝新霓虹色、复杂线条、卡片堆叠、仪表刻度、波形和装饰性信号图形。

**Key Characteristics:**
- Pure black canvas with low-luminance deep-green ambient fields
- A few dim, slowly drifting points kept behind and away from copy
- Sparse Chinese editorial typography
- Slow breathing and drifting instead of abrupt ornament
- Open article rows and fine dividers rather than cards
- Static browsing and reading preserved over visual effect

## Colors

The palette is nearly monochrome: black, low-contrast mineral grays, soft pale-green text accents, and very low-alpha deep-green light.

### Primary
- **Black Field** (`{colors.background}`): The universal page, header, and reader background.
- **Primary Light** (`{colors.foreground}`): Wordmarks, display titles, active controls, and high-priority text.

### Secondary
- **Ambient Green** (`{colors.green}`): Small category and directional accents without becoming a neon signal.
- **Ambient Light** (`{colors.green-light}`): Hover and focus-visible accent, kept pale rather than saturated.

### Tertiary
- **Strong Glow** (`{colors.glow-strong}`): The brightest part of the large hero and reading light fields.
- **Deep Glow** (`{colors.glow-deep}`): Main diffuse deep-green wash behind the hero and reading mast.
- **Soft Glow** (`{colors.glow-soft}`): The secondary drifting field.
- **Glow Trace** (`{colors.glow-trace}`): The faintest edge and background field.
- **Ambient Particle** (`{colors.ambient-particle}`): A muted green tint for the sparse environmental points.

### Neutral
- **Muted** (`{colors.muted}`): Navigation and archive metadata.
- **Low Muted** (`{colors.muted-low}`): TOC headings and the quietest metadata.
- **Copy Soft** (`{colors.copy-soft}`): Short supporting copy and text-link foreground.
- **Copy** (`{colors.copy}`): Article prose.
- **Fine Line** (`{colors.line}`): Hairline dividers and form boundaries.
- **Selection** (`{colors.selection}`): Text-selection background.

### Named Rules
**The Low-Luminance Rule.** Ambient color stays deep and diffuse; green glows may breathe but must never become saturated neon or an illuminated panel.

**The One-Field Rule.** The page may use one or more soft fields, but text and content remain the primary object and no field becomes a decorative instrument.

**The Particle Restraint Rule.** Keep particles few, dim, non-interactive, and away from copy; hide the distant layer on mobile and pause all ambient loops when offscreen or hidden.

## Typography

**Display Font:** System Chinese sans stack (with PingFang SC and Microsoft YaHei fallbacks)
**Body Font:** The same system Chinese sans stack
**Label Font:** The same system Chinese sans stack

**Character:** A single system-native Chinese sans pairing keeps rendering lightweight and natural. Titles are moderately weighted, not dramatic; metadata is smaller and quiet; prose remains relaxed and readable.

### Hierarchy
- **Display** (weight 520, `clamp(2.7rem, 6vw, 4.5rem)`, line-height 1.15): Hero title only, with 0.025em letter-spacing.
- **Headline** (weight 520, `clamp(1.8rem, 4vw, 3rem)`, line-height 1.2): Section and article headings.
- **Title** (weight 520, `clamp(1.2rem, 2.5vw, 2rem)`, line-height 1.35): Featured entries and article-row titles.
- **Body** (weight 400, 16px base, line-height 1.7): Interface copy and archive text; reading prose uses 1.9 line-height.
- **Label** (weight 500, 0.8rem, line-height 1.6, 0.04em letter-spacing): Navigation, counts, categories, controls, and directory links.

### Named Rules
**The Restraint Type Rule.** One clear title carries the hierarchy; avoid stacked display lines, condensed numerals, mono labels, and instrumentation-like text.

**The Reading Measure Rule.** Reading copy is capped at 70ch by `--measure: 70ch`, and mobile reading line-height is 1.85.

## Layout

The desktop shell is 1120px wide and uses `calc(100% - 64px)` outside that maximum. At 680px and below it becomes `calc(100% - 40px)`. The hero fills the remaining first-viewport height after the 76px desktop header (68px at mobile), with centered content over the ambient field.

At 900px, the glow sizes adapt; at 680px, navigation gaps tighten, archive controls become column-reversed and touch-sized, the author note becomes one column, and the article index becomes a single-column sticky TOC above the reading stack. On mobile, the filter rail and TOC remain horizontally scrollable.

## Elevation & Depth

The interface has no shadows. Depth is carried by the pure-black field, low-alpha green washes, a few unblurred points, and spacing. The ambient fields and particles sit beneath content through absolute positioning; they do not lift surfaces or produce panels.

### Named Rules
**The Flat-By-Default Rule.** No component adds shadows or floating elevation. Separation comes from fine lines and open space.

**The Underlay Rule.** Glow fields and particles remain behind text and pointer-inert; they are atmosphere, not interactive surfaces.

## Shapes

The world is borderless and circular/organic rather than geometric. Buttons and links have no cards or decorative radius; small rules are 1px fine lines, glow ellipses are 50% or radial ellipsoids, and only the blurred light fields use circular form. There are no corner radii on reading containers.

## Components

Only components present in the shipped site are documented here.

### Primary Navigation
- **Shape:** Text-only links on the pure-black header with no fill or radius.
- **Typography:** Label role, 0.8rem.
- **State:** Hover changes text to pale green; keyboard focus uses a 2px pale-green outline with 4px offset.

### Topic Filter
- **Shape:** Transparent 0px-radius text control, 42px minimum height; 44px on mobile.
- **State:** Active filter uses foreground text and a green 1px underline. Inactive filters use muted text.
- **Behavior:** JavaScript updates `aria-pressed`, filters the article entries, and combines filtering with search.

### Search Field
- **Shape:** Transparent field, 0px radius, 40px minimum height, with a fine 0.1-alpha line only at the bottom.
- **State:** Placeholder uses low-muted text; focus is the global 2px pale-green outline with 4px offset.

### Text Links
- **Shape:** Inline-flex text link with a 0.65rem gap before the arrow.
- **Color:** Copy-soft default and pale-green hover.

### Article Directory
- **Shape:** Desktop sticky rail with text-only entries and no enclosing panel.
- **Mobile:** Sticky beneath the mast, horizontally scrollable, and separated by the fine line.

### Ambient Field
- **Shape:** One or two blurred ellipses with four dim points per particle layer in a black, overflow-hidden hero or reading mast.
- **Motion:** The main hero field uses 30-second alternate breathing; the secondary field uses 42-second alternate drifting; particles drift over 74 and 96 seconds; the reading mast uses 36-second alternate breathing.
- **Performance:** The distant particle layer is hidden on mobile; ambient loops pause when their section leaves view or the document is hidden.
- **Motion Fallback:** Reduced motion disables every ambient animation and removes `will-change`.

## Do's and Don'ts

### Do:
- **Do** Keep the ambient field deep green, low-luminance, blurred, and physically subordinate to text.
- **Do** Use the 1120px shell and 64px desktop / 40px mobile shell gutters.
- **Do** Preserve keyboard focus, skip links, semantic headings, and article labels.
- **Do** Preserve topic filtering, live result count, search, empty state, and all article anchors.
- **Do** Use “写作者” and clearly label all essay titles and summaries as illustrative samples.
- **Do** Keep particles sparse, dim, and at the edges; use one layer on mobile.

### Don't:
- **Don't** Add gauges, waveforms, illuminated numbers, decorative instrumentation, or neon green.
- **Don't** Turn the particles into a dense star field or let them compete with article text.
- **Don't** Turn glows into cards, borders, panels, or high-saturation background zones.
- **Don't** Add unrelated cards, badges, shadows, or a secondary accent system.
- **Don't** Invent an author identity, biography, history, credentials, or real article claims.
- **Don't** Reintroduce the discarded shortwave console, rust signal colors, or mono station treatment.
