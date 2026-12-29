"use strict";
/// <reference types="cypress" />
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeFeatureMarkdown = exports.featureToMarkdown = void 0;
const path = __importStar(require("path"));
const fs_1 = require("fs");
const file_utils_1 = require("./file-utils");
const stepsToMarkdown = (steps) => steps.map((step, index) => `${index + 1}. ${step.title}`).join('\n');
const alternativeFlowToMarkdown = ({ title, steps }) => [
    `### Vaihtoehtoinen kulku: ${title}`,
    stepsToMarkdown(steps)
];
const useCaseToMarkdown = ({ title, description, steps, alternativeFlows }) => [
    `## ${title}`,
    description,
    stepsToMarkdown(steps),
    ...alternativeFlows.flatMap(alternativeFlowToMarkdown)
];
/**
 * Converts a feature to Markdown: only its texts, without navigation or screenshots
 */
const featureToMarkdown = (feature) => [`# ${feature.title}`, ...feature.useCases.flatMap(useCaseToMarkdown)].filter(Boolean).join('\n\n') + '\n';
exports.featureToMarkdown = featureToMarkdown;
/**
 * Writes a feature's Markdown file next to its HTML page
 *
 * @returns Path of the written file
 */
const writeFeatureMarkdown = (cypressConfig, config, feature) => {
    const outputDir = path.join(cypressConfig.projectRoot, config.outDir, feature.dirPath);
    const outputFile = path.join(outputDir, `${feature.slug}.md`);
    (0, file_utils_1.ensureDirectoryExists)(outputDir);
    (0, fs_1.writeFileSync)(outputFile, (0, exports.featureToMarkdown)(feature));
    return outputFile;
};
exports.writeFeatureMarkdown = writeFeatureMarkdown;
