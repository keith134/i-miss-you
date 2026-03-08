# ⚙️ Email Setup Guide

To enable the email messaging feature, you need to set up a PHP server. Here are your options:

## Option 1: Local PHP Server (Easiest for Testing)

### Using PHP Built-in Server
1. Make sure PHP is installed on your computer
2. Open PowerShell and navigate to your message folder:
   ```powershell
   cd "C:\Users\63936\Desktop\message"
   ```
3. Start the PHP server:
   ```powershell
   php -S localhost:8000
   ```
4. Open your browser and go to: `http://localhost:8000`

## Option 2: XAMPP (Best for Full Control)

1. Download XAMPP from https://www.apachefriends.org/
2. Install it
3. Start Apache and MySQL from XAMPP Control Panel
4. Copy your message folder to: `C:\xampp\htdocs\message`
5. Go to: `http://localhost/message`

## Option 3: Free Cloud Hosting (No Setup Required)

Use these free services that support PHP and email:

### Using Getform (Recommended - Easiest)
1. Go to https://getform.io and create a free account
2. Create a new form and get your endpoint URL
3. Update the form in `index.html`:
   ```html
   <form action="https://getform.io/f/YOUR_FORM_ID" method="POST">
       <input type="text" name="herName" placeholder="Her name" required>
       <textarea name="sheMessage" placeholder="What do you want to tell him?..." required></textarea>
       <button type="submit">Send to His Email 💌</button>
   </form>
   ```

### Using Formspree
1. Go to https://formspree.io and create a free account
2. Set your email to receive messages
3. Get your form endpoint

## Option 4: Gmail SMTP Configuration (Advanced)

If you want to use Gmail's SMTP directly:

1. Download PHPMailer: https://github.com/PHPMailer/PHPMailer
2. Edit `send-message.php` to use SMTP
3. Enable "Less secure app access" in your Gmail settings (NOT RECOMMENDED for security)
4. OR use Gmail App Password (RECOMMENDED):
   - Go to https://myaccount.google.com/apppasswords
   - Create an app password for "Mail"
   - Use that password in the PHP script

## Current Email Setup

Your email is configured as: **keithcharlespacatangdandan@gmail.com**

The current `send-message.php` uses PHP's built-in `mail()` function, which works if:
- You're using a hosting provider that supports sendmail
- PHP mail settings are configured correctly

## Quick Test

1. Start your PHP server (Option 1 or 2 above)
2. Open the website
3. Go to "Messages" section
4. Scroll down to "She Can Send You a Message"
5. Fill in her name and message
6. Click "Send to His Email 💌"
7. Check your Gmail inbox!

## Common Issues

### "Email setup needed" message
- Your local PHP can't send emails (normal for localhost)
- **Solution**: Use Option 3 (cloud hosting) or Option 2 (XAMPP with SMTP)

### Emails not arriving
- Check spam folder
- Verify email address is correct
- Check PHP error logs

### PHP not recognized
- PHP not installed or not in PATH
- Download PHP from https://windows.php.net
- Add to Windows PATH environment variable

## Recommended Setup for You

Since you want to receive emails immediately:

**Use Getform or Formspree** - It's the easiest and requires NO server setup!

OR

**Use XAMPP** - Best if you want full control and are more technical

## Security Note

Never commit your email or sensitive data to public repositories!

---

Need help? Each service has detailed documentation on their websites.
