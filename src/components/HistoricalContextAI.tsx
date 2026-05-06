"use client";

import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { generateHistoricalContext } from "@/ai/flows/generate-historical-context";

interface HistoricalContextAIProps {
  entityType: 'year' | 'artist' | 'entry' | 'country' | 'national-final';
  query: string;
}

export function HistoricalContextAI({ entityType, query }: HistoricalContextAIProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchContext = async () => {
    setLoading(true);
    try {
      const result = await generateHistoricalContext({ entityType, query });
      setSummary(result.summary);
    } catch (error) {
      console.error("Failed to generate historical context", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-primary/20 bg-primary/5 shadow-sm overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold flex items-center gap-2 text-primary">
          <Sparkles className="h-4 w-4" />
          AI Historical Insight
        </CardTitle>
      </CardHeader>
      <CardContent>
        {summary ? (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed italic text-foreground/80">
              "{summary}"
            </p>
            <Button 
              variant="link" 
              size="sm" 
              className="px-0 h-auto text-primary" 
              onClick={() => setSummary(null)}
            >
              Regenerate?
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center py-4 space-y-4">
            <p className="text-xs text-muted-foreground">
              Discover a unique historical fact about {query} powered by AI.
            </p>
            <Button 
              onClick={fetchContext} 
              disabled={loading}
              className="bg-primary hover:bg-primary/90 rounded-full"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Sparkles className="h-4 w-4 mr-2" />
              )}
              {loading ? "Discovering..." : "Reveal Fact"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
