"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ExampleQuestions, QuestionBox } from "@/components/analyze/QuestionBox";
import { setPendingQuestion } from "@/lib/pendingQuestion";

// The home page's question box. Asking hands the question to /analyze, which
// runs it straight away.
export function HeroAsk() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [question, setQuestion] = useState("");
  const [going, setGoing] = useState(false);

  return (
    <div className="w-full max-w-[720px] mx-auto space-y-4 text-left">
      <QuestionBox
        ref={inputRef}
        value={question}
        onChange={setQuestion}
        label="Ask a question about public health data"
        centered
        state={going ? "busy" : "idle"}
        onSubmit={() => {
          setPendingQuestion(question.trim());
          setGoing(true);
          router.push("/analyze");
        }}
      />
      <ExampleQuestions
        centered
        onPick={(q) => {
          setQuestion(q);
          inputRef.current?.focus();
        }}
      />
    </div>
  );
}
