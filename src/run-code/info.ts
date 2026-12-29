import { exec as execCB } from "child_process";
import util from "util";
import { type SupportedLanguage } from "../utils/config.ts";
import { commandMap, supportedLanguages } from "./instructions.ts";

const exec = util.promisify(execCB);
let info: { [language: string]: string } = {};

async function getCompilerInfo(language: SupportedLanguage): Promise<string> {
  try {
      const { compilerInfoCommand } = commandMap('', language);
        const versionRes = await exec(compilerInfoCommand);
        return versionRes.stdout.trim() || versionRes.stderr.trim();
    } catch (err) {
        return `Failed to get info for ${language}: ${err}`;
    }
}

export async function initInfo() {
    console.log("Initializing language info...");
    const languages = supportedLanguages;

    const promises = languages.map((language) => getCompilerInfo(language));

    const results = await Promise.all(promises);

    results.forEach((result, index) => {
        info[languages[index]] = result;
    });

    console.log("Language info initialized.");
}

export default function getInfo(language: SupportedLanguage): string {
    return info[language] || "Failed to get info";
}
