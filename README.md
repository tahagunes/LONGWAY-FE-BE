# Longway - Transportation & Logistics Platform

A React-based web application for connecting cargo owners with drivers, facilitating transportation and logistics operations.

## Features

- User Registration and Authentication
- Driver and Job Posting System
- Interactive Maps with Google Maps Integration
- Real-time Location Services
- Email Communication System
- User Profile Management
- Admin Panel for Managing Posts

## Prerequisites

Before running this project, make sure you have the following installed:

- Node.js (v14 or higher)
- npm or yarn
- A backend server running on port 3001

## Environment Setup

1. Copy the `.env.example` file to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Fill in the required environment variables in the `.env` file:

### Required Services

- **Gmail SMTP**: For sending verification and notification emails
- **AWS Services**: For file storage and database hosting
- **Google Maps API**: For location services and map functionality
- **MySQL Database**: For data storage

### Environment Variables

```env
# Gmail Configuration for email sending
REACT_APP_GMAIL_USER=your_gmail_user@gmail.com
REACT_APP_GMAIL_PASS=your_gmail_app_password
REACT_APP_CONTACT_EMAIL=your_contact_email@gmail.com

# AWS Configuration
REACT_APP_AWS_ACCESS_KEY=your_aws_access_key
REACT_APP_AWS_SECRET_KEY=your_aws_secret_key
REACT_APP_AWS_REGION=your_aws_region

# Database Configuration
REACT_APP_DB_HOST=your_database_host
REACT_APP_DB_USER=your_database_user
REACT_APP_DB_PASS=your_database_password
REACT_APP_DB_NAME=your_database_name

# S3 Configuration
REACT_APP_S3_BUCKET_URL=your_s3_bucket_url
REACT_APP_S3_BUCKET_NAME=your_s3_bucket_name

# Google Maps API
REACT_APP_GOOGLE_MAP_API=your_google_maps_api_key

# API Configuration (Backend server URL)
REACT_APP_REQUEST_URL=http://localhost:3001
```

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/longway.git
   cd longway
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up your environment variables as described above.

4. Start the development server:
   ```bash
   npm start
   ```

The application will open at [http://localhost:3000](http://localhost:3000).

## Backend Server

This project requires a backend server running on port 3001. The backend server code is located in `src/utils/server.js`. To run the backend:

1. Navigate to the utils directory:

   ```bash
   cd src/utils
   ```

2. Install backend dependencies (if not already installed):

   ```bash
   npm install express mysql body-parser aws-sdk cors multer nodemailer uuid
   ```

3. Start the backend server:
   ```bash
   node server.js
   ```

## Available Scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000).

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## Project Structure

```
src/
  ├── components/          # Reusable React components
  ├── Pages/              # Main page components
  ├── styles/             # CSS stylesheets
  ├── utils/              # Utility functions and backend server
  └── assets/             # Static assets (images, icons)
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Security Note

This project uses environment variables to store sensitive information like API keys and database credentials. Never commit the `.env` file to version control. Always use the `.env.example` file as a template.

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the GitHub repository.

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
