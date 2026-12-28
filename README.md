# FitBook – Fitness Class Booking Application

**Module:** 5COSC026W – Advanced Client-Side Development  
**Student:** Jonathan Alegbe  
**Student ID:** W21551240
**Domain:** Fitness Class Booking

## Live Application and Repository

- **Live application:** https://orezi100410.github.io/client-side-coursework/
- **GitHub repository:** https://github.com/orezi100410/client-side-coursework

## Project Overview

FitBook is a responsive fitness class booking application developed using React, TypeScript and Vite. It allows users to browse available fitness classes, register and log in, book classes and manage their bookings.

## Features Implemented

- Responsive navigation and page layouts.
- Fitness classes loaded from a JSON file.
- Loading, error and empty states.
- User registration, login and logout.
- Protected bookings page.
- Create, view, update and cancel bookings.
- Booking data managed using Zustand.
- Authentication state managed using Zustand.
- Form validation and user feedback.
- Reusable components.
- Responsive layouts for mobile and desktop.
- Unit and component-level tests using Vitest.

## Technologies Used

- React
- TypeScript
- Vite
- React Router
- Zustand
- CSS
- Vitest
- React Testing Library
- Git and GitHub

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/orezi100410/client-side-coursework.git
```

Move into the project directory:

```bash
cd client-side-coursework
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run the tests:

```bash
npm test
```

Create a production build:

```bash
npm run build
```

Deploy to GitHub Pages:

```bash
npm run deploy
```

## JSON Data Structure

Fitness class information is stored in:

`public/data/classes.json`

The application retrieves the data through the service layer in `src/services/classesService.ts`.

Each fitness class contains information such as:

- `id`: Unique class identifier.
- `name`: Fitness class name.
- `description`: Class description.
- `trainer`: Trainer's name.
- `date`: Scheduled date.
- `time`: Scheduled time.
- `duration`: Duration in minutes.
- `difficulty`: Class difficulty level.
- `capacity`: Maximum number of participants.
- `bookedCount`: Number of existing bookings.

## Screenshots

Add screenshots of the following pages:

- Homepage
- Classes page
- Login page
- Registration page
- My Bookings page
- Mobile layout

*Screenshots will be added to the project documentation.*

## Authentication and Security

FitBook uses simulated authentication for demonstration purposes. Authentication information and a dummy token are managed using Zustand and browser local storage.

This is not production-grade authentication. User credentials are stored in local storage without encryption, so only dummy demonstration accounts should be used. A real application should use secure server-side authentication and appropriate password hashing.

## Reflection

Developing FitBook has helped me understand how to build a responsive single-page application using React and TypeScript. I chose the fitness booking domain because it allowed me to demonstrate different client-side development concepts through a practical application.

One of the main challenges was managing application state across different pages, particularly when users created, updated or cancelled bookings. I addressed this by using Zustand for global booking and authentication state, while keeping page-specific interactions in local component state.

Another challenge was retrieving fitness class information from a JSON file and handling loading and error states. I created a separate service layer to manage the data request. During deployment, I also encountered an issue where the JSON file could not be loaded on GitHub Pages because of an incorrect asset path. I resolved this by using Vite's base URL when fetching the file.

I learned how reusable components, TypeScript interfaces, routing, form validation and automated testing contribute to a more organised and maintainable application. I also improved my understanding of responsive design and accessibility, including keyboard navigation and visible focus indicators.

With more time, I would improve the authentication system by introducing a proper backend, secure password storage and real user accounts. I would also consider adding payment functionality and allowing users to view their booking history.

I used ChatGPT as a learning and development assistant to help understand errors, review code, improve CSS and accessibility, develop tests and troubleshoot deployment. Approximately [insert your honest estimate]% of the submitted code was influenced by AI assistance. I reviewed and tested the changes and worked through the implementation to understand how the application functions.

## AI Use Declaration

**AI tool used:** ChatGPT.

**Purpose:** Learning support, debugging, code explanations, CSS and accessibility improvements, test guidance, and deployment troubleshooting.

**Approximate proportion of submitted code influenced:** [Insert your honest estimate].
