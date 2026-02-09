import { AlertTriangle, FileText, Building2, BookOpen, Info } from "lucide-react";

interface SOPResponse {
  officialAnswer: string;
  department: string;
  evidence: string;
  explanation: string;
}

interface ResponseDisplayProps {
  response: SOPResponse | null;
  isLoading: boolean;
}

export function ResponseDisplay({ response, isLoading }: ResponseDisplayProps) {
  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border border-border p-8 healthcare-shadow">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="h-8 w-8 animate-pulse-subtle rounded-full bg-primary/20" />
          <p className="text-sm text-muted-foreground">Retrieving SOP guidance...</p>
        </div>
      </div>
    );
  }

  if (!response) {
    return (
      <div className="bg-card rounded-lg border border-border border-dashed p-8 healthcare-shadow">
        <div className="flex flex-col items-center justify-center space-y-3 text-center">
          <FileText className="h-10 w-10 text-muted-foreground/50" />
          <div>
            <p className="text-sm font-medium text-muted-foreground">No response yet</p>
            <p className="text-xs text-muted-foreground/70 mt-1">
              Select your context and ask a question to receive SOP guidance
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Official SOP Answer - Most Prominent */}
      <div className="bg-sop-answer rounded-lg border-2 border-sop-answer-border p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
            <FileText className="h-4 w-4 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
              Official SOP Answer
            </h3>
            <p className="text-base font-semibold text-foreground leading-relaxed">
              {response.officialAnswer}
            </p>
          </div>
        </div>
      </div>

      {/* Metadata Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Department */}
        <div className="bg-sop-metadata rounded-lg border border-border p-4">
          <div className="flex items-start gap-3">
            <Building2 className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                Department
              </h4>
              <p className="text-sm text-foreground">{response.department}</p>
            </div>
          </div>
        </div>

        {/* Evidence / SOP Reference */}
        <div className="bg-sop-metadata rounded-lg border border-border p-4">
          <div className="flex items-start gap-3">
            <BookOpen className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                Evidence / SOP Reference
              </h4>
              <p className="text-sm text-foreground">{response.evidence}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div className="bg-sop-explanation rounded-lg border border-border p-4">
        <div className="flex items-start gap-3">
          <Info className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
              Explanation
              <span className="ml-2 font-normal normal-case text-muted-foreground/70">
                (For understanding only)
              </span>
            </h4>
            <p className="text-sm text-foreground/80 leading-relaxed">
              {response.explanation}
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-sop-disclaimer rounded-lg border border-border p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-4 w-4 text-warning mt-0.5 shrink-0" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="font-semibold">Disclaimer:</span> The SOP answer is authoritative. 
            The explanation is AI-generated for understanding only and must not be used for 
            clinical decision-making.
          </p>
        </div>
      </div>
    </div>
  );
}
