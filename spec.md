# Product Spec: Non-Traditional Pre-Med Timeline Builder

## 1. Product Overview
A web-based tool designed to help career-changers map out their journey to medical school. The app takes a target medical school matriculation date and works backward to generate a visual, interactive timeline of prerequisites, clinical experiences, and application milestones.

## 2. Tech Stack & Architecture
* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **UI Components:** Shadcn UI (specifically cards, inputs, buttons, and dialogs)
* **Icons:** Lucide React

## 3. Core Features & Requirements

### A. User Input Section (The Form)
Create a clean, centered card UI at the top of the page where the user can input their constraints:
* **Target Med School Start Year:** (Dropdown: 2027, 2028, 2029)
* **Post-Bacc Start Date:** (Month/Year picker)
* **Generate Button:** Clicking this populates the timeline below.

### B. The Timeline View (The Core UI)
A vertical, alternating timeline design (similar to a Gantt chart or a structured roadmap) that displays the sequential milestones. 
Each milestone on the timeline should be a clickable card that expands to show more details.

### C. Default Mock Data (On Load)
To demonstrate the UI before the user interacts with the form, populate the timeline with a realistic "Career Changer" default path. Use the following default milestones:
1. **May (Year 1):** Begin Pre-Med Post-Bacc Program.
2. **Ongoing:** Clinical Volunteering (e.g., Hospital Elder Life Program or similar patient-facing roles).
3. **Summer/Fall:** Physician Shadowing Rotations (Focus areas: Cardiology, Ophthalmology).
4. **January - April (Year 2):** Dedicated MCAT Study Block.
5. **Late May (Year 2):** Submit AMCAS Primary Application.
6. **July - August (Year 2):** Secondary Applications & Interview Prep.

## 4. UI/UX Constraints
* Keep the design minimalist, modern, and clinical (think crisp whites, slate grays, and a calming primary blue like `bg-blue-600`).
* Ensure the timeline is fully responsive and collapses into a single-column layout on mobile devices.
* Make sure all Shadcn UI components are properly initialized and styled. 

## 5. Agent Instructions for Execution
1. Initialize the Next.js app with Tailwind and TypeScript.
2. Install Shadcn UI and configure the necessary base components (Card, Button, Input, Select).
3. Build the `TimelineForm` component.
4. Build the `TimelineDisplay` component.
5. Wire them together on the main `page.tsx` so the form updates the displayed timeline.
6. Ensure the dev server runs without build errors.
