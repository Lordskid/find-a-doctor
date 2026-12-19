Find a Doctor

A responsive doctor directory and appointment booking application built with Next.js, React, TypeScript, and Tailwind CSS.

Live Demo

Visit Find a Doctor

Features

* Browse a directory of doctors.
* Search doctors by name or specialty.
* Filter doctors by medical specialty.
* View individual doctor profiles.
* Book appointments through a validated form.
* Validate patient information and prevent past appointment dates.
* Display appointment confirmation after successful submission.
* Responsive design for desktop, tablet, and mobile devices.
* Mobile navigation with a hamburger menu.

Technologies Used

* Next.js
* React
* TypeScript
* Tailwind CSS
* JSON for local doctor data
* Git and GitHub
* Vercel for deployment

Getting Started

Prerequisites

Make sure you have the following installed:

* Node.js
* npm
* Git

Installation

1. Clone the repository

git clone https://github.com/Lordskid/find-a-doctor.git

2. Navigate into the project directory

cd find-a-doctor

3. Install dependencies

npm install

4. Start the development server

npm run dev

5. Open your browser

Visit:

http://localhost:3000

Project Structure

src/
├── app/
│   ├── doctors/
│   │   └── [id]/
│   │       └── page.tsx
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── AppointmentForm.tsx
│   ├── DoctorsSection.tsx
│   ├── Hero.tsx
│   └── Navbar.tsx
│
├── data/
│   └── doctors.json
│
└── types/
    └── doctor.ts

Data and Appointment Handling

Doctor information is currently stored in a local JSON file.

Appointment submissions are validated on the frontend and display a confirmation message after successful submission. Appointment information is not currently stored in a database.

Production Build

To create an optimized production build, run:

npm run build

Author

Lordskid
