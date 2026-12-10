import { describe, expect, it } from "vitest";
import { poultryGroups } from "./poultryBank";
import { generateRoundQuestion, isCorrect } from "./quizGenerator";
import { topics } from "./topics";
import type { Question } from "./types";

describe("Chovateľsky významné vtáky – doplňovačka", () => {
	it("has a separate biology topic and a diverse textbook bank", () => {
		expect(topics.find((topic) => topic.id === "bio-poultry")?.subject).toBe("biology");
		const all = poultryGroups.flat();
		expect(all.length).toBeGreaterThanOrEqual(60);
		expect(new Set(all.map((spec) => spec.prompt)).size).toBe(all.length);
		for (const spec of all) {
			expect(spec.prompt.split("____").length - 1).toBe(spec.blanks.length);
			const question: Question = { id: "test", topic: "bio-poultry", prompt: spec.prompt, answer: spec.blanks.map((a) => a[0]).join(" / "), fillBlanks: spec.blanks, unorderedBlanks: spec.unordered, explanation: spec.explanation };
			expect(isCorrect(question, question.answer)).toBe(true);
			expect(isCorrect(question, spec.blanks.map((a) => a[a.length - 1]).join("\n"))).toBe(true);
			expect(isCorrect(question, "")).toBe(false);
		}
	});
	it("draws ten open questions per round, two from each group without repetition for five rounds", () => {
		const seen = new Set<string>();
		for (let round = 0; round < 5; round++) {
			const questions = Array.from({ length: 10 }, (_, i) => generateRoundQuestion("bio-poultry", i));
			for (const group of poultryGroups) expect(questions.filter((q) => group.some((s) => s.prompt === q.prompt))).toHaveLength(2);
			for (const q of questions) {
				expect(q.choices).toBeUndefined();
				expect(q.fillBlanks?.length).toBeGreaterThan(0);
				expect(seen.has(q.prompt)).toBe(false);
				seen.add(q.prompt);
			}
		}
	});
	it("accepts known synonyms, missing diacritics, spaces and unordered answers, but not duplicates or missing answers", () => {
		const question: Question = { id: "test", topic: "bio-poultry", prompt: "____ a ____.", answer: "hrabavú / vodnú", explanation: "", fillBlanks: [["hrabavú", "hrabavá"], ["vodnú"]], unorderedBlanks: true };
		expect(isCorrect(question, " VODNU \n hrabava ")).toBe(true);
		expect(isCorrect(question, "hrabavu\nhrabavu")).toBe(false);
		expect(isCorrect(question, "hrabavu\n")).toBe(false);
		expect(isCorrect(question, "hrabavu\nvodnu nie")).toBe(false);
		expect(isCorrect({ ...question, unorderedBlanks: false }, "vodnu\nhrabavu")).toBe(false);
	});
});
