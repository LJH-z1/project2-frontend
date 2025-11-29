# Test Accounts

## Default Test Accounts

The system automatically creates the following test accounts on startup:

### Admin Accounts

1. **Admin Account 1**
   - Username: `admin`
   - Password: `admin123`
   - Role: ADMIN
   - Email: admin@fns.com

2. **Admin Account 2**
   - Username: `administrator`
   - Password: `admin2024`
   - Role: ADMIN
   - Email: administrator@fns.com

### Member Account

- Username: `member`
- Password: `member123`
- Role: MEMBER
- Email: member@fns.com

### Reader Account

- Username: `reader`
- Password: `reader123`
- Role: READER
- Email: reader@fns.com

## How to Login

### Admin Login
1. Select **"Admin Login"** on the login page
2. Use one of the admin accounts above
3. You will have access to the Admin Panel

### User Login
1. Select **"User Login"** on the login page
2. Use any of the accounts above
3. Access depends on your role:
   - READER: Can view news and vote
   - MEMBER: Can view, vote, and submit news
   - ADMIN: Full access including Admin Panel

## Troubleshooting

If you cannot login:

1. **Check Backend Status**
   - Make sure the backend is running on `http://localhost:8080`
   - Check backend console for any errors

2. **Check Database**
   - Ensure MySQL is running (Docker container)
   - Verify connection in `application.properties`

3. **Check Browser Console**
   - Open browser DevTools (F12)
   - Check Console tab for API errors
   - Check Network tab to see if requests are being sent

4. **Verify Account Creation**
   - Check backend console for "✓ Admin user created" messages
   - If not shown, accounts may already exist

5. **Reset Database** (if needed)
   ```sql
   -- Delete all users (be careful!)
   DELETE FROM users;
   ```
   Then restart the backend to recreate accounts.

## API Testing

You can test the login API directly:

```bash
curl -X POST http://localhost:8080/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

Expected response:
```json
{
  "success": true,
  "message": "Login successful",
  "username": "admin",
  "userId": 1,
  "role": "ADMIN",
  "firstName": "Admin",
  "lastName": "User",
  "email": "admin@fns.com",
  "profileImage": "https://picsum.photos/seed/admin/100/100"
}
```

