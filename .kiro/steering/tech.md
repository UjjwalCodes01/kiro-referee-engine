# The Referee - Technical Architecture

## Technology Stack

### Frontend Framework: Next.js 15
**Decision Date:** January 8, 2026

**Why Next.js?**
- **Server-Side Rendering (SSR)**: Better for blog post SEO when sharing comparisons
- **API Routes**: Built-in backend for handling OpenAI API calls securely (keeping keys server-side)
- **Performance**: Automatic code splitting, image optimization
- **Developer Experience**: Hot reload, TypeScript support, great documentation
- **Deployment**: Vercel deployment is trivial (one-click)

**Alternatives Considered:**
1. **Streamlit**: Faster to build but poor for production UI/UX and no flexibility for custom design
2. **React + Vite**: No built-in API routes, would need separate Express server
3. **Plain HTML/JS**: Would require writing too much boilerplate

**Kiro's Role:**
- Asked Kiro: "Create Next.js project structure for comparison tool"
- Generated boilerplate in ~2 minutes vs 15 minutes manually

---

### UI Library: Tailwind CSS
**Decision Date:** January 8, 2026

**Why Tailwind?**
- **Rapid Prototyping**: Utility classes allow quick UI iteration
- **No CSS File Management**: No need to create separate stylesheets
- **Responsive by Default**: Mobile-first breakpoints built-in
- **Next.js Integration**: Pre-configured in create-next-app

**Alternatives Considered:**
1. **Material-UI**: Too heavy, opinionated design
2. **Bootstrap**: Outdated look, harder to customize
3. **Plain CSS**: Would slow down development significantly

---

### Visualization: Recharts
**Decision Date:** January 8, 2026

**Why Recharts?**
- **React Native**: Built specifically for React/Next.js
- **Declarative**: Easy to generate bar charts, radar charts from data
- **Customizable**: Can match our brand colors
- **Responsive**: Automatically adapts to screen size

**Charts Needed:**
1. **Bar Chart**: Compare Option A vs Option B scores
2. **Radar Chart**: Multi-dimensional trade-off visualization
3. **Line Chart**: Cost comparison over usage/time

**Alternatives Considered:**
1. **Chart.js**: Requires more imperative code, harder to integrate with React state
2. **D3.js**: Too complex for our use case, steep learning curve
3. **Victory**: Similar to Recharts but smaller community

---

### AI Engine: OpenAI GPT-4
**Decision Date:** January 8, 2026

**Why OpenAI API?**
- **Dynamic Comparisons**: Can handle ANY user question, not just pre-coded ones
- **Structured Output**: Can request JSON format for consistent scoring
- **Reasoning**: Provides explanations, not just scores
- **Cost-Effective**: ~$0.01-0.03 per comparison with GPT-4-turbo

**Prompt Strategy:**
```javascript
{
  "role": "system",
  "content": "You are The Referee, a technical comparison engine..."
}
{
  "role": "user", 
  "content": "Compare AWS Lambda vs EC2 given: {constraints}"
}
```

**Structured Response Format:**
```json
{
  "options": [
    {
      "name": "AWS Lambda",
      "score": 8.5,
      "breakdown": {
        "cost": 10,
        "performance": 7,
        "scalability": 9
      },
      "reasoning": "Lambda wins on cost because...",
      "tradeoffs": "However, cold starts may add 500ms latency..."
    }
  ],
  "recommendation": "For your low-traffic scenario, Lambda is better",
  "breakeven": "If requests exceed 2M/month, consider EC2"
}
```

**Alternatives Considered:**
1. **Hardcoded Logic**: Limited to 2-3 comparisons, not scalable
2. **Claude API**: Similar capabilities but OpenAI has better JSON mode
3. **Local LLM (Ollama)**: Too slow for real-time responses

---

### State Management: React Context + useState
**Decision Date:** January 8, 2026

**Why Simple State?**
- **No Over-Engineering**: Tool is not complex enough to need Redux/Zustand
- **React Context**: Share user constraints across components
- **useState**: Local component state for sliders, inputs

**When We'd Upgrade:**
- If we add multi-page comparison history
- If we add team collaboration features

---

### Deployment: Vercel
**Decision Date:** January 8, 2026

**Why Vercel?**
- **Made for Next.js**: Zero-config deployment
- **Environment Variables**: Secure place for OpenAI API key
- **Edge Functions**: Fast API route execution
- **Free Tier**: Generous limits for demo project
- **Custom Domains**: Easy to add later

**Alternatives Considered:**
1. **Netlify**: Good but Vercel is optimized for Next.js
2. **AWS Amplify**: More complex setup
3. **Docker + AWS EC2**: Overkill for this project

---

## Project Structure

