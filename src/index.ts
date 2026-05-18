/**
 * @amlplugins/google-cloud-document-ai
 *
 * Thin namespaced re-export of the native @google-cloud/documentai SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Document AI.
 */

import * as _sdk from "@google-cloud/documentai";
export * from "@google-cloud/documentai";
export { _sdk as sdk };
export default _sdk;
