import type { Ref } from "react";
import type { Question } from "../questions/types";
import { QuestionInteraction } from "./QuestionInteraction";

type Props = {
	question: Question;
	answer: string;
	disabled: boolean;
	onAnswer: (answer: string) => void;
	onInputChange: (answer: string) => void;
	inputRef?: Ref<HTMLInputElement>;
};

export function AnswerArea({
	question,
	answer,
	disabled,
	onAnswer,
	onInputChange,
	inputRef,
}: Props) {
	if (question.fillBlanks) {
		const parts = question.prompt.split("____");
		const values = answer.split("\n");
		return (
			<div className="fill-sentence">
				{parts.map((part, index) => (
					<span key={index}>
						{part}
						{index < parts.length - 1 && (
							<input
								ref={index === 0 ? inputRef : undefined}
								aria-label={"Doplň políčko " + (index + 1)}
								inputMode="text"
								autoComplete="off"
								value={values[index] ?? ""}
								onChange={(event) => {
									const next = question.fillBlanks!.map((_, i) => i === index ? event.target.value : values[i] ?? "");
									onInputChange(next.join("\n"));
								}}
								disabled={disabled}
								required
							/>
						)}
					</span>
				))}
			</div>
		);
	}

	if (question.interaction && question.interaction.kind !== "input") {
		return (
			<QuestionInteraction
				key={question.id}
				question={question}
				disabled={disabled}
				onAnswer={onAnswer}
			/>
		);
	}

	if (question.choices) {
		return (
			<div className="choices choice-cards">
				{question.choices.map((choice) => (
					<button
						type="button"
						key={choice}
						className={answer === choice ? "selected" : ""}
						onClick={() => onAnswer(choice)}
						disabled={disabled}
					>
						{choice}
					</button>
				))}
			</div>
		);
	}

	return (
		<input
			ref={inputRef}
			inputMode={question.topic.startsWith("de-") ? "text" : "decimal"}
			autoComplete="off"
			value={answer}
			onChange={(event) => onInputChange(event.target.value)}
			disabled={disabled}
			placeholder="Napíš odpoveď"
		/>
	);
}
