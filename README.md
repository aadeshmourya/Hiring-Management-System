# Hiring Management System - Form Module

A modern job application form system built with Next.js, designed to streamline the recruitment process by providing an intuitive interface for job seekers to view available positions and submit applications.

## 📋 Overview

The Form Module is a comprehensive application management system that includes:

- **Job Listings**: Browse available job positions with detailed descriptions
- **Application Form**: Multi-step form for collecting applicant information
- **Resume Upload**: Secure resume file uploads
- **Form Validation**: Real-time validation using Zod schema validation
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org) 16.2.6 with React 19
- **Form Management**: [React Hook Form](https://react-hook-form.com) 7.77.0 with Zod validation
- **Styling**: [Tailwind CSS](https://tailwindcss.com) 4
- **Icons**: [Lucide React](https://lucide.dev) & React Icons
- **Type Safety**: TypeScript 5
- **Linting**: ESLint 9

## 📁 Project Structure

```
src/
├── app/                              # Next.js app directory
│   ├── page.tsx                      # Home page
│   ├── layout.tsx                    # Root layout
│   ├── globals.css                   # Global styles
│   └── careers/
│       ├── page.tsx                  # Job listings page
│       └── [jobId]/
│           ├── page.tsx              # Job detail page
│           └── apply/
│               └── page.tsx          # Application form page
├── Components/
│   ├── ApplicationForm/              # Multi-step application form
│   │   ├── ApplicationForm.tsx       # Main form component
│   │   ├── PersonalInfo.tsx          # Personal information step
│   │   ├── Education.tsx             # Education details step
│   │   ├── Experience.tsx            # Work experience step
│   │   ├── UploadResume.tsx          # Resume upload step
│   │   └── SubmitButton.tsx          # Form submission button
│   └── Career/
│       └── JobAccordion.tsx          # Job listing accordion
└── data/
    └── jobs.ts                       # Job listings data
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Form-Module
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📝 Available Scripts

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check code quality

## ✨ Features

### Job Listings
- View all available job positions
- Accordion-based job details display
- Quick access to application form

### Application Form
- **Multi-step form** with validation:
  1. Personal Information (name, email, phone, location)
  2. Education Details
  3. Work Experience
  4. Resume Upload
  5. Final Submission

- **Form Validation**: Zod schema ensures data integrity
- **Error Handling**: Clear error messages for form fields
- **File Upload**: Support for resume uploads

### Responsive Design
- Mobile-first approach using Tailwind CSS
- Adaptive layouts for all screen sizes
- Accessible UI components

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for any environment-specific configuration:

```env
NEXT_PUBLIC_API_URL=your_api_url
```

### Tailwind CSS

Tailwind configuration can be found in `tailwind.config.ts` (if needed).

## 📦 Dependencies

### Production
- `next` - React framework
- `react` & `react-dom` - UI library
- `react-hook-form` - Form state management
- `@hookform/resolvers` - Form validation resolvers
- `zod` - Schema validation
- `tailwindcss` - Utility-first CSS
- `lucide-react` - Icon library
- `react-icons` - Additional icons

### Development
- TypeScript - Type safety
- ESLint - Code linting
- Tailwind CSS PostCSS plugin

## 🎨 Styling

This project uses Tailwind CSS for styling. All styles are utility-based and can be customized in:
- `tailwind.config.ts` - Tailwind configuration
- `postcss.config.mjs` - PostCSS configuration
- `src/app/globals.css` - Global styles

## 🚢 Deployment

### Deploy on Vercel (Recommended)

The easiest way to deploy your Next.js app is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com/new)
3. Vercel will automatically detect Next.js and optimize the build
4. Your site will be live!

### Deploy Elsewhere

For other hosting options, build the application:

```bash
npm run build
npm start
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Hook Form Documentation](https://react-hook-form.com)
- [Zod Validation](https://zod.dev)
- [Tailwind CSS](https://tailwindcss.com)

## 📄 License

This project is part of the Hiring Management System.

## 👥 Support

For questions or issues, please create an issue in the repository or contact the development team.
