# Clear Avatar Cache to See Steam Logo

If the Steam logo is not showing as your profile picture, follow these steps:

## Method 1: Clear localStorage in Browser Console

1. Open your browser's Developer Console (Press `F12` or right-click → Inspect)
2. Go to the **Console** tab
3. Type this command and press Enter:
   ```javascript
   localStorage.removeItem('steamUser')
   ```
4. Refresh the page (`F5` or Ctrl+R)
5. Log in again with username: `rg___72727` and password: `R@123`

## Method 2: Clear All Browser Data

1. Press `Ctrl + Shift + Delete` (or `Cmd + Shift + Delete` on Mac)
2. Select "Cookies and other site data"
3. Click "Clear data"
4. Refresh the page and log in again

## Method 3: Use Incognito/Private Window

1. Open a new Incognito/Private window (`Ctrl + Shift + N` or `Cmd + Shift + N`)
2. Navigate to your app
3. Log in with username: `rg___72727` and password: `R@123`

The Steam logo should now appear as your profile picture!

## Troubleshooting

If the logo still doesn't appear:
- Check browser console for image loading errors
- Verify the image URL is accessible
- Make sure the mock-steam server is running on port 3002
- Check that you're logged in as `rg___72727`

