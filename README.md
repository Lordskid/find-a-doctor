Find a Doctor
A responsive doctor directory and appointment booking application built with Next.js and TypeScript.

Features
* Browse a directory of doctors.
* Search doctors by name or specialty.
* Filter doctors by medical specialty.
* View individual doctor profiles.
* Book appointments through a validated form.
* Responsive design for desktop, tablet and mobile devices.
* Mobile navigation with a hamburger menu.

Technologies Used
* Next.js
* React
* TypeScript
* Tailwind CSS
* JSON for local doctor data
* Git and GitHub

Getting Started

Prerequisites
* Node.js
* npm

Installation

Clone the repository:

git clone https://github.com/Lordskid/-find-a-doctor.git

Navigate into the project:

cd -find-a-doctor

Install dependencies:

npm install

Start the development server:

npm run dev

Open http://localhost:3000 in your browser.

Project Structure

src/
├── app/
│   ├── doctors/
│   │   └── [id]/
│   │       └── page.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── AppointmentForm.tsx
│   ├── DoctorsSection.tsx
│   ├── Hero.tsx
│   └── Navbar.tsx
└── data/
    └── doctors.json

Data

Doctor information is currently stored in a local JSON file. Appointment submissions display a confirmation message but are not stored in a database.


Author

Lordskid