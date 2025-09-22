'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { analyzeEcoTaskImage, type AnalyzeEcoTaskImageOutput } from '@/ai/flows/analyze-eco-task-image';
import { Loader2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

const formSchema = z.object({
  taskDescription: z.string().min(10, 'Please describe your task in more detail.'),
  image: z.any().refine((files) => files?.length == 1, 'Image is required.'),
});

interface TaskSubmissionFormProps {
    taskTitle: string;
    isOpen: boolean;
    onClose: () => void;
}

export function TaskSubmissionForm({ taskTitle, isOpen, onClose }: TaskSubmissionFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeEcoTaskImageOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      taskDescription: '',
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const file = values.image[0];
      const photoDataUri = await toBase64(file);
      
      const analysisResult = await analyzeEcoTaskImage({
        photoDataUri,
        taskDescription: values.taskDescription,
      });

      setResult(analysisResult);
    } catch (error) {
      console.error('Task submission error:', error);
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: 'Could not analyze your image. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCloseResult = () => {
    setResult(null);
    onClose();
    form.reset();
    setPreview(null);
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle>Submit: {taskTitle}</DialogTitle>
            <DialogDescription>Upload a photo of your work to get feedback and earn points!</DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="taskDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Task Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="I planted a small mango tree in my backyard..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="image"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Upload Photo</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="image/*"
                          className="file:text-primary file:font-semibold"
                          onChange={(e) => {
                            field.onChange(e.target.files);
                            handleFileChange(e);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {preview && (
                  <div className="relative w-full h-48 mt-4 border rounded-md">
                    <Image src={preview} alt="Image preview" layout="fill" objectFit="contain" className="rounded-md" />
                  </div>
                )}
                <DialogFooter>
                    <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        Analyze My Work
                    </Button>
                </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!result} onOpenChange={handleCloseResult}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl text-primary">
              <Sparkles />
              Awesome Work!
            </DialogTitle>
            <DialogDescription>
              Here&apos;s the impact of your eco-friendly action.
            </DialogDescription>
          </DialogHeader>
          {result && (
            <div className="mt-4 space-y-6 max-h-[70vh] overflow-y-auto pr-4">
                <div>
                    <h3 className="font-bold text-lg text-primary">Feedback</h3>
                    <p className="text-muted-foreground">{result.feedback}</p>
                </div>
                <div>
                    <h3 className="font-bold text-lg text-primary">Explanation</h3>
                    <p className="text-muted-foreground">{result.explanation}</p>
                </div>
                <div>
                    <h3 className="font-bold text-lg text-primary">Watch & Learn</h3>
                    <div className="aspect-video bg-muted/50 rounded-lg mt-2 flex items-center justify-center">
                        <p className="text-sm text-center p-4">
                          An animation explaining this concept would appear here.
                          <br/>
                          <a href={result.animatedUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">{result.animatedUrl}</a>
                        </p>
                    </div>
                </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
