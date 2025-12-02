📘 React Native Expo Project Documentation
Project 3: Simple Expense Tracker App

1. Project Overview

The Simple Expense Tracker App allows users to record daily expenses, categorize them, view totals, and track spending patterns. It is lightweight, offline-first, and uses AsyncStorage for local persistence.

2. Core Features
   ✔ Add a New Expense

Fields: title, amount, category, date

Inline form validation

✔ List All Expenses

Display in a scrollable list

Styled cards grouped by date

✔ View Total Spending

Automatic calculation of total expenses

Weekly and daily summaries

✔ Filter Expenses

Filter by date or category

Clears and resets easily

✔ Local Storage

All data stored using AsyncStorage

Loads automatically on app startup

3. Technology Stack
   Technology Purpose
   React Native (Expo) Mobile development
   AsyncStorage Local persistence
   Expo Router (optional) Navigation
   Context API Global state management
   TypeScript (optional) Type safety
4. System Architecture
   4.1 Data Flow
   User → Input Form → Context State → AsyncStorage → UI Renders List → Summary Calculations

4.2 Data Model
{
"id": "uuid",
"title": "Chicken Shawarma",
"amount": 3500,
"category": "Food",
"date": "2025-02-10"
}

4.3 Storage Keys
@expense_tracker:data

5. Screens
1. Home Screen

Shows total spending

"Add Expense" button

List of all expenses

2. Add Expense Screen

Input fields

Category selector

Submit & validation

3. Filter Screen

Filter by:

Today

This Week

Category

6. App Flow
   Launch App
   ↓
   Load stored expenses
   ↓
   User adds expenses
   ↓
   State updates + saved to AsyncStorage
   ↓
   User views totals, filters, and history

7. Non-Functional Requirements

Offline-first

Fast load time (<1s)

Small size (<15MB)

Works on Android & iOS
