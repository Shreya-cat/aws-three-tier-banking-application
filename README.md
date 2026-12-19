<<<<<<< HEAD
# Web Tier

=======
# aws-three-tier-banking-application
A full-stack, AWS-hosted 3-Tier Banking Application built using React.js, Node.js, Express.js, and Amazon RDS (MySQL). Features a responsive frontend, transaction management, REST APIs, and a cloud-based architecture using Amazon EC2, Application Load Balancer, and RDS.
# AWS Three-Tier Banking Application

A cloud-hosted banking application built using React.js, Node.js, Express.js, and Amazon RDS (MySQL), following AWS Three-Tier Architecture.

## Overview

This project demonstrates how a web application can be deployed on AWS using separate presentation, application, and database layers.

The application allows users to manage financial transactions through a React-based interface, with backend APIs and a MySQL database hosted on AWS.

## Architecture

The application follows a three-tier architecture:

1. **Web Tier:** React.js frontend hosted on Amazon EC2 and served using Nginx.
2. **Application Tier:** Node.js and Express.js backend hosted on a private EC2 instance.
3. **Database Tier:** Amazon RDS for MySQL to store transaction records.

An internal Application Load Balancer routes requests to the application tier.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST APIs

### Database
- Amazon RDS
- MySQL

### AWS Services
- Amazon EC2
- Application Load Balancer
- Amazon RDS
- Amazon VPC
- Security Groups
- Nginx

## Features

- Responsive banking application interface
- Transaction management
- Add and retrieve transactions
- Backend REST API integration
- MySQL database connectivity
- AWS-based three-tier deployment

## Project Structure

```text
web-tier/
├── public/
├── src/
│   ├── components/
│   ├── services/
│   │   └── transactionApi.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── global.js
│   └── theme.js
├── package.json
├── package-lock.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js and npm
- Git

### Clone the Repository

```bash
git clone https://github.com/Shreya-cat/aws-three-tier-banking-application.git
cd aws-three-tier-banking-application
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm start
```

## Security Notes

- Database credentials and AWS secrets must never be committed.
- Environment-specific configuration should be kept outside source control.
- The application uses AWS infrastructure for deployment.

## Future Enhancements

- User authentication and authorization
- Income and expense categorization
- Financial analytics dashboard
- Transaction history filtering
- Improved UI themes and customization
- Secure account management

## Author

**Shreya Panekar**

GitHub: [@Shreya-cat](https://github.com/Shreya-cat)
>>>>>>> 2a9c23616c2999ec6e0b43f237f06ceae5acfbf4
