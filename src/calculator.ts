import * as p from '@clack/prompts';
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { addition, division, multiplication, subtraction } from "./modules";
import { formatOutput } from "./formatOutput";
import { getLogs, writeLog } from "./logResults";

const rl = readline.createInterface({ input, output });

const displayLogs = async () => {
     console.log('\n--- History Log ---');
     const logs = await getLogs();
     logs.forEach(log => {
          if (log.status === 'success') {
               formatOutput([log.numA!, log.numB!], log.operation, log.result as number);
          } else {
               // Using formatOutput to display invalid logs as requested
               console.log(`[Invalid Input]: ${log.result}`);
          }
     });
};

const calculator = async () => {
     p.intro('Interactive Calculator');
     let isRunning = true;

     while (isRunning) {
          // Await the numbers before moving to the next step
          const num = await (async () => {
               try {
                    const numA = await rl.question("Enter first number: ");
                    const numB = await rl.question("Enter second number: ");

                    if (isNaN(Number(numA)) || isNaN(Number(numB))) {
                         await writeLog({
                              operation: 'none',
                              result: `Failed attempt with: ${numA}, ${numB}`,
                              status: 'invalid'
                         });
                         console.log(`[Invalid Input]: ${numA}, ${numB}`);
                         return undefined;
                    }
                    return [Number(numA), Number(numB)];
               } catch (err) {
                    return undefined;
               }
          })();

          rl.pause();
          if (num) {
               const [numA, numB] = num;
               const operation = await p.select({
                    message: 'Pick an operation',
                    options: [
                         { value: '+', label: 'Addition (+)' },
                         { value: '-', label: 'Subtraction (-)' },
                         { value: '*', label: 'Multiplication (*)' },
                         { value: '/', label: 'Division (/)' },
                    ],
               }) as string;

               let result = 0;
               if (operation === '/') result = division(numA!, numB!);
               if (operation === '*') result = multiplication(numA!, numB!);
               if (operation === '+') result = addition(numA!, numB!);
               if (operation === '-') result = subtraction(numA!, numB!);

               formatOutput(num, operation, result);
               await writeLog({
                    numA: numA!,
                    numB: numB!,
                    operation: operation,
                    result: result,
                    status: 'success'
               });
          }

          const operate = await p.select({
               message: 'Pick an Operation',
               options: [
                    { value: 'continue', label: '1. New Calculation' },
                    { value: 'quit', label: '2. Quit and Show Logs' },
               ],
          });

          if (operate === 'quit') isRunning = false;
          rl.resume();
     }

     await displayLogs();
     rl.close();
};

calculator().catch(console.error);
