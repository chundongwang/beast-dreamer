export type Tone = "bestie" | "mom" | "brutal";

export type InterpretationSection = {
  heading: string;
  content: string;
};

export type InterpretationResult = {
  title: string;
  sections: InterpretationSection[];
};
