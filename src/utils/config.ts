import configData from './../../config.json' with { type: 'json' };

export interface Instruction {
    compileCodeCommand?: string;
    compilationArgs?: string[];
    executeCodeCommand: string;
    executionArgs?: string[];
    compilerInfoCommand: string;
}

export interface Config {
    version: number;
    instructions: {
        [language: string]: Instruction;
    };
}

const config: Config = configData;

export default config;
