# Landing Page Template - Tier 3

A modern, professional landing page template built with React, TypeScript, Vite, and Chakra UI. Features include a responsive design, contact form with email functionality, FAQ section with images, and newsletter subscription system.

## 🚀 Features

### Core Components
- **Hero Section** - Eye-catching introduction with call-to-action
- **Features Section** - Showcase your product/service highlights
- **How It Works** - Step-by-step process explanation
- **Pricing** - Flexible pricing tiers display
- **FAQ** - Accordion-style questions with visual imagery
- **Contact Form** - Professional contact form with email delivery
- **Newsletter Subscription** - Email collection system in footer
- **Responsive Navigation** - Mobile-friendly header with smooth scrolling

### Backend Features
- **Contact Form Email Delivery** - Sends form submissions directly to your email
- **Newsletter Subscriber Storage** - Collects and stores subscriber emails
- **Secure Subscriber Access** - API key-protected endpoint to view subscribers
- **Beautiful Subscriber Dashboard** - HTML table view of all subscribers

## 📋 Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Gmail account (or other email service) for sending emails

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd upwork-landing-template-tier-3
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create or update the `.env` file in the root directory:
   ```env
   # Owner email (receives contact form submissions)
   OWNER_EMAIL=your-email@example.com

   # Email service configuration (for sending emails)
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password

   # Server port (optional)
   PORT=3001

   # API Key for secure access to subscriber list
   API_KEY=your-secure-api-key-here
   ```

   **Important:** 
   - For Gmail, use an [App Password](https://support.google.com/accounts/answer/185833), not your regular password
   - Set a strong, random `API_KEY` (e.g., `mySecret2026Key_xyz123`)

## 🎯 Running the Application

### Development Mode (Frontend + Backend)
```bash
npm run dev:full
```
This runs both the Vite dev server (frontend) and Express server (backend) concurrently.

- Frontend: http://localhost:5173
- Backend: http://localhost:3001

### Frontend Only
```bash
npm run dev
```

### Backend Only
```bash
npm run server
```

### Production Build
```bash
npm run build
npm run preview
```

## 📧 Email Functionality

### Contact Form
When users submit the contact form:
1. Form data is sent to the Express backend at `/api/contact`
2. Backend validates the data
3. Email is sent to `OWNER_EMAIL` using Nodemailer
4. User sees success/error notification

### Newsletter Subscription
When users subscribe to the newsletter:
1. Email is submitted via the footer form
2. Backend validates and checks for duplicates at `/api/subscribe`
3. Email is stored in `subscribers.json` with timestamp
4. User sees success notification

## 🔐 Retrieving Subscriber Emails

### Method 1: View in Browser (Recommended)

1. Ensure your server is running (`npm run dev:full`)
2. Open your browser and navigate to:
   ```
   http://localhost:3001/api/subscribers?key=YOUR_API_KEY
   ```
   Replace `YOUR_API_KEY` with the value you set in your `.env` file

3. You'll see a beautiful table displaying:
   - Row numbers
   - Email addresses
   - Subscription dates
   - Total subscriber count

### Method 2: Access JSON File Directly

1. Open the `subscribers.json` file in the project root directory
2. The file contains an array of subscriber objects:
   ```json
   {
     "subscribers": [
       {
         "email": "user@example.com",
         "subscribedAt": "2026-01-01T12:00:00.000Z",
         "timestamp": 1735732800000
       }
     ]
   }
   ```
3. You can copy emails directly or import into Excel/Google Sheets

### Method 3: Export to CSV (Manual)

Copy the emails from the browser table or `subscribers.json` file and paste into a spreadsheet application for easy management.

## 🔒 Security

- **API Key Protection**: The `/api/subscribers` endpoint requires a valid API key to prevent unauthorized access
- **Email Validation**: Both contact form and newsletter subscription validate email formats
- **Duplicate Prevention**: Newsletter subscription checks for existing emails
- **Environment Variables**: Sensitive data (email credentials, API keys) stored in `.env` (not committed to git)

## 📁 Project Structure

```
upwork-landing-template-tier-3/
├── src/
│   ├── components/        # React components (Hero, Features, FAQ, etc.)
│   ├── config/           # Configuration files
│   └── main.tsx          # Application entry point
├── server.js             # Express backend server
├── subscribers.json      # Newsletter subscriber storage (auto-generated)
├── .env                  # Environment variables (create this)
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## 🎨 Customization

### Update Content
- Edit component files in `src/components/` to change text, images, and styling
- Modify colors in Chakra UI theme configuration

### Update Email Templates
- Edit email HTML in `server.js` under the `/api/contact` endpoint
- Customize sender name, subject lines, and formatting

### Add More Features
- The modular component structure makes it easy to add new sections
- Backend can be extended with additional endpoints

## 🐛 Troubleshooting

### Emails Not Sending
- Verify Gmail App Password is correct in `.env`
- Check that `EMAIL_SERVICE`, `EMAIL_USER`, and `EMAIL_PASSWORD` are set
- Ensure 2-factor authentication is enabled on Gmail and App Password is generated

### Cannot Access Subscribers List
- Verify server is running on port 3001
- Check that `API_KEY` is set in `.env`
- Ensure you're using the correct API key in the URL
- Try restarting the server after updating `.env`

### Port Already in Use
- Change the `PORT` value in `.env` to a different number (e.g., 3002)
- Kill the process using the port: `lsof -ti:3001 | xargs kill`

## 📝 License

This is a commercial template. Please refer to your license agreement for usage terms.

## 🤝 Support

For support or questions about this template, please contact the template provider.

---

Built with ❤️ using React, TypeScript, Vite, Chakra UI, and Express

