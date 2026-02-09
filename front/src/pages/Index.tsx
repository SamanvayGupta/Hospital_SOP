import { useState } from "react";
import { Header } from "@/components/Header";
import { ContextSelector } from "@/components/ContextSelector";
import { QuestionInput } from "@/components/QuestionInput";
import { ResponseDisplay } from "@/components/ResponseDisplay";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";

/* ================================
   Types
================================ */
interface SOPResponse {
  officialAnswer: string;
  department: string;
  evidence: string;
  explanation: string;
}

/* ================================
   API call (SAFE VERSION)
================================ */
async function askHospitalSOP(
  state: string,
  city: string,
  hospital: string,
  question: string
): Promise<SOPResponse> {
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const API_KEY = import.meta.env.VITE_BACKEND_API_KEY;

  // 🔍 TEMP DEBUG (remove later)
  console.log("ENV CHECK:", BACKEND_URL, API_KEY);

  if (!BACKEND_URL || !API_KEY) {
    throw new Error("Missing backend env variables");
  }

  const res = await axios.post(
    `${BACKEND_URL}/ask`,
    {
      state,
      city,
      hospital,
      question,
    },
    {
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
    }
  );

  return {
    officialAnswer: res.data.answer,
    department: res.data.department,
    evidence: res.data.evidence,
    explanation: res.data.explanation ?? "",
  };
}

/* ================================
   Page Component
================================ */
export default function Index() {
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [hospital, setHospital] = useState("");
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState<SOPResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { toast } = useToast();

  const handleStateChange = (value: string) => {
    setState(value);
    setCity("");
    setHospital("");
  };

  const handleCityChange = (value: string) => {
    setCity(value);
    setHospital("");
  };

  const handleSubmit = async () => {
    if (!state || !city || !hospital) {
      toast({
        title: "Context Required",
        description: "Please select a state, city, and hospital before asking a question.",
        variant: "destructive",
      });
      return;
    }

    if (!question.trim()) {
      toast({
        title: "Question Required",
        description: "Please enter a question about hospital procedures.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResponse(null);

    try {
      const result = await askHospitalSOP(
        state,
        city,
        hospital,
        question
      );
      setResponse(result);
    } catch (error: any) {
      console.error("ASK SOP ERROR:", error);
      toast({
        title: "Backend Error",
        description:
          error?.message || "Failed to retrieve SOP guidance.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const isSubmitDisabled =
    !state || !city || !hospital || !question.trim();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <ContextSelector
            state={state}
            city={city}
            hospital={hospital}
            onStateChange={handleStateChange}
            onCityChange={handleCityChange}
            onHospitalChange={setHospital}
          />

          <QuestionInput
            question={question}
            onQuestionChange={setQuestion}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            isDisabled={isSubmitDisabled}
          />

          <div>
            <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
              SOP Response
            </h2>
            <ResponseDisplay response={response} isLoading={isLoading} />
          </div>
        </div>
      </main>

      <footer className="border-t border-border bg-card mt-12">
        <div className="container mx-auto px-4 py-4">
          <p className="text-xs text-center text-muted-foreground">
            ⚠️ The SOP answer is authoritative. The explanation is AI-generated
            for understanding only.
          </p>
        </div>
      </footer>
    </div>
  );
}
