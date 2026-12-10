import type { PhysicsGroupId } from "./physicsBank";
export type TopicId =
	| "numbers"
	| "decimals"
	| "fractions"
	| "geometry"
	| "addition"
	| "symmetry"
	| "multiplication"
	| "measurement"
	| "applications"
	| "mixed";

export type SlovakTopicId =
	| "sk-mixed"
	| "sk-spelling"
	| "sk-nouns"
	| "sk-vocabulary"
	| "sk-sentences"
	| "sk-reading"
	| "sk-literature"
	| "sk-pronouns";

export type BiologyTopicId = "bio-microbes" | "bio-poultry";
export type HistoryTopicId = "hist-mixed" | "hist-obdobia" | "hist-archeologia" | "hist-vyvoj" | "hist-paleolit" | "hist-neolit" | "hist-kovy";
export type GermanTopicId = "de-mixed" | "de-01" | "de-02" | "de-03" | "de-04" | "de-05" | "de-06" | "de-07" | "de-08" | "de-09" | "de-10" | "de-11" | "de-12";
export type PhysicsTopicId = PhysicsGroupId | "fy-mixed";
export type AnyTopicId = TopicId | SlovakTopicId | BiologyTopicId | HistoryTopicId | GermanTopicId | PhysicsTopicId;
export type SubjectId = "math" | "slovak" | "biology" | "history" | "german" | "physics";

export type QuestionInteraction =
	| { kind: "input" }
	| { kind: "number-line"; values: number[] }
	| { kind: "sort"; values: number[] }
	| { kind: "equation-tiles"; expression: string; options: number[] }
	| { kind: "story-choice"; icon: string; options: string[] }
	| { kind: "number-filter"; values: number[]; correctValues: number[] }
	| { kind: "fraction-grid"; parts: number; filled: number; options: string[] }
	| { kind: "bar-chart"; labels: string[]; values: number[]; options: string[] }
	| { kind: "cube-stack"; columns: number[]; options: number[] }
	| { kind: "ruler"; millimeters: number; options: number[] }
	| { kind: "symmetry-grid"; mode: "axis" | "center"; x: number; y: number; options: string[] }
	| { kind: "data-table"; headers: string[]; rows: string[][]; options: string[] }
	| { kind: "number-line-target"; start: number; step: number; count: number; targetIndex: number; options: number[] }
	| { kind: "route-map"; labels: string[]; edges: Array<[number, number, number]>; options: string[] }
	| { kind: "cube-code"; columns: number[]; options: string[] }
	| { kind: "cube-build-choice"; code: number[]; options: Array<{ answer: string; columns: number[] }> }
	| { kind: "grid-scale-choice"; width: number; height: number; scale: number; options: Array<{ answer: string; width: number; height: number }> }
	| { kind: "symmetry-shape"; mode: "axis" | "center"; points: Array<[number, number]>; options: Array<{ answer: string; points: Array<[number, number]> }> }
	| { kind: "chart-choice"; labels: string[]; targetValues: number[]; options: Array<{ answer: string; values: number[] }> }
	| {
		kind: "grid-area";
		columns: number;
		rows: number;
		filledColumns: number;
		filledRows: number;
		options: number[];
	};

export type QuestionTopicId =
	| Exclude<TopicId, "mixed">
	| Exclude<SlovakTopicId, "sk-mixed">
	| BiologyTopicId
	| Exclude<HistoryTopicId, "hist-mixed">
	| Exclude<GermanTopicId, "de-mixed">
	| PhysicsGroupId;

export type Question = {
	id: string;
	topic: QuestionTopicId;
	kind?: "story";
	prompt: string;
	answer: string;
	choices?: string[];
	fillBlanks?: readonly (readonly string[])[];
	unorderedBlanks?: boolean;
	interaction?: QuestionInteraction;
	hint?: string;
	explanation: string;
};

export type Topic = {
	id: AnyTopicId;
	subject: SubjectId;
	name: string;
	description: string;
	icon: string;
};
