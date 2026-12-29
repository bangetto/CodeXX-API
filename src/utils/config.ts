import configData from './../../config.json' with { type: 'json' };

export interface Instruction {
    compileCodeCommand?: string;
    compilationArgs?: string[];
    executeCodeCommand: string;
    executionArgs?: string[];
    compilerInfoCommand: string;
}

export interface Limits {
    compileTimeoutMs: number;
    execTimeoutMs: number;
    concurrency: number;
    maxSourceBytes: number;
    maxOutputLength: number;
    maxPids: number;
    maxTests: number;
    maxInputLength: number;
    maxMemoryBytes: number;
    maxDiskBytes: number;
}

export type SupportedLanguage = keyof typeof configData.instructions;

export interface Config {
    version: number;
    instructions: Record<SupportedLanguage, Instruction>;
    limits: Limits;
}

const defaultLimits: Limits = {
    compileTimeoutMs: 30000,
    execTimeoutMs: 15000,
    concurrency: 4,
    maxSourceBytes: 65536,
    maxOutputLength: 1048576,
    maxPids: 64,
    maxTests: 64,
    maxInputLength: 65536,
    maxMemoryBytes: 268435456, // 256 MiB
    maxDiskBytes: 67108864, // 64 MiB
};

const providedLimits = (configData as { limits?: Partial<Limits> }).limits ?? {};

const config: Config = {
    version: configData.version,
    instructions: configData.instructions,
    limits: { ...defaultLimits, ...providedLimits },
};

export default config;
