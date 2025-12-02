# Testing Instructions - Expense Tracker App

## 🧪 Complete Testing Guide

This guide will help you test all features of the Expense Tracker app before deployment.

---

## Prerequisites

- Expo Go app installed on your mobile device
- Computer and phone on the same WiFi network
- Terminal/Command Prompt open

---

## Step 1: Start the Development Server

```bash
cd c:\Users\HomePC\Desktop\MOBILE_APP_PROJECTS\Expense-Tracker
npm start
```

Wait for QR code to appear.

---

## Step 2: Open App on Your Device

### Android
1. Open **Expo Go** app
2. Tap **"Scan QR code"**
3. Scan the QR code from your terminal
4. App will load

### iOS
1. Open **Camera** app
2. Point at QR code
3. Tap notification to open in Expo Go
4. App will load

**If QR code doesn't work:**
```bash
npx expo start --tunnel
```

---

## Step 3: Test Basic Features

### Test 1: Add Your First Expense ✅
1. Tap **"+ Add Expense"** button
2. Enter title: "Test Lunch"
3. Enter amount: 150
4. Select category: "Food"
5. Date should be today (auto-filled)
6. Tap **"Add Expense"**
7. **Expected:** Success message, return to home screen
8. **Verify:** Expense appears in the list

### Test 2: Add Multiple Expenses ✅
Add these test expenses:

1. **Coffee** - ₹80 - Food - Today
2. **Uber Ride** - ₹120 - Transport - Today
3. **Movie Ticket** - ₹250 - Entertainment - Today
4. **Groceries** - ₹1500 - Shopping - Today

**Expected:** All expenses appear grouped by today's date

### Test 3: Verify Calculations ✅
Check the summary cards at top:
- **Daily Total** should show sum of today's expenses
- **Weekly Total** should match daily (all added today)
- **Total Spending** should match all expenses

**Manual Calculation:** 150 + 80 + 120 + 250 + 1500 = ₹2100

---

## Step 4: Test Filtering

### Test 4: Filter by Category ✅
1. Tap **"Filter"** button
2. Select **"Food"** category
3. Tap **"Apply Filter"**
4. **Expected:** Only "Test Lunch" and "Coffee" show (₹230 total)
5. Tap **"Clear"** to reset

### Test 5: Filter by Date - Today ✅
1. Tap **"Filter"** button
2. Select **"Today"** date range
3. Leave category as "All Categories"
4. Tap **"Apply Filter"**
5. **Expected:** All expenses from today show
6. Clear filter

### Test 6: Combined Filter ✅
1. Tap **"Filter"**
2. Select **"Food"** category
3. Select **"Today"** date range
4. Tap **"Apply Filter"**
5. **Expected:** Only today's food expenses (₹230)
6. Clear filter

---

## Step 5: Test Validation

### Test 7: Empty Title ❌
1. Tap **"+ Add Expense"**
2. Leave title empty
3. Enter amount: 100
4. Tap **"Add Expense"**
5. **Expected:** Error message "Title is required"

### Test 8: Invalid Amount ❌
1. Enter title: "Test"
2. Enter amount: -50 or "abc"
3. Tap **"Add Expense"**
4. **Expected:** Error message about invalid amount

### Test 9: Valid Input After Error ✅
1. Fix the errors
2. Enter valid data
3. Tap **"Add Expense"**
4. **Expected:** Success!

---

## Step 6: Test Delete Functionality

### Test 10: Delete Expense ✅
1. Find any expense in the list
2. Tap the **×** button on the right
3. **Expected:** Confirmation dialog appears
4. Tap **"Delete"**
5. **Expected:** Expense removed from list
6. **Verify:** Total amount updated

### Test 11: Cancel Delete ✅
1. Tap **×** on another expense
2. Tap **"Cancel"**
3. **Expected:** Expense still in list

---

## Step 7: Test Data Persistence

### Test 12: Data Survives App Restart ✅
1. Note current expenses and totals
2. Close the Expo Go app completely
3. Reopen app from Expo Go
4. **Expected:** All expenses still there
5. **Expected:** Totals correct

### Test 13: Add Expense with Past Date ✅
1. Add expense with yesterday's date (e.g., 2025-12-01)
2. **Expected:** Expense added
3. **Verify:** Not counted in "Today" total
4. **Verify:** Still counted in "This Week" total

---

## Step 8: Test Edge Cases

### Test 14: Large Amount ✅
1. Add expense with amount: 999999
2. **Expected:** Displays correctly
3. **Expected:** Total calculates correctly

### Test 15: Very Long Title ✅
1. Add expense with 50+ character title
2. **Expected:** Text wraps or truncates nicely
3. **Expected:** Card layout doesn't break

