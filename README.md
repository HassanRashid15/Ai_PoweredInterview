# AI-Powered Interview System

A comprehensive AI-powered technical interview system for software house recruitment, built with Next.js and integrated with AIML API.

## Features

- 🤖 **AI-Generated Questions**: Personalized interview questions based on selected technology stacks
- 📊 **Real-time Evaluation**: Instant AI-powered feedback and scoring
- 🎯 **Multi-Stack Support**: Covers Frontend, Backend, Mobile, DevOps, Database, and Cloud technologies
- ⏱️ **Dynamic Timing**: Difficulty-based time limits for each question
- 🎚️ **Difficulty Levels**: Beginner, Intermediate, Advanced, and Expert levels
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean, professional interface built with Tailwind CSS
- ⚡ **Fast Performance**: Optimized with Next.js 15 and modern React patterns

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **AI Integration**: AIML API (GPT-4o-mini)
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- AIML API key (get one at [aimlapi.com](https://aimlapi.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the client directory:
   ```bash
   cp env.example .env.local
   ```
   Then edit `.env.local` and replace `your_aiml_api_key_here` with your actual API key.

4. **Get your AIML API key**
   - Visit [https://aimlapi.com/](https://aimlapi.com/)
   - Sign up for an account
   - Navigate to API Keys section
   - Copy your API key and paste it in `.env.local`

5. **Run the development server**
```bash
npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
client/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── TechStackSelector.tsx
│   │   ├── QuestionCard.tsx
│   │   ├── ResultsCard.tsx
│   │   └── LoadingSpinner.tsx
│   ├── context/             # React Context for state management
│   │   └── InterviewContext.tsx
│   ├── lib/                 # Utility functions and API clients
│   │   ├── aiml-api.ts
│   │   └── tech-stacks.ts
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── interview/           # Interview page
│   │   └── page.tsx
│   ├── results/             # Results page
│   │   └── page.tsx
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Landing page
├── public/                  # Static assets
├── package.json
└── README.md
```

## Usage

### For Candidates

1. **Start Interview**: Fill in your name, email, select technology stacks, and choose difficulty level
2. **Answer Questions**: Respond to AI-generated questions within the time limit
3. **Get Feedback**: Receive instant evaluation and detailed feedback
4. **View Results**: See your overall score, time spent, and comprehensive feedback

### Difficulty Levels

- **🌱 Beginner**: 3 questions, 5 minutes each (15 minutes total)
- **🚀 Intermediate**: 4 questions, 7 minutes each (28 minutes total)
- **⚡ Advanced**: 5 questions, 10 minutes each (50 minutes total)
- **🔥 Expert**: 6 questions, 15 minutes each (90 minutes total)

### For Recruiters

1. **Review Responses**: Access detailed candidate responses and AI evaluations
2. **Score Analysis**: View comprehensive scoring and feedback
3. **Technology Assessment**: See how candidates perform across different tech stacks

## Supported Technologies

### Frontend
- React, Next.js, Vue.js, Angular
- TypeScript, Tailwind CSS

### Backend
- Node.js, Express.js, Python, Django
- FastAPI, Java, Spring Boot, C#, .NET

### Mobile
- React Native, Flutter, Swift, Kotlin

### DevOps & Cloud
- Docker, Kubernetes, AWS, Azure, Google Cloud

### Database
- PostgreSQL, MongoDB, Redis, MySQL

## API Integration

The system integrates with AIML API for:
- **Question Generation**: Creates personalized technical questions
- **Answer Evaluation**: Provides detailed feedback and scoring
- **Overall Assessment**: Generates comprehensive interview summaries

## Customization

### Adding New Technologies

1. Edit `app/lib/tech-stacks.ts`
2. Add new technology objects with proper categorization
3. Update the UI components as needed

### Modifying Question Generation

1. Edit `app/lib/aiml-api.ts`
2. Customize the prompt templates
3. Adjust the AI model parameters

### Styling Changes

1. Modify `app/globals.css` for global styles
2. Update component-specific styles in individual files
3. Customize Tailwind configuration if needed

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_AIML_API_KEY` | Your AIML API key | Yes |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Email: hr@company.com
- Documentation: [Project Wiki]
- Issues: [GitHub Issues]

## Acknowledgments

- [AIML API](https://aimlapi.com/) for AI integration
- [Next.js](https://nextjs.org/) for the framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide React](https://lucide.dev/) for icons