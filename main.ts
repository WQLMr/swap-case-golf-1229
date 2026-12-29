import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const fileName = readdirSync("/input")[0];
const data = readFileSync("/input/" + fileName);

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) {
    data[i] = b ^ 32;
  }
}

writeFileSync("/output/" + fileName.replace(/\.in$/, ".out"), data);
