---
layout: page
title: Visual Fixture
permalink: /visual-fixture/
robots: noindex
---

This page exists only in the visual regression build.
It holds one of each content element so that the screenshots cover the site's styles
without depending on real pages whose copy changes.
Edit it only to add coverage for a new style, and expect to regenerate its baselines when you do.

* TOC
{:toc}

## Text

A paragraph with a [link](/about/), **strong text**, *emphasis*, `inline code`,
and a footnote reference.[^1]
A second sentence carries the line far enough to wrap at every viewport width the suite uses,
which exercises line height and paragraph spacing.

A second paragraph follows the first so the gap between paragraphs is visible.[^2]

### Third-level heading

Text under a third-level heading.

#### Fourth-level heading

Text under a fourth-level heading.

## Lists

* First unordered item
* Second unordered item with a [link](/archive/)
  * Nested item one
  * Nested item two
* Third unordered item

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested ordered item
3. Third ordered item

## Blockquote

> A blockquote with enough words to wrap onto a second line at the narrowest viewport,
> followed by a second sentence.
>
> A second paragraph inside the same blockquote.

## Table

| Item          | Notes                         | Count |
| ------------- | ----------------------------- | ----- |
| First row     | Plain text                    | 1     |
| Second row    | Text with `inline code`       | 20    |
| Third row     | Text with a [link](/tags/)    | 300   |

## Code

A fenced block with syntax highlighting:

```python
from dataclasses import dataclass


@dataclass
class Fixture:
    """A value that never changes."""

    name: str
    count: int = 3

    def label(self) -> str:
        return f"{self.name} x {self.count}"  # a line long enough to scroll horizontally on mobile
```

A fenced block without a language:

```text
plain preformatted text
```

## Image

![The 2001: A Space Odyssey monolith scene, used here as a fixed test image.](
    /assets/images/2001-a-Space-Odyssey-apes-monolith.jpg)

## Rule

Text above a horizontal rule.

---

Text below a horizontal rule.

[^1]: The first footnote, with a [link](/linkfarm/).
[^2]: The second footnote.
