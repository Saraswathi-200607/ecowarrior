'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/ai-voice-translator.ts';
import '@/ai/flows/ai-voice-assistant.ts';
import '@/ai/flows/analyze-eco-task-image.ts';
import '@/ai/flows/generate-learning-content.ts';
import '@/ai/flows/generate-video-flow.ts';
import '@/ai/flows/eco-bot-flow.ts';
import '@/ai/flows/analyze-local-environment.ts';
import '@/ai/flows/game-master-flow.ts';
