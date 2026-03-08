# 💌 Email Setup with Forminit

**Great news!** Your website is already configured to receive messages via email using **Forminit**! 

No servers, no PHP, no complicated setup needed. ✨

## How It Works

1. Your girlfriend opens the website
2. She enters her name and message
3. She clicks "Send to His Email 💌"
4. The message is sent directly to: **keithcharlespacatangdandan@gmail.com**
5. You receive it in your Gmail inbox!

## One-Time Setup (Takes 2 Minutes!)

### What You Need to Do:

1. **Go to Forminit**: https://forminit.com
2. **Sign up** for free (just need email)
3. **Create a new form**
4. **Important**: Set the form to **"Public"** mode (this allows the website to submit without an API key)
5. **Copy your Form ID** from the Forminit dashboard
6. **Replace the Form ID** in `script.js`:
   
   Find this line (around line ~180):
   ```javascript
   const FORM_ID = '1t20t720pwm';
   ```
   
   Replace `1t20t720pwm` with YOUR form ID from Forminit

7. **Done!** Test it by opening the website and sending a message

## Finding Your Form ID

In Forminit dashboard:
- Look for your form
- Copy the Form ID (shown on the form details page)
- It will look something like: `abc123def456`

## Forminit Configuration

Make sure your Forminit form has these settings:

- **Authentication Mode**: Set to `Public` ✅
- **Fields**: 
  - First Name (or Full Name)
  - Message text area
- **Notifications**: Set to send to your email (`keithcharlespacatangdandan@gmail.com`)

## Testing

1. Open your website
2. Scroll to "She Can Send You a Message"
3. Enter a test name and message
4. Click "Send to His Email 💌"
5. You should see "Message sent!" and receive an email within minutes

## Troubleshooting

**"Connection error" message?**
- Make sure your form is set to "Public" mode in Forminit
- Check that you've updated the Form ID correctly

**Email not arriving?**
- Check your spam/promotions folder
- Wait a few minutes for email delivery
- Go to Forminit and check form submissions

**Form ID not working?**
- Copy the exact Form ID from your Forminit dashboard
- Make sure there are no extra spaces

## What She Sees

When she submits:
- ✨ Success message: "Message sent! Check your email!"
- 💕 Celebration animation with falling hearts

## That's It!

Once you set up Forminit (just 2 minutes), everything works automatically. Every message she sends goes to your Gmail inbox instantly!

---

Need help? Visit Forminit docs: https://forminit.com/docs
