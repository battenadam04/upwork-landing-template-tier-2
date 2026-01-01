import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Path to subscribers file
const subscribersFile = path.join(__dirname, 'subscribers.json');

// Initialize subscribers file if it doesn't exist
if (!fs.existsSync(subscribersFile)) {
  fs.writeFileSync(subscribersFile, JSON.stringify({ subscribers: [] }, null, 2));
}

// Create email transporter
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate input
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.OWNER_EMAIL,
      subject: `Contact Form: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <h3>Message:</h3>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p style="color: #666; font-size: 12px;">This message was sent from your website's contact form.</p>
      `,
      replyTo: email,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Newsletter subscription endpoint
app.post('/api/subscribe', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email is required' 
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid email address' 
    });
  }

  try {
    // Read current subscribers
    const data = JSON.parse(fs.readFileSync(subscribersFile, 'utf8'));
    
    // Check if email already exists
    const existingSubscriber = data.subscribers.find(sub => sub.email === email);
    if (existingSubscriber) {
      return res.status(400).json({ 
        success: false, 
        message: 'This email is already subscribed' 
      });
    }

    // Add new subscriber
    const newSubscriber = {
      email,
      subscribedAt: new Date().toISOString(),
      timestamp: Date.now()
    };
    
    data.subscribers.push(newSubscriber);

    // Save to file
    fs.writeFileSync(subscribersFile, JSON.stringify(data, null, 2));

    res.status(200).json({ 
      success: true, 
      message: 'Successfully subscribed to newsletter!' 
    });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to subscribe. Please try again later.' 
    });
  }
});

// Get all subscribers (protected with API key)
app.get('/api/subscribers', (req, res) => {
  // Check for API key in query params or Authorization header
  const apiKey = req.query.key || req.headers['x-api-key'];
  
  console.log(apiKey);
  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({ 
      success: false, 
      message: 'Unauthorized - Invalid or missing API key' 
    });
  }

  try {
    const data = JSON.parse(fs.readFileSync(subscribersFile, 'utf8'));
    
    // Return HTML table for easy viewing
    const html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Newsletter Subscribers</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: #f5f5f5;
            padding: 40px 20px;
          }
          .container {
            max-width: 1000px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            overflow: hidden;
          }
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
          }
          h1 { font-size: 28px; margin-bottom: 10px; }
          .count { font-size: 16px; opacity: 0.9; }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          th, td {
            padding: 16px 24px;
            text-align: left;
            border-bottom: 1px solid #e5e5e5;
          }
          th {
            background: #fafafa;
            font-weight: 600;
            color: #333;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          td {
            color: #555;
            font-size: 15px;
          }
          tr:hover td {
            background: #f9f9f9;
          }
          .no-data {
            padding: 60px 20px;
            text-align: center;
            color: #999;
            font-size: 16px;
          }
          .footer {
            padding: 20px 30px;
            background: #fafafa;
            text-align: center;
            color: #666;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📧 Newsletter Subscribers</h1>
            <p class="count">Total Subscribers: ${data.subscribers.length}</p>
          </div>
          ${data.subscribers.length > 0 ? `
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Email Address</th>
                  <th>Subscribed Date</th>
                </tr>
              </thead>
              <tbody>
                ${data.subscribers.map((sub, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${sub.email}</td>
                    <td>${new Date(sub.subscribedAt).toLocaleString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          ` : `
            <div class="no-data">No subscribers yet</div>
          `}
          <div class="footer">
            Last updated: ${new Date().toLocaleString()}
          </div>
        </div>
      </body>
      </html>
    `;
    
    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  } catch (error) {
    console.error('Error reading subscribers:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to retrieve subscribers' 
    });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