```
refree/
├── .kiro/
│   ├── steering/
│   │   ├── product.md          # This file defines the vision
│   │   └── tech.md             # This file (architecture decisions)
│   └── prompts.md              # Actual Kiro conversations
│
├── frontend/                   # Next.js application
│   ├── app/
│   │   ├── api/
│   │   │   └── compare/        # API route for OpenAI calls
│   │   │       └── route.js
│   │   ├── layout.js           # Root layout
│   │   └── page.js             # Home page
│   │
│   ├── components/
│   │   ├── ComparisonForm.jsx  # User constraint inputs
│   │   ├── ScoreCard.jsx       # Display option scores
│   │   ├── TradeoffChart.jsx   # Recharts visualization
│   │   └── ExplanationPanel.jsx # AI reasoning display
│   │
│   ├── lib/
│   │   ├── openai.js           # OpenAI client setup
│   │   └── prompts.js          # Prompt templates
│   │
│   ├── public/                 # Static assets
│   ├── .env.local              # Environment variables (API keys)
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md                   # Setup instructions
```

---

## Data Flow Architecture

### User Journey
1. **Input**: User enters "Compare X vs Y" + adjusts constraint sliders
2. **Validation**: Check inputs are valid (budget > 0, etc.)
3. **API Call**: Send to `/api/compare` (Next.js API route)
4. **Server-Side**: API route calls OpenAI with structured prompt
5. **Response**: Parse JSON response from OpenAI
6. **Render**: Display scores in charts + explanation panels
7. **Interaction**: User adjusts sliders → recalculate → update UI

### Security
- **API Key**: Stored in `.env.local`, never exposed to client
- **Rate Limiting**: Prevent abuse (max 10 requests/minute per IP)
- **Input Sanitization**: Validate all user inputs before sending to OpenAI

---

## Performance Considerations

### Frontend
- **Code Splitting**: Next.js automatically splits by route
- **Image Optimization**: Use Next.js `<Image>` component
- **Lazy Loading**: Load charts only when needed

### API
- **Caching**: Cache common comparisons (e.g., "Lambda vs EC2") for 1 hour
- **Streaming**: Consider OpenAI streaming for faster perceived response
- **Timeouts**: 10-second timeout for OpenAI API calls

### Target Metrics
- **First Contentful Paint (FCP)**: < 1.5s
- **Time to Interactive (TTI)**: < 3s
- **API Response**: < 3s (including OpenAI call)

---

## Development Workflow

### Phase 1: Setup (January 8, 2026 - Morning)
- [x] Create Next.js project
- [x] Set up Tailwind CSS
- [ ] Install Recharts
- [ ] Configure OpenAI API

### Phase 2: Core Features (January 8, 2026 - Afternoon)
- [ ] Build ComparisonForm component
- [ ] Implement /api/compare route
- [ ] Create visualization components
- [ ] Test with 2-3 example comparisons

### Phase 3: Polish (January 9, 2026)
- [ ] Add loading states
- [ ] Error handling
- [ ] Mobile responsiveness
- [ ] Dark mode (optional)

### Phase 4: Documentation (January 10, 2026)
- [ ] Update .kiro/prompts.md with actual Kiro conversations
- [ ] Write comprehensive README
- [ ] Take screenshots for blog post

### Phase 5: Deployment (January 10, 2026)
- [ ] Deploy to Vercel
- [ ] Test production build
- [ ] Verify API keys work in production

---

## Testing Strategy

### Manual Testing Checklist
- [ ] Test "AWS Lambda vs EC2" comparison
- [ ] Test "PostgreSQL vs MongoDB" comparison
- [ ] Test custom user input "React vs Angular"
- [ ] Test with invalid inputs (negative numbers)
- [ ] Test on mobile device
- [ ] Test with slow internet (throttle to 3G)

### Edge Cases
- What if user asks "Compare X vs X" (same option)?
- What if OpenAI API is down?
- What if user enters extremely long text?

---

## Kiro Acceleration Points

### Where Kiro Saved Time
1. **Boilerplate Generation**: Next.js project structure (15 min → 2 min)
2. **Component Templates**: React component stubs (30 min → 5 min)
3. **OpenAI Integration**: API route setup (45 min → 10 min)
4. **Prompt Engineering**: Structured JSON prompt template (60 min → 15 min)
5. **Visualization**: Recharts chart configurations (40 min → 10 min)

**Total Time Saved (Estimated)**: ~3 hours out of 8-hour build

### Documented in .kiro/prompts.md
- Timestamps showing when Kiro was invoked
- Actual prompts sent to Kiro
- Code snippets generated by Kiro
- Manual tweaks made after Kiro's suggestions

---

## Future Technical Improvements

### Post-Challenge (v2.0)
1. **Database**: Add Supabase to store user comparison history
2. **Authentication**: NextAuth.js for user accounts
3. **Real-Time Pricing**: Integrate AWS/GCP pricing APIs
4. **AI Fine-Tuning**: Train custom model on tech comparison data
5. **Multi-Language**: i18n support for global users

### Scalability
- If traffic grows, add Redis caching for API responses
- Consider edge functions for global low-latency
- Add analytics (PostHog or Plausible)

---

*Last Updated: January 8, 2026*
*Stack: Next.js + Tailwind + Recharts + OpenAI GPT-4*
*Deployment: Vercel*
