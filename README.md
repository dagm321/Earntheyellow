# EarntheYellow

Independent Political Analysis Platform focused on understanding power, systems, and historical patterns in Ethiopia.

## Overview

EarntheYellow is a modern, high-quality website for a political analysis platform. It provides neutral, structured analysis of political systems, explaining why political outcomes happen by examining institutions, state capacity, and long-term historical dynamics.

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose

## Features

- Modern, responsive UI with smooth animations
- Article management with categories
- Newsletter subscription
- Contact form
- Category filtering and search
- Professional think-tank aesthetic

## Project Structure

```
earntheyellow/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Layout/     # Navbar, Footer
│   │   │   ├── Home/       # Hero, FeaturedSection, etc.
│   │   │   ├── About/      # About, Philosophy
│   │   │   ├── Articles/   # ArticleCard, ArticleList, etc.
│   │   │   ├── SelectedWorks/
│   │   │   └── Contact/
│   │   ├── context/        # React Context (ArticleContext)
│   │   ├── pages/          # Page components
│   │   └── utils/          # API utilities
│   └── public/
├── server/                 # Express backend
│   ├── config/             # Database config
│   ├── controllers/        # Route controllers
│   ├── models/             # Mongoose models
│   └── routes/             # API routes
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm run install:all
```

3. Set up environment variables:

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/earntheyellow
```

4. Start the development server:

```bash
npm run dev
```

This will start both the frontend (http://localhost:3000) and backend (http://localhost:5000).

## Environment Variables

### Server (.env in /server)

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/earntheyellow |

## API Endpoints

### Articles
- `GET /api/articles` - Get all articles (with optional filters)
- `GET /api/articles/:slug` - Get article by slug
- `GET /api/articles/categories` - Get categories with counts
- `POST /api/articles` - Create new article
- `PUT /api/articles/:id` - Update article
- `DELETE /api/articles/:id` - Delete article

### Subscribers
- `POST /api/subscribers` - Subscribe to newsletter
- `GET /api/subscribers` - Get all subscribers
- `DELETE /api/subscribers/:email` - Unsubscribe

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts
- `PUT /api/contact/:id/respond` - Mark as responded

## Article Structure

Each article follows a structured format:

1. **Title** - Clear, descriptive title
2. **Abstract** - Brief summary
3. **System Definition** - Define the political system
4. **Structural Analysis** - Examine institutional arrangements
5. **Historical Context** - Trace development and path dependencies
6. **Evidence/Data** - Present supporting data
7. **Conclusion** - Evidence-based conclusions
8. **References** - Source citations

## Categories

- Social Structures
- Historical Structures
- Theory & Frameworks
- Deep Reports

## Design

The platform features:
- Primary color: Yellow (#FBBF24)
- Dark theme with professional aesthetic
- Smooth animations using Framer Motion
- Responsive design for all devices
- Clean typography with Inter font

## License

MIT License
