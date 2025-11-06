// import * as either from "fp-ts/Either";
// import * as array from "fp-ts/ReadonlyArray";
// import { pipe } from "fp-ts/function";
// import * as string from "fp-ts/string";
//
// import { getSupportedRegionCodes, parsePhoneNumber } from "awesome-phonenumber";
// import { merge } from "fp-ts-std/Struct";
//
// export type Telephone = {
//   alpha2: string;
//   e164: string;
//   input: string;
//   itu: number;
//   national: string;
// };
//
// type ErrorInvalidAlpha2 = Readonly<{
//   tag: "ErrorInvalidAlpha2";
// }>;
//
// type ErrorInvalidCharacters = Readonly<{
//   input: string;
//   tag: "ErrorInvalidCharacters";
// }>;
//
// type ErrorAlpha2Mismatch = Readonly<{
//   input: string;
//   tag: "ErrorAlpha2Mismatch";
// }>;
//
// type ErrorInvalidNumber = Readonly<{
//   input: string;
//   tag: "ErrorInvalidNumber";
// }>;
//
// const ErrorAlpha2Mismatch = (input: string): ErrorAlpha2Mismatch => ({
//   tag: "ErrorAlpha2Mismatch" as const,
//   input,
// });
// const ErrorInvalidAlpha2 = (): ErrorInvalidAlpha2 => ({
//   tag: "ErrorInvalidAlpha2" as const,
// });
//
// const ErrorInvalidCharacters = (input: string): ErrorInvalidCharacters => ({
//   tag: "ErrorInvalidCharacters" as const,
//   input,
// });
// const ErrorInvalidNumber = (input: string): ErrorInvalidNumber => ({
//   tag: "ErrorInvalidNumber" as const,
//   input,
// });
//
// export function isValidAlpha2(alpha2: string): boolean {
//   const supportedAlpha2 = array.fromArray(getSupportedRegionCodes());
//   return array.elem(string.Eq)(alpha2)(supportedAlpha2);
// }
//
// export function onlyDigitsAndWhitespace(input: string): boolean {
//   return null === input.match(/[^(\d|\s)]/gm);
// }
//
// export function parseTelephone_(alpha2: string) {
//   return function (
//     input: string,
//   ): either.Either<ErrorInvalidNumber, Telephone> {
//     const parsed = parsePhoneNumber(input, { regionCode: alpha2 });
//
//     if (parsed.valid) {
//       const itu = parsed.countryCode;
//       const e164 = parsed.number.e164;
//       const national = parsed.number.national;
//       return either.right({ input, alpha2, itu, e164, national });
//     }
//
//     return either.left(ErrorInvalidNumber(input));
//   };
// }
//
// export function validateMatchingAlpha2(alpha2: string) {
//   return function (
//     telephone: Telephone,
//   ): either.Either<ErrorAlpha2Mismatch, Telephone> {
//     if (alpha2 !== telephone.alpha2) {
//       return either.left(ErrorAlpha2Mismatch(alpha2));
//     }
//
//     return either.right(telephone);
//   };
// }
//
// export function hasMatchingAlpha2(alpha2: string) {
//   return function (telephone: Telephone) {
//     return alpha2 === telephone.alpha2;
//   };
// }
//
// const parseAlpha2 = either.fromPredicate(isValidAlpha2, ErrorInvalidAlpha2);
// const parseOnlyDigitsAndWhitespace = either.fromPredicate(
//   onlyDigitsAndWhitespace,
//   ErrorInvalidCharacters,
// );
//
// export function parseTelephone(input: string) {
//   return function (alpha2: string) {
//     const inspect = pipe(
//       either.of(input),
//       either.tap(() =>
//         pipe(parseAlpha2(alpha2), either.mapLeft(merge({ input }))),
//       ),
//       // either.flatMap(parseOnlyDigitsAndWhitespace),
//       either.flatMap(parseTelephone_(alpha2)),
//       either.flatMap(validateMatchingAlpha2(alpha2)),
//     );
//
//     return inspect;
//   };
// }
