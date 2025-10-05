# Netlify Forms Setup Instructions

## ✅ DONE: Form Configuration
Your partnership form is already configured for Netlify Forms with:
- ✅ `data-netlify="true"` attribute
- ✅ `name="partnership"` for form identification
- ✅ Hidden `form-name` field for Netlify processing
- ✅ Honeypot spam protection (`bot-field`)
- ✅ Redirect to thank-you page after submission
- ✅ All form fields properly named for email notifications

## Next Steps After Deploying to Netlify:

### 1. Deploy Your Site
- Push your code to GitHub, GitLab, or Bitbucket
- Connect repository to Netlify
- Deploy your site

### 2. Verify Form Detection
After deployment, Netlify automatically detects your form:
- Go to your Netlify dashboard
- Navigate to "Forms" section
- You should see "partnership" form listed

### 3. Configure Email Notifications
**Important**: Set up email notifications to receive submissions in Gmail:

1. **In Netlify Dashboard:**
   - Go to Forms → partnership form
   - Click "Settings & usage"
   - Go to "Form notifications"
   - Click "Add notification"

2. **Choose "Email notification":**
   - **Email to notify**: Your Gmail address
   - **Subject line**: `New Partnership Interest - {{form_name}}`
   - **Custom email template** (optional):
   ```
   New partnership interest received:
   
   Name: {{name}}
   Email: {{email}}
   Country: {{country}}
   Partnership Type: {{partnership-type}}
   Message: {{message}}
   
   Submitted: {{created_at}}
   ```

### 4. Test Your Form
1. Visit your live site
2. Fill out the partnership form
3. Submit it
4. Check your Gmail for the notification
5. Verify the thank-you page loads correctly

### 5. Form Submissions Management
In Netlify dashboard, you can:
- View all form submissions
- Export submissions to CSV
- Set up additional notifications (Slack, webhooks, etc.)
- Configure spam filtering

## What Happens When Someone Submits:

1. **User fills out form** → Form data sent to Netlify
2. **Netlify processes** → Spam filtering, data storage
3. **Email sent to you** → Gmail notification with all form data
4. **User redirected** → Thank you page with next steps
5. **Data stored** → Available in Netlify dashboard forever

## Free Tier Benefits:
- ✅ 100 form submissions per month (free)
- ✅ Spam protection included
- ✅ Email notifications
- ✅ CSV export of submissions
- ✅ No coding required for processing

## Pro Tips:
- Check spam folder initially for form notifications
- Consider setting up email filters for "Partnership Interest" emails
- Monitor form submissions in Netlify dashboard
- Test form thoroughly after first deployment

## Troubleshooting:
If form doesn't work after deployment:
1. Check Netlify build logs for errors
2. Verify form is detected in Netlify Forms section  
3. Ensure all form fields have `name` attributes
4. Check that form action points to `/thank-you.html`

Your form is ready! Just deploy to Netlify and configure email notifications. 🎉