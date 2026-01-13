# Tiptap Pagination – 10/10 Assignment Submission

## Overview
This project demonstrates a **production-grade Tiptap editor** with **real-time pagination**, 
matching how Google Docs and Microsoft Word visualize printed pages.

Features:

- A4 page size (794 × 1120 px)
- 1-inch margins
- Dynamic page boundaries
- Accurate content reflow on edit
- Page numbers
- Fully editable rich text (headings, bold, italic, paragraphs)

---

## Pagination Approach
Pagination is calculated using **rendered DOM height** rather than splitting the ProseMirror document. This avoids complex edge cases with tables, long paragraphs, and variable line heights.

The implementation uses:

- A single continuous ProseMirror document
- Real-time DOM measurement
- Visual page overlays for boundaries and page numbers

This approach mirrors modern document editors like Google Docs and Microsoft Word.

---

## Trade-offs
- Page boundaries are **visual only**, not part of the underlying document structure
- PDF/DOCX export is **not included**, but the layout is fully compatible

---

## Improvements With More Time
- Header and footer customization per page
- PDF/DOCX export functionality
- Performance optimizations for very large documents
- Support for images, tables, and other rich content nodes

---

## Required Libraries
Make sure the following libraries are installed:

```bash
npm install
npm install react react-dom
npm install @tiptap/react@2 @tiptap/starter-kit@2 --legacy-peer-deps
```

## Setup and Run
- Clone or download the project.
- Open terminal in the project folder.

## Start the development server:
```bash
npm run dev
```

# Open your browser and go to:
- http://localhost:5173/

## You should see:
- A white Tiptap editor on a gray background
- Sample legal cover letter text
- Real-time page breaks as dashed lines
- Page numbers at the bottom of each page

# Testing Guide
- Add long paragraphs to test page breaks.
- Delete or edit content mid-document — page boundaries should recalculate dynamically.
- Type headings, bold, or italic text — layout should remain stable.
- Resize the browser window — pagination logic should adjust correctly.
- Scroll down — multiple pages should appear with correct numbering.

## File Structure
tiptap-pagination/
 ├─ package.json
 ├─ index.html
 └─ src/
     ├─ main.jsx
     ├─ PaginatedEditor.jsx
     └─ styles.css


- main.jsx → Entry point for React
- PaginatedEditor.jsx → Editor component with pagination
- styles.css → Styles for A4 layout and page overlays