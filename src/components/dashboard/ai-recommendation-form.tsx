'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateRecommendations } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Wand2, LoaderCircle } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  recommendations: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Get AI Recommendations
        </>
      )}
    </Button>
  );
}

export default function AiRecommendationForm({
  userPortfolio,
  marketTrends,
}: {
  userPortfolio: string;
  marketTrends: string;
}) {
  const [state, formAction] = useFormState(generateRecommendations, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        title: 'Error',
        description: state.error,
        variant: 'destructive',
      });
    }
  }, [state.error, toast]);


  return (
    <div className="space-y-4">
      <form action={formAction}>
        <input type="hidden" name="userPortfolio" value={userPortfolio} />
        <input type="hidden" name="marketTrends" value={marketTrends} />
        <SubmitButton />
      </form>
      {state.recommendations && (
        <Card className="bg-secondary">
          <CardContent className="p-4">
            <p className="text-sm text-secondary-foreground whitespace-pre-wrap">{state.recommendations}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
