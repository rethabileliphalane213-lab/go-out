# Ask Crush Out 💌

A full-stack web application built with **Node.js, Express, EJS, PostgreSQL, and Nodemailer**. The application allows someone to submit details for a date, stores the information in a PostgreSQL database, and sends the submitted details by email.

## Features

- Interactive date request form
- Collects the person's name
- Collects the requested date
- Collects a contact number
- Allows the user to select their preferred food
- Stores submitted information in PostgreSQL
- Sends the submitted details to the recipient via email using Nodemailer
- Server-side rendering with EJS
- Express routes for handling form submissions

## How It Works

1. The user fills in the date request form.
2. The form data is submitted to the Express backend.
3. The backend validates and processes the submitted information.
4. The date details are stored in the PostgreSQL database.
5. Nodemailer sends an email containing the submitted details.
6. The recipient receives the date information by email.

## Built With

- **Node.js**
- **Express.js**
- **EJS**
- **PostgreSQL**
- **Nodemailer**
- **HTML5**
- **CSS3**
- **JavaScript**

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- PostgreSQL
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate into the project:

```bash
cd ask-crush-out
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file and configure your environment variables.

Example:

```env
DATABASE_URL=your_postgresql_database_url
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_password
```

Start the application:

```bash
npm start
```

The application should then be available at:

```text
http://localhost:3000
```

## Database

PostgreSQL is used to persist the information submitted through the date request form.

The stored information includes:

- Crush's name
- Date requested
- Contact number
- Food choice

## Email Notifications

The application uses **Nodemailer** to send the submitted date details by email after the form is completed.

This demonstrates how a backend application can process user input, persist data, and trigger an external email service as part of the application workflow.

## What I Learned

This project gave me practical experience with:

- Building Express routes
- Handling HTML form submissions
- Rendering pages with EJS
- Working with PostgreSQL from a Node.js application
- Storing and retrieving user-submitted data
- Using environment variables for configuration
- Sending emails with Nodemailer
- Connecting multiple backend components into one application

## Project Purpose

Ask Crush Out was built as a practical backend project to combine **server-side rendering, database persistence, form handling, and email functionality** into one application.
