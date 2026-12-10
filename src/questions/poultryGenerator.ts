import type { Question } from "./types";
import { poultryGroups } from "./poultryBank";

type Spec = (typeof poultryGroups)[number][number];
function shuffle<T>(items: readonly T[]): T[] {
	const result = [...items];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

const bags = poultryGroups.map(() => [] as Spec[]);
let previous = new Set<Spec>();
let round: Spec[] = [];
let roundNumber = 0;
function draw(group: readonly Spec[], index: number): Spec[] {
	const selected: Spec[] = [];
	while (selected.length < 2) {
		if (!bags[index].length) {
			const available = group.filter((item) => !selected.includes(item));
			bags[index] = [...shuffle(available.filter((item) => !previous.has(item))), ...shuffle(available.filter((item) => previous.has(item)))];
		}
		const item = bags[index].shift()!;
		if (!selected.includes(item)) selected.push(item);
	}
	return selected;
}

export function generatePoultryQuestion(index: number): Question {
	if (index === 0 || !round.length) {
		round = shuffle(poultryGroups.flatMap(draw));
		previous = new Set(round);
		roundNumber++;
	}
	const spec = round[index % round.length];
	return {
		id: "bio-poultry-" + roundNumber + "-" + index,
		topic: "bio-poultry",
		prompt: spec.prompt,
		answer: spec.blanks.map((answers) => answers[0]).join(" / "),
		fillBlanks: spec.blanks,
		unorderedBlanks: spec.unordered,
		explanation: spec.explanation,
	};
}

function normalizeFill(value: string): string {
	return value.normalize("NFD").replace(/\p{M}/gu, "")
		.toLocaleLowerCase("sk").trim().replace(/[.!?]+$/g, "").trim().replace(/\s+/g, " ");
}

export function isFillCorrect(question: Question, answer: string): boolean {
	const blanks = question.fillBlanks;
	if (!blanks) return false;
	const values = (blanks.length === 1 ? [answer] : answer.includes("\n") ? answer.split("\n") : answer.split(/\s*\/\s*/)).map(normalizeFill);
	if (values.length !== blanks.length || values.some((value) => !value)) return false;
	const expected = blanks.map((alternatives) => alternatives.map(normalizeFill));
	if (!question.unorderedBlanks) return expected.every((alternatives, i) => alternatives.includes(values[i]));
	// Match each filled field to a distinct expected blank; no duplicate credit.
	function match(index: number, used: Set<number>): boolean {
		if (index === values.length) return true;
		return expected.some((alternatives, i) => !used.has(i) && alternatives.includes(values[index]) && match(index + 1, new Set([...used, i])));
	}
	return match(0, new Set());
}
