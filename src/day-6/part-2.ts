import { readFile } from "fs/promises";
import path from "path";

const example = `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +   `;

const filePath = path.join(__dirname, "input.txt");
const input = await readFile(filePath, { encoding: "utf-8" });
const lines = input.split("\n").map((l) => l + " ");

const operations =
	lines
		.pop()
		?.split("")
		.filter((c) => c !== " " && c !== "\n") ?? [];

const operands: number[][] = [];

let c = 0;
let marker = 0;
for (const character of lines[0] ?? []) {
	if (character === " " && lines.every((l) => l[c] === " ")) {
		const column = lines.map((l) => l.substring(marker, c));

		const groups: string[] = [];

		const firstElementCharacters = column[0]?.split("") ?? [];
		for (let i = 0; i < firstElementCharacters.length; i++) {
			const group: string[] = [];
			for (let c2 = 0; c2 < column.length; c2++) {
				group.push(column[c2]![i]!);
			}
			groups.push(group.join(""));
		}

		operands.push(groups.map((g) => Number(g.trim())));
		marker = c + 1;
	}
	c++;
}

const add = (a: number, b: number) => a + b;
const mul = (a: number, b: number) => a * b;

const results = operands.map((o, i) =>
	o.reduce(operations[i] === "*" ? mul : add)
);
const sum = results.reduce(add);
console.log(sum);
