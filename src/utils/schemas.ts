import { Type, Static } from "@sinclair/typebox";
import config, { type SupportedLanguage } from "./config.ts";

const maxPids = config.limits.maxPids ?? 64;
const maxTests = config.limits.maxTests ?? 64;
const maxSourceBytes = config.limits.maxSourceBytes;
const maxInputLength = config.limits.maxInputLength ?? maxSourceBytes;
const maxOutputLength = config.limits.maxOutputLength;

const languageValues = Object.keys(config.instructions) as SupportedLanguage[];
const languageSchema = Type.Union(languageValues.map((lang) => Type.Literal(lang)));

// Define the schemas for request validation
const commonFields = {
    code: Type.Optional(Type.String({ minLength: 1, maxLength: maxSourceBytes })),
    files: Type.Optional({
        ...Type.Record(
            Type.String({ minLength: 1, pattern: "^(?!.*[/\\\\])(?!.*\\.\\.).+$" }),
            Type.String({ minLength: 1, maxLength: maxSourceBytes })
        ),
        additionalProperties: false,
    }),
    language: languageSchema,
    mode: Type.Optional(Type.Union([
        Type.Literal('runAll'),
        Type.Literal('failFast')
    ])),
    pids: Type.Optional(Type.Number({ minimum: 1, maximum: maxPids })),
};

export const RunCodeBodySchema = Type.Union([
    Type.Object({
        ...commonFields,
        input: Type.Optional(Type.String({ maxLength: maxInputLength })),
    }, { additionalProperties: false }),
    Type.Object({
        ...commonFields,
        tests: Type.Array(
            Type.Object({
                input: Type.String({ maxLength: maxInputLength }),
                output: Type.Optional(Type.String({ maxLength: maxOutputLength })),
            }),
            { minItems: 1, maxItems: maxTests }
        ),
    }, { additionalProperties: false }),
]);

const BaseResponseSchema = Type.Object({
    timeStamp: Type.Optional(Type.Number()),
    status: Type.Optional(Type.Number()),
});
const TestResultSchema = Type.Object({
    output: Type.String(),
    passed: Type.Boolean(),
});
const successCommonFields = {
    language: Type.String(),
    info: Type.String(),
    timeStamp: Type.Optional(Type.Number()),
    status: Type.Optional(Type.Number()),
};

const SuccessDataSchema = Type.Union([
    Type.Object({
        ...successCommonFields,
        output: Type.String(),
        error: Type.Optional(Type.String()),
    }, { additionalProperties: false }),
    Type.Object({
        ...successCommonFields,
        testResults: Type.Array(TestResultSchema),
        error: Type.Optional(Type.String()),
    }, { additionalProperties: false }),
    Type.Object({
        ...successCommonFields,
        error: Type.String(),
    }, { additionalProperties: false }),
]);
const ErrorDataSchema = Type.Object({
    error: Type.String(),
});
const RunCodeErrorDataSchema = Type.Object({
    error: Type.String(),
    language: Type.String(),
    info: Type.String(),
});
const listDataSchema = Type.Object({
    supportedLanguages: Type.Record(
        Type.String(), Type.Object({
            info: Type.String()
    })),
    version: Type.Number(),
});
const statusDataSchema = Type.Object({
    uptime: Type.Number(),
    version: Type.Number(),
});
export const SuccessResponseSchema = Type.Intersect([SuccessDataSchema,BaseResponseSchema]);
export const ErrorResponseSchema = Type.Intersect([ErrorDataSchema, BaseResponseSchema]);
export const RunCodeErrorResponseSchema = Type.Intersect([RunCodeErrorDataSchema, BaseResponseSchema]);
export const ListResponseSchema = Type.Intersect([listDataSchema, BaseResponseSchema]);
export const statusResponseSchema = Type.Intersect([statusDataSchema, BaseResponseSchema]);

export type RunCodeError = Static<typeof RunCodeErrorDataSchema>;
export type TestResult = Static<typeof TestResultSchema>;
export type SuccessData = Static<typeof SuccessDataSchema>;

export type RunCodeRequest = Static<typeof RunCodeBodySchema>;
export type SuccessResponse = Static<typeof SuccessResponseSchema>;
export type ErrorResponse = Static<typeof ErrorResponseSchema>;
export type RunCodeErrorResponse = Static<typeof RunCodeErrorResponseSchema>;
export type ListResponse = Static<typeof ListResponseSchema>;
export type StatusResponse = Static<typeof statusResponseSchema>;
