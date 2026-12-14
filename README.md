# My Money - Personal Finance Tracker

My Money is a personal finance web application built with HTML, CSS, JavaScript and Supabase.

## Features
- Email and password authentication
- Add, edit and delete income and expenses
- Cloud transaction storage
- Supabase Row Level Security
- Monthly financial summaries
- Transaction search and filtering
- Financial charts
- CSV export
- Light and dark themes
- Account profile and password management

## Technologies
- HTML5
- CSS3
- JavaScript
- Supabase Authentication
- Supabase PostgreSQL

## Run Locally
1. Configure your Supabase credentials in supabase-config.js.
2. Set up the transactions table and Row Level Security policies.
3. Configure your Supabase authentication redirect URLs.
4. Run: python -m http.server 8000
5. Visit http://localhost:8000

## Project Files
- index.html - Application structure
- styles.css - Application styling
- app.js - Application functionality
- supabase-config.js - Supabase configuration
- brand-mark.svg - Application branding

## Security
The application uses Supabase Authentication and Row Level Security to protect transaction records.
Never expose a Supabase secret or service-role key in frontend code.

## Project Status
Authentication, cloud transaction storage, financial summaries and account management are implemented.
