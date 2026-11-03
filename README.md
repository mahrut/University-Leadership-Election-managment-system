# Debre Markos University Election Management System

A web-based platform developed as a **group final-year research project** to support and digitize the student leadership election process at Debre Markos University. The system helps organize election activities, manage candidate applications, support candidate manifesto presentations, and make election information and results accessible.

## Screenshots

### Public Home Page
![Debre Markos University Election Management System home page](screenshots/home-page.jpg)

### Application Screening Dashboard
![Application screening dashboard](screenshots/screening-page.jpg)

> To display these screenshots on GitHub, create a folder named `screenshots` in the repository and upload the two images using the exact filenames `home-page.jpg` and `screening-page.jpg`.

## Main Features

- **Election and position management:** Manage elections, leadership positions, and available vacancies.
- **Candidate applications:** Receive and manage applications for leadership positions.
- **Application screening:** Review applicant information and supporting documents, then accept or reject applications for the next stage.
- **Shortlisting:** Manage candidates who progress through the selection process.
- **Voting cards:** Support the voting process through voting-card management.
- **Manifesto presentations:** Integrate Jitsi video functionality to support online candidate manifesto presentations.
- **Election announcements and results:** Provide election-related information and make results available to users.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js |
| Database | PostgreSQL |
| Video integration | Jitsi |

## My Contribution

This was a collaborative final-year research project, and I participated in the full-stack development process with the team. My main areas of contribution were **backend development and database work**, while also participating in the broader full-stack implementation.

My contribution included working on the server-side functionality and the database aspects needed to support the system's election workflow and application-management features.

## Project Purpose

The project was intended to improve the organization of university student leadership elections by bringing key activities into one digital platform. It aims to reduce manual administrative work, make application screening more organized, support candidate communication through manifesto presentations, and improve access to election information.

## Repository Structure

The exact folder structure may vary depending on the project setup. The application is organized around these main parts:

- **Frontend:** React.js user interface.
- **Backend:** Node.js server and API functionality.
- **Database:** PostgreSQL data storage.
- **Screenshots:** Images demonstrating selected system pages.

## Getting Started

The setup commands and environment variables depend on the project's actual configuration. Before running the application:

1. Clone this repository.
2. Install the frontend and backend dependencies in their respective folders.
3. Create and configure the required environment variables.
4. Create or configure the PostgreSQL database.
5. Run any database setup or migration scripts provided in the project.
6. Start the backend and frontend using the scripts defined in their respective `package.json` files.

**Note:** Do not commit `.env` files, database passwords, API keys, private configuration, or real student/application data. Add sensitive files and generated folders such as `node_modules` to `.gitignore`.

## Project Information

- **Institution:** Debre Markos University
- **Project type:** Group final-year research project
- **Application type:** Web-based election management system
