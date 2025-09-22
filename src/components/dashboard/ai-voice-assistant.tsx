'use client';

import { useState, useRef, useEffect } from 'react';
import { Mic, Bot, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { aiVoiceAssistant } from '@/ai/flows/ai-voice-assistant';
import { useToast } from '@/hooks/use-toast';

export function AIVoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (audioRef.current && audioUrl) {
      audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
    }
  }, [audioUrl]);
  
  const handleStartRecording = async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorderRef.current = new MediaRecorder(stream);
        mediaRecorderRef.current.ondataavailable = (event) => {
          audioChunksRef.current.push(event.data);
        };
        mediaRecorderRef.current.onstop = handleProcessRecording;
        audioChunksRef.current = [];
        mediaRecorderRef.current.start();
        setIsRecording(true);
        setAudioUrl(null);
      } catch (err) {
        toast({
          variant: 'destructive',
          title: 'Microphone Error',
          description: 'Could not access the microphone. Please check your browser permissions.',
        });
        console.error('Microphone access denied:', err);
      }
    } else {
       toast({
          variant: 'destructive',
          title: 'Unsupported Browser',
          description: 'Your browser does not support the required audio features.',
        });
    }
  };

  const handleStopRecording = () => {
     if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }

  const handleProcessRecording = async () => {
      setIsProcessing(true);

      const mockQuery = "Tell me about the importance of planting trees for our environment and how it helps combat climate change.";

      try {
        const result = await aiVoiceAssistant({ query: mockQuery });
        setAudioUrl(result.media);
      } catch (error) {
        console.error('AI Voice Assistant error:', error);
        toast({
          variant: 'destructive',
          title: 'AI Assistant Error',
          description: 'Could not get a response from the assistant.',
        });
      } finally {
        setIsProcessing(false);
      }
  };

  const toggleRecording = () => {
    if (isRecording) {
      handleStopRecording();
    } else {
      handleStartRecording();
    }
  };

  return (
    <>
      <Button variant="ghost" size="icon" onClick={() => setIsOpen(true)}>
        <Bot className="h-5 w-5" />
        <span className="sr-only">AI Voice Assistant</span>
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>AI Voice Assistant</DialogTitle>
            <DialogDescription>
              Ask a question about the environment. I will answer with my voice.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center gap-6 py-8">
            <Button
              size="icon"
              className={`h-24 w-24 rounded-full transition-all duration-300 ${isRecording ? 'bg-red-500 hover:bg-red-600 scale-110 animate-pulse' : 'bg-primary hover:bg-primary/90'}`}
              onClick={toggleRecording}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <Loader2 className="h-10 w-10 animate-spin" />
              ) : (
                <Mic className="h-10 w-10" />
              )}
            </Button>
            <p className="text-sm text-muted-foreground">
              {isProcessing
                ? 'Thinking...'
                : isRecording
                ? 'Recording... Tap to stop.'
                : 'Tap to ask a question.'}
            </p>
             {audioUrl && <audio ref={audioRef} src={audioUrl} controls className="w-full mt-4" />}
          </div>
          <DialogFooter>
             <Button variant="outline" onClick={() => setIsOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
