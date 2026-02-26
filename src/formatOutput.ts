import chalk from "chalk";

export const formatOutput = (num: number[], operation: symbol | string, result: number | string) => {
    if (typeof result === 'number') {
        let Operation = '';
        if (operation === '/')
            Operation = 'Division';
        if (operation === '*')
            Operation = 'Multiplication';
        if (operation === '+')
            Operation = 'Addition';
        if (operation === '-')
            Operation = 'Subtraction';

        console.log(
            chalk.green(`${Operation}: ${num[0]} ${String(operation)} ${num[1]} = `) +
            chalk.blue.bold(result)
        );
    } else {
        console.log(chalk.red(`Log Entry [Invalid]: ${result}`));
    }
};

export const displayLogHeader = () => {
    console.log(chalk.yellow.bold('\n--- COMPLETE CALCULATION HISTORY ---'));
};