### Test 16: Many Expenses ✅
1. Add 20+ expenses
2. **Expected:** List scrolls smoothly
3. **Expected:** Performance remains good
4. **Expected:** All expenses load

### Test 17: Empty State ✅
1. Delete all expenses
2. **Expected:** "No expenses yet" message shows
3. **Expected:** Totals show ₹0.00

---

## Step 9: Test UI/UX

### Test 18: Navigation ✅
1. Tap "Add Expense" → **Expected:** Modal opens
2. Tap "Cancel" → **Expected:** Returns to home
3. Tap "Filter" → **Expected:** Modal opens
4. Apply filter → **Expected:** Returns to home
5. **Verify:** Navigation is smooth

### Test 19: Category Selection ✅
1. Open "Add Expense"
2. Tap different categories
3. **Expected:** Selected category highlights
4. **Expected:** Only one selected at a time

### Test 20: Responsive Design ✅
1. Rotate device (if possible)
2. **Expected:** Layout adjusts properly
3. Test on different device sizes
4. **Expected:** Everything visible and usable

---

## Step 10: Test Error Handling

### Test 21: Network Issues (Offline) ✅
1. Turn off WiFi/data on phone
2. Use the app normally
3. **Expected:** Everything works (offline-first!)
4. Add/delete expenses
5. **Expected:** All operations succeed

---

## Comprehensive Test Checklist

### Core Features
- [ ] Add expense with all fields
- [ ] Add expense without optional fields
- [ ] View expense list
- [ ] Delete expense
- [ ] Filter by category
- [ ] Filter by date
- [ ] Clear filters
- [ ] View correct totals

### Validation
- [ ] Empty title error
- [ ] Empty amount error
- [ ] Invalid amount error
- [ ] Valid submission after errors

### Data
- [ ] Data persists after restart
- [ ] AsyncStorage working
- [ ] Expenses sorted by date
- [ ] Grouped by date correctly

### UI/UX
- [ ] Smooth navigation
- [ ] Loading states (if any)
- [ ] Error messages visible
- [ ] Success confirmations
- [ ] Responsive layout
- [ ] Category colors visible
- [ ] Delete confirmation works

### Edge Cases
- [ ] Large amounts
- [ ] Long titles
- [ ] Many expenses (20+)
- [ ] Empty state
- [ ] Past dates
- [ ] Future dates (if allowed)

### Performance
- [ ] Fast loading (< 1s)
- [ ] Smooth scrolling
- [ ] No lag when adding
- [ ] Quick delete
- [ ] Instant filter

---

## Common Issues & Solutions

### Issue: QR Code Won't Scan
**Solution:** Use tunnel mode
```bash
npx expo start --tunnel
```

### Issue: App Shows Error on Load
**Solution:** Clear cache
```bash
npm run reset
```

### Issue: Changes Not Appearing
**Solution:** Reload app
- Android: Shake device → "Reload"
- iOS: Shake device → "Reload"

### Issue: AsyncStorage Error
**Solution:** Check permissions, reinstall app

---

## Test Report Template

After testing, document results:

```
EXPENSE TRACKER - TEST REPORT
Date: ___________
Tester: ___________
Device: ___________

PASSED TESTS: __ / 21
FAILED TESTS: __

Issues Found:
1. ___________
2. ___________

Critical Bugs: ___________
Minor Bugs: ___________

Overall Rating: _____ / 10
Ready for Deployment: YES / NO

Notes:
___________
```

---

## Performance Benchmarks

Expected performance:
- **App Load:** < 1 second
- **Add Expense:** < 500ms
- **Delete Expense:** < 300ms
- **Apply Filter:** < 200ms
- **Navigate Screens:** < 100ms

If slower, check:
- Device performance
- Number of expenses (>100 may slow down)
- Network interference

---

## Final Verification

Before declaring testing complete:

1. ✅ All 21 tests passed
2. ✅ No critical bugs found
3. ✅ UI looks good on your device
4. ✅ Data persists correctly
5. ✅ All features working
6. ✅ Performance acceptable
7. ✅ Ready for deployment

---

## Next Steps After Testing

### If All Tests Pass ✅
Proceed to deployment:
```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

### If Tests Fail ❌
1. Document all failing tests
2. Note error messages
3. Check console output
4. Review relevant code
5. Fix issues
6. Retest

---

## Additional Testing (Optional)

### Stress Testing
- Add 100+ expenses
- Test with very large amounts (millions)
- Test with special characters in titles
- Test rapid add/delete cycles

### Compatibility Testing
- Test on multiple Android versions
- Test on multiple device sizes
- Test on iOS (if available)
- Test on tablets

---

## Automated Testing (Future Enhancement)

Consider adding:
- Jest unit tests
- Detox end-to-end tests
- Component testing
- Integration testing

---

**Happy Testing! 🧪**

If all tests pass, your app is ready for deployment! 🚀
