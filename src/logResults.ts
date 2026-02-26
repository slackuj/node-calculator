import {readFile, writeFile} from 'node:fs/promises';

const LOG_FILE = 'calculations.json';

export interface LogEntry {
    timestamp: string;
    numA?: number;
    numB?: number;
    operation: string;
    result?: number | string;
    status: 'success' | 'invalid';
}

export const writeLog = async (entry: Omit<LogEntry, 'timestamp'>) => {
    let logs: LogEntry[] = [];
    try {
        const data = await readFile(LOG_FILE, 'utf-8');
        logs = JSON.parse(data);
    } catch (e) {
        console.log("Parsing Error or File doesn't exist yet, starting with empty array");
    }

    const newEntry: LogEntry = { ...entry, timestamp: new Date().toLocaleString() };
    logs.push(newEntry);

    await writeFile(LOG_FILE, JSON.stringify(logs, null, 2));
};

export const getLogs = async (): Promise<LogEntry[]> => {
    try {
        const data = await readFile(LOG_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (e) {
        return [];
    }
};