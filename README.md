# Directory CRM Platform

A modern directory and CRM platform built with Next.js 16, featuring buyer/seller profiles and integrated WhatsApp communication.

## Features

- Public directory with search and filters
- User profiles (Buyers & Sellers)
- WhatsApp integration (1-to-1 and bulk campaigns)
- Modern, minimal UI with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Better-Auth
- **Styling**: Tailwind CSS 4
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- pnpm (recommended) or npm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
pnpm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

Edit `.env` and add your database URL and other credentials.

4. Set up the database:

```bash
pnpm prisma generate
pnpm prisma db push
```

5. Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/                # Next.js App Router pages
├── components/         # Reusable React components
├── lib/               # Utilities and configurations
├── prisma/            # Database schema
└── public/            # Static assets
```

## Development

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Database

This project uses Prisma with PostgreSQL. Run migrations:

```bash
pnpm prisma generate
pnpm prisma db push
```

## License

MIT
