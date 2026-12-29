import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const fileName = readdirSync("/input")[0];
const data = readFileSync("/input/" + fileName);

for (let index = 0; index < data.length; index++) {
  const byte = data[index];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) {
    data[index] = byte ^ 32;
  }
}

writeFileSync("/output/" + fileName.replace(/\.in$/, ".out"), data);
