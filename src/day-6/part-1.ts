import { readFile } from "fs/promises";
import path from "path";

const example = `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   + `;

const filePath = path.join(__dirname, "input.txt");
const input = await readFile(filePath, { encoding: "utf-8" });
const lines = input.split("\n");

const tabular: string[][] = [];

for (const line of lines) {
	const row: string[] = [];
	for (const cell of line.split(" ")) {
		const cellValue = cell.trim();
		if (cellValue !== "") {
			row.push(cellValue);
		}
	}
	tabular.push(row);
}

const operations = tabular.pop() ?? [];
const results: number[] = [];

let column = 0;
for (const operation of operations) {
	if (operation === "*") {
		results.push(
			tabular.reduce((p, c, i) => {
				if (i === 0) {
					return Number(c[column]);
				}
				return Number(p) * Number(c[column]);
			}, 0)
		);
	} else {
		results.push(
			tabular.reduce((p, c) => Number(p) + Number(c[column]), 0)
		);
	}
	column++;
}

const sum = results.reduce((p, c) => p + c);

console.log(sum);
