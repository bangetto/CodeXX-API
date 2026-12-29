import { commandMap, supportedLanguages } from "./instructions.ts";
import { v4 as getUUID } from "uuid";
import { RunCodeError, RunCodeRequest, SuccessResponse } from "../utils/schemas.ts";
import { runSandbox } from "../sandbox/index.ts";
import getInfo from "./info.ts";

export async function runCode(request: RunCodeRequest): Promise<SuccessResponse | RunCodeError> {
    const { language, code, files } = request;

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
