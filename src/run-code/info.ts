import { exec as execCB } from "child_process";
import util from "util";

const exec = util.promisify(execCB);
let info: { [language: string]: string } = {};

async function getCompilerInfo(language: string): Promise<string> {
    try {
        const whichRes = await exec(`command -v ${language === "cpp" ? "g++" : "python3"} || true`);
        const binary = whichRes.stdout.trim();
        if (!binary) {
            return `${language} compiler not found on host`;
        }
        const versionRes = await exec(`${binary} --version`);
        return versionRes.stdout.trim() || versionRes.stderr.trim();
    } catch (err) {
        return `Failed to get info for ${language}: ${err}`;
    }
}

export async function initInfo() {
    console.log("Initializing language info...");
    const languages = ["cpp", "python"];

    const promises = languages.map(language => getCompilerInfo(language));

    const results = await Promise.all(promises);

    results.forEach((result, index) => {
        info[languages[index]] = result;
    });

    console.log("Language info initialized.");
}

export default function getInfo(language: string): string {
    return info[language] || "Failed to get info";
}
