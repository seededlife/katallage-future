# How to Set Up Formspree for Your Partnership Form

## Step-by-Step Instructions:

### 1. Go to Formspree.io
- Visit https://formspree.io
- Click "Sign up for free"
- Sign up with your Gmail account

### 2. Create Your Form
- Click "New Form" 
- Name it "Katallage Partnership Form"
- You'll get a form ID like: `abc123def`

### 3. Update Your Website
- In `partnership.html`, replace `YOUR_FORM_ID` with your actual form ID
- The line should look like:
  `action="https://formspree.io/f/abc123def"`

### 4. Configure Form Settings (in Formspree dashboard)
- **Email notifications**: Your Gmail will receive submissions
- **Redirect URL**: Set to your thank you page (optional)
- **Spam protection**: Enable reCAPTCHA (recommended)
- **Auto-reply**: Set up automatic confirmation emails

### 5. Test Your Form
- Submit a test entry on your website
- Check your Gmail for the notification
- Verify all form fields are captured correctly

## What Happens:
1. User fills out form on your website
2. Form data is sent to Formspree
3. You receive email notification in Gmail
4. User sees confirmation message
5. You can reply directly to the user from Gmail

## Free Tier Includes:
- 50 submissions per month
- Email notifications
- Spam protection
- Basic analytics
- File uploads (up to 10MB)

## Alternative: Quick Setup with Netlify Forms
If you host on Netlify, you can use their built-in forms:
1. Add `netlify` attribute to your form tag
2. Deploy to Netlify
3. Forms automatically work with email notifications

Would you like me to help you set up any of these options?