import "jsr:@std/dotenv/load";

import fs from 'node:fs';
import { OS } from "./computer/os.ts";

const asmProgram = fs.readFileSync(Deno.env.get('PROGRAM')!, { encoding: 'utf-8' });

const os = new OS();

os.loadProgram(asmProgram);
os.run(false);
