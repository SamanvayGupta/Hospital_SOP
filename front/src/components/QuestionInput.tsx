import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2 } from "lucide-react";

interface QuestionInputProps {
  question: string;
  onQuestionChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  isDisabled: boolean;
}

export function QuestionInput({
  question,
  onQuestionChange,
  onSubmit,
  isLoading,
  isDisabled,
}: QuestionInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && !isDisabled && !isLoading) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 healthcare-shadow">
      <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
        Ask Your Question
      </h2>
      <div className="space-y-4">
        <Textarea
          value={question}
          onChange={(e) => onQuestionChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about hospital procedures (e.g., chest pain protocol, medication administration guidelines, patient admission process)"
          className="min-h-[120px] resize-none bg-background text-foreground placeholder:text-muted-foreground"
          disabled={isLoading}
        />
        <div className="flex justify-end">
          <Button
            onClick={onSubmit}
            disabled={isDisabled || isLoading}
            variant="healthcare"
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Ask SOP
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
