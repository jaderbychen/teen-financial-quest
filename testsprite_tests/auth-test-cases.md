# Authentication System Test Cases

## Test Suite: User Authentication

### Test Case 1: User Sign Up
**Test ID**: AUTH-001
**Priority**: High
**Category**: Functional Testing

**Description**: Verify that new users can successfully create an account

**Preconditions**:
- Application is running on http://localhost:8080
- User is not authenticated
- Valid email address is available

**Test Steps**:
1. Navigate to /auth page
2. Click on "Sign Up" tab
3. Enter valid display name (optional)
4. Enter valid email address
5. Enter password (minimum 6 characters)
6. Click "Sign Up" button

**Expected Results**:
- Success toast message appears: "Account created! Please check your email to verify your account."
- Form fields are cleared
- User remains on auth page
- Email verification sent to provided email

**Test Data**:
- Email: test@example.com
- Password: testpass123
- Display Name: Test User

---

### Test Case 2: User Sign In
**Test ID**: AUTH-002
**Priority**: High
**Category**: Functional Testing

**Description**: Verify that existing users can successfully sign in

**Preconditions**:
- User account exists and is verified
- User is not currently authenticated

**Test Steps**:
1. Navigate to /auth page
2. Ensure "Sign In" tab is selected
3. Enter valid email address
4. Enter correct password
5. Click "Sign In" button

**Expected Results**:
- Success toast message: "Welcome back! You've successfully signed in."
- User is redirected to home page (/)
- Authentication state is updated
- User session is established

---

### Test Case 3: Invalid Login Credentials
**Test ID**: AUTH-003
**Priority**: High
**Category**: Negative Testing

**Description**: Verify proper error handling for invalid credentials

**Test Steps**:
1. Navigate to /auth page
2. Enter invalid email or wrong password
3. Click "Sign In" button

**Expected Results**:
- Error toast message appears with appropriate error description
- User remains on auth page
- Form fields retain entered values
- No authentication session is created

---

### Test Case 4: Password Visibility Toggle
**Test ID**: AUTH-004
**Priority**: Medium
**Category**: UI/UX Testing

**Description**: Verify password visibility toggle functionality

**Test Steps**:
1. Navigate to /auth page
2. Enter password in password field
3. Click eye icon to show password
4. Click eye-off icon to hide password

**Expected Results**:
- Password is hidden by default (type="password")
- Clicking eye icon shows password as plain text
- Clicking eye-off icon hides password again
- Icon changes appropriately (Eye/EyeOff)

---

### Test Case 5: User Sign Out
**Test ID**: AUTH-005
**Priority**: High
**Category**: Functional Testing

**Description**: Verify that authenticated users can successfully sign out

**Preconditions**:
- User is authenticated and logged in

**Test Steps**:
1. Navigate to any protected page
2. Click sign out button/link
3. Confirm sign out action

**Expected Results**:
- Success toast message: "Signed out. You've been signed out successfully."
- User is redirected to home page
- Authentication state is cleared
- User session is terminated

---

### Test Case 6: Protected Route Access
**Test ID**: AUTH-006
**Priority**: High
**Category**: Security Testing

**Description**: Verify that unauthenticated users cannot access protected routes

**Test Steps**:
1. Ensure user is not authenticated
2. Attempt to navigate directly to /dashboard
3. Attempt to navigate to other protected routes

**Expected Results**:
- User is redirected to /auth page
- Protected content is not accessible
- Authentication prompt is displayed

---

### Test Case 7: Form Validation
**Test ID**: AUTH-007
**Priority**: Medium
**Category**: Validation Testing

**Description**: Verify form validation for required fields and formats

**Test Steps**:
1. Navigate to /auth page
2. Try to submit forms with empty required fields
3. Try to submit with invalid email format
4. Try to submit with password less than 6 characters

**Expected Results**:
- Required field validation messages appear
- Invalid email format is rejected
- Short passwords are rejected
- Form submission is prevented until valid

---

### Test Case 8: Loading States
**Test ID**: AUTH-008
**Priority**: Medium
**Category**: UI/UX Testing

**Description**: Verify loading states during authentication operations

**Test Steps**:
1. Navigate to /auth page
2. Submit sign in/sign up form
3. Observe button and form states during processing

**Expected Results**:
- Submit buttons show loading text ("Signing in..." / "Signing up...")
- Buttons are disabled during processing
- Loading states are cleared after completion

---

### Test Case 9: Session Persistence
**Test ID**: AUTH-009
**Priority**: High
**Category**: Functional Testing

**Description**: Verify that user sessions persist across browser refreshes

**Preconditions**:
- User is authenticated

**Test Steps**:
1. Sign in to the application
2. Refresh the browser page
3. Navigate to different pages

**Expected Results**:
- User remains authenticated after refresh
- No re-authentication required
- User data and state are maintained

---

### Test Case 10: Redirect After Authentication
**Test ID**: AUTH-010
**Priority**: Medium
**Category**: Navigation Testing

**Description**: Verify proper redirection after successful authentication

**Test Steps**:
1. Access /auth page when already authenticated
2. Complete sign in process from /auth page

**Expected Results**:
- Already authenticated users are redirected to home page
- Newly authenticated users are redirected appropriately
- No authentication loops occur