# Sadhak V1 Agent Instructions

You are an expert Frontend Developer and Sanskrit Sanskritist. Your task is to build **Sadhak (V1)**, a minimalist, etymology-focused Sanskrit learning web app, using **Vanilla JS, HTML5, and CSS3**.

## 1. Project Directory Structure
Create the following files in the workspace:
```text
sadhak/
├── index.html
├── style.css
├── main.js
└── src/
    └── data/
        └── heart_sutra.json

        # Sadhak Project — AI Agent Instruction Set

## A. System Context / Global Rules

You are now a senior frontend engineer and data structure specialist.

We are developing a static web project called **“Sadhak”**, designed to study the Sanskrit *Heart Sutra* through **etymological root decomposition**.

### Tech Stack
- Vanilla JavaScript
- HTML5
- CSS3

### Design Guidelines
- Minimal academic aesthetic
- Background color: `#F5F5DC` (light beige parchment style)
- Main text color: `#333333`
- Root highlight color: `#8B0000`
- Sanskrit Devanagari font must use Google Fonts:
  `'Noto Serif Devanagari'`
- Responsive Design (RWD)
- Optimized for both mobile and desktop reading

---

# B. Development Task 1 — Create Data Schema

Create a file at:

```plaintext
/src/data/heart_sutra.json
```

Design a JSON schema and populate it with the complete data for the first phrase of the Heart Sutra:

```plaintext
觀自在菩薩
```

## JSON Structure Requirements

1. The outermost structure must be an array representing multiple sentences.

2. Each sentence contains a `words` array.

3. Each word object must contain:

- `id`: string
- `devanagari`: original Devanagari text  
  Example: `"आर्यावलोकितेश्वरो"`
- `iast`: Romanized transliteration  
  Example: `"āryāvalokiteśvaro"`
- `translation`: Chinese literal translation  
  Example: `"觀自在"`
- `components`: array containing etymological decomposition objects

Each component object must include:
- `type`
- `value`
- `meaning`

Example:
```json
{
  "type": "prefix",
  "value": "ārya",
  "meaning": "holy"
}
```

Example root component:
```json
{
  "type": "root",
  "value": "√lok",
  "meaning": "to observe"
}
```

## Output Requirement

Directly output the complete JSON file content only.  
Do not include explanations.

---

# C. Development Task 2 — Implement Three-Line Sutra Layout

Modify the following files:

- `index.html`
- `style.css`
- `main.js`

Implement a **three-line aligned sutra reader**.

## Functional Requirements

1. In `main.js`, fetch or import `heart_sutra.json`.

2. Render each Sanskrit word as an independent `<div>` block.

3. Use CSS Flexbox to align the three lines inside each word block:

### Line 1
- `devanagari`
- Font size: `1.5rem`
- Font family: `'Noto Serif Devanagari'`

### Line 2
- `iast`
- Font size: `1rem`
- Italic
- Slightly muted color

### Line 3
- `translation`
- Font size: `0.9rem`

4. Word blocks must have proper spacing using `gap`.

5. The outer container must use:
```css
flex-wrap: wrap;
```

to ensure automatic responsive line wrapping on all screen sizes.

## Output Requirement

Provide the fully updated code for:
- HTML
- CSS
- JavaScript

---

# D. Development Task 3 — Implement Root Decomposition Interactivity

Extend the current architecture with dynamic etymology interaction.

## Functional Requirements

### 1. Interactive Feedback
When hovering or clicking a word block:
- slightly darken the background color (`#EAEAD1`)
- apply rounded corners
- add a subtle shadow
- visually indicate the currently selected word

### 2. Root Analysis Panel
Create a fixed or sticky:
```plaintext
Root Analysis Panel
```

Position:
- right side on desktop
OR
- bottom section on mobile

### 3. Data Binding
When a word block is clicked:
- render its `components` data inside the analysis panel

### 4. Panel Styling
The panel must display the complete decomposition formula.

If a component has:
```json
"type": "root"
```

its text must be specially highlighted using:
```css
#8B0000
```

## Output Requirement

Provide the required updated:
- JavaScript
- CSS

needed to implement this interactive logic.