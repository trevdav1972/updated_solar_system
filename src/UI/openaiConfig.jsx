import OpenAI from 'openai';

const apiKey = import.meta.env.VITE_API_KEY;

const openai = new OpenAI({
  apiKey: apiKey,
  dangerouslyAllowBrowser: true,
  // organization: 'YOUR_ORG_ID', // Optional: Replace with your actual organization ID
  // project: 'YOUR_PROJECT_ID' // Optional: Replace with your actual project ID
});

export default openai;
