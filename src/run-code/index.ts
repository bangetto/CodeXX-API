import { commandMap, supportedLanguages } from "./instructions.ts";
import { v4 as getUUID } from "uuid";
import { RunCodeError, RunCodeRequest, SuccessResponse } from "../utils/schemas.ts";
import { runSandbox } from "../sandbox/index.ts";
import getInfo from "./info.ts";

export async function runCode({ language, code, files, input, tests = [], mode = "runAll" }: RunCodeRequest): Promise<SuccessResponse | RunCodeError> {
    if (!supportedLanguages.includes(language)) {
        throw {
            status: 400,
            error: `Entered language is not supported. The languages currently supported are: ${supportedLanguages.join(', ')}.`
        };
    }

    const codeFiles = files || (code ? { [`main.${language}`]: code } : undefined);
    if (!codeFiles) {
        throw {
            status: 400,
            error: `Either 'code' or 'files' must be provided`
        };
    }

    throw {
        status: 501,
        error: "WIP",
    };
}
