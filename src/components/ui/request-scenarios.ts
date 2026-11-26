import {
  ArrowDownToLine, Braces, ClipboardCheck, FileSearch, FileText, GitCompareArrows,
  ListChecks, Network, Radio, Save, ScanLine, Sparkles,
  type LucideIcon,
} from "lucide-react";

export interface Checkpoint {
  label: string;
  icon: LucideIcon;
  event: string;
  description: string;
}

interface Scenario {
  id: string;
  label: string;
  project: string;
  href: string;
  input: string;
  checkpoints: readonly Checkpoint[];
  success: { event: string; description: string };
  alternate: {
    label: string;
    input: string;
    checkpoint: number;
    stopsFlow: boolean;
    event: string;
    description: string;
  };
}

export const scenarios = [
  {
    id: "http",
    label: "HTTP server",
    project: "HTTP/1.1 Server",
    href: "#http-server-heading",
    input: "GET /index.html HTTP/1.1",
    checkpoints: [
      { label: "Receive", icon: Radio, event: "socket.readable", description: "epoll signals that the socket is ready to read." },
      { label: "Validate", icon: ScanLine, event: "request.parsed", description: "Parse the request line and headers into an HTTP request." },
      { label: "Handle", icon: Braces, event: "resource.found", description: "Resolve the requested resource and prepare its content." },
      { label: "Respond", icon: Network, event: "response.write", description: "Write the status line, headers, and body back to the client." },
    ],
    success: { event: "200 OK", description: "The client receives the requested resource." },
    alternate: { label: "Malformed request", input: "GET /index.html HTTP/1.x", checkpoint: 1, stopsFlow: true, event: "400 Bad Request", description: "Request validation fails before resource handling begins." },
  },
  {
    id: "pdf",
    label: "PDF summarizer",
    project: "Sommaire AI",
    href: "#sommaire-heading",
    input: "operating-systems.pdf",
    checkpoints: [
      { label: "Upload", icon: ArrowDownToLine, event: "document.received", description: "Accept a PDF for processing." },
      { label: "Extract", icon: FileSearch, event: "text.extracted", description: "Read the text from the PDF with LangChain." },
      { label: "Summarize", icon: Sparkles, event: "summary.generated", description: "Turn the extracted text into sections and key insights." },
      { label: "Save", icon: Save, event: "summary.saved", description: "Persist the structured summary in PostgreSQL." },
    ],
    success: { event: "summary.ready", description: "The saved summary is ready to read and export." },
    alternate: { label: "Unreadable PDF", input: "damaged-document.pdf", checkpoint: 1, stopsFlow: true, event: "extraction.failed", description: "Text extraction fails, so there is no summary to generate or save." },
  },
  {
    id: "ai",
    label: "AI evaluation",
    project: "VaaniBench",
    href: "#vaanibench-heading",
    input: "baseline vs. candidate",
    checkpoints: [
      { label: "Fixture", icon: FileText, event: "fixture.loaded", description: "Send the same synthetic conversation to both configurations." },
      { label: "Compare", icon: GitCompareArrows, event: "responses.compared", description: "Compare the paired responses on the same inputs." },
      { label: "Gate", icon: ListChecks, event: "regression.checked", description: "Apply deterministic rules to check for a regression." },
      { label: "Report", icon: ClipboardCheck, event: "report.linked", description: "Link the paired comparison report to its trace." },
    ],
    success: { event: "gate.passed", description: "The candidate passes the regression checks for this fixture." },
    alternate: { label: "Regressed response", input: "baseline vs. regressed candidate", checkpoint: 2, stopsFlow: false, event: "gate.failed", description: "The candidate trips a regression rule and the result is captured in the report." },
  },
] satisfies readonly Scenario[];
