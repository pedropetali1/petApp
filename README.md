# Pet Care Diagnosis Application

A smart pet health diagnosis application built with Next.js that helps pet owners identify potential health issues early and get expert recommendations for their pet's well-being.

## 🐾 What It Does

This application provides a comprehensive pet health diagnosis system that:

- **Collects Pet Information**: Gathers detailed information about your pet including species, breed, age, weight, and other relevant details
- **Symptom Selection**: Allows you to select from a comprehensive database of symptoms organized by categories
- **Smart Diagnosis**: Uses an intelligent diagnosis engine to analyze symptoms and provide potential conditions with confidence scores
- **Emergency Detection**: Identifies emergency situations that require immediate veterinary attention
- **Detailed Results**: Provides detailed diagnosis results including:
  - Potential conditions with severity levels and confidence scores
  - Emergency status alerts
  - Veterinary recommendations
  - General care advice
  - Recommended actions for each condition
- **History Tracking**: Maintains a history of previous diagnoses
- **Export Options**: Allows printing, sharing, and saving diagnosis results

## 🏗️ Architecture

The application is built using:

- **Frontend**: Next.js 13 with React 18 and TypeScript
- **UI Components**: Radix UI primitives with custom styling
- **Styling**: Tailwind CSS with custom animations
- **Database**: Supabase for storing symptoms, conditions, and diagnosis data
- **State Management**: React hooks and context
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React icons

## 📁 Project Structure

```
├── app/                          # Next.js app directory
│   ├── diagnosis/               # Diagnosis flow pages
│   │   ├── page.tsx            # Main diagnosis page with tabs
│   │   └── result/             # Diagnosis results
│   ├── history/                # Diagnosis history
│   ├── auth/                   # Authentication pages
│   └── api/                    # API routes
├── components/                  # Reusable components
│   ├── diagnosis/              # Diagnosis-specific components
│   │   ├── PetInfoForm.tsx     # Pet information form
│   │   ├── SymptomSelector.tsx # Symptom selection interface
│   │   └── DiagnosisSummary.tsx # Diagnosis summary and results
│   └── ui/                     # UI component library
├── lib/                        # Utility libraries
│   ├── diagnosisEngine.ts      # Core diagnosis logic
│   ├── supabaseClient.ts       # Database client
│   ├── types.ts               # TypeScript type definitions
│   └── utils.ts               # Utility functions
└── hooks/                      # Custom React hooks
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn package manager
- Supabase account and project

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pet-care-diagnosis
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase Database**
   
   Create the following tables in your Supabase database:

   **Symptoms Table:**
   ```sql
   CREATE TABLE symptoms (
     id SERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     description TEXT,
     category VARCHAR(100) NOT NULL,
     severity VARCHAR(20) CHECK (severity IN ('mild', 'moderate', 'severe')),
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

   **Conditions Table:**
   ```sql
   CREATE TABLE conditions (
     id SERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     description TEXT,
     symptom_ids INTEGER[],
     is_emergency BOOLEAN DEFAULT FALSE,
     treatment TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

5. **Populate the database with sample data**
   
   Add symptoms and conditions data to your Supabase tables. The application expects symptoms to be categorized (e.g., "Behavioral", "Physical", "Digestive") and conditions to have associated symptom IDs.

### Running the Application

1. **Development mode**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000) in your browser.

2. **Production build**
   ```bash
   npm run build
   npm run start
   # or
   yarn build
   yarn start
   ```

3. **Linting**
   ```bash
   npm run lint
   # or
   yarn lint
   ```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Yes |

### Database Schema

The application requires two main tables:

- **symptoms**: Stores all available symptoms with categories and severity levels
- **conditions**: Stores medical conditions with associated symptoms and treatment information

## 🎯 Usage

1. **Start a New Diagnosis**
   - Navigate to the diagnosis page
   - Fill in your pet's information (species, breed, age, etc.)

2. **Select Symptoms**
   - Browse symptoms by category
   - Use the search function to find specific symptoms
   - Select all relevant symptoms your pet is experiencing

3. **Review Summary**
   - Review your pet's information and selected symptoms
   - Get a preliminary assessment

4. **View Results**
   - Get detailed diagnosis results with potential conditions
   - See confidence scores and severity levels
   - Receive veterinary recommendations
   - Access emergency alerts if applicable

5. **Save and Share**
   - Print the diagnosis report
   - Save for future reference
   - Share with your veterinarian

## 🛠️ Key Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Accessibility**: Built with accessibility best practices
- **Type Safety**: Full TypeScript implementation
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Real-time Search**: Fast symptom search and filtering
- **Emergency Detection**: Automatic identification of emergency conditions
- **Confidence Scoring**: AI-powered confidence scores for each potential condition

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚠️ Disclaimer

This application is for informational purposes only and should not replace professional veterinary advice. Always consult with a qualified veterinarian for proper diagnosis and treatment of your pet's health conditions.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Contact the development team

## 🔄 Version History

- **v0.1.0**: Initial release with basic diagnosis functionality
- Features include pet information collection, symptom selection, and diagnosis results

---

**Built with ❤️ for pet owners everywhere**