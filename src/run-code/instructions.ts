import config, { type SupportedLanguage } from "../utils/config.ts";

export interface CommandMapResult {
    compileCodeCommand?: string;
    compilationArgs?: string[];
    executeCodeCommand: string;
    executionArgs?: string[];
    compilerInfoCommand: string;
}

/**
 * @param jobID
 * @param language
 * @returns The compilation and execution commands and arguments for the given language.
 */
export function commandMap(jobID: string, language: SupportedLanguage): CommandMapResult {
    const instr = config.instructions[language];
    if (!instr) throw new Error(`Unsupported language: ${language}`);

    // Replace template variables in commands/args
    const replaceVars = (val: string) =>
        val.replace(/\${jobID}/g, jobID);

    return {
        compileCodeCommand: instr.compileCodeCommand,
        compilationArgs: instr.compilationArgs?.map(replaceVars),
        executeCodeCommand: replaceVars(instr.executeCodeCommand),
        executionArgs: instr.executionArgs?.map(replaceVars),
        compilerInfoCommand: instr.compilerInfoCommand
    };
}

export const supportedLanguages = Object.keys(config.instructions) as SupportedLanguage[];
