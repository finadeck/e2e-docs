/// <reference types="cypress" />

import * as path from 'path';
import { writeFileSync } from 'fs';
import { Config } from '../types';
import { ensureDirectoryExists } from './file-utils';
import { AlternativeFlowData, FeatureData, StepData, UseCaseData } from './html-utils';

const stepsToMarkdown = (steps: StepData[]): string =>
  steps.map((step, index) => `${index + 1}. ${step.title}`).join('\n');

const alternativeFlowToMarkdown = ({ title, steps }: AlternativeFlowData): string[] => [
  `### Vaihtoehtoinen kulku: ${title}`,
  stepsToMarkdown(steps)
];

const useCaseToMarkdown = ({ title, description, steps, alternativeFlows }: UseCaseData): string[] => [
  `## ${title}`,
  description,
  stepsToMarkdown(steps),
  ...alternativeFlows.flatMap(alternativeFlowToMarkdown)
];

/**
 * Converts a feature to Markdown: only its texts, without navigation or screenshots
 */
export const featureToMarkdown = (feature: FeatureData): string =>
  [`# ${feature.title}`, ...feature.useCases.flatMap(useCaseToMarkdown)].filter(Boolean).join('\n\n') + '\n';

/**
 * Writes a feature's Markdown file next to its HTML page
 *
 * @returns Path of the written file
 */
export const writeFeatureMarkdown = (
  cypressConfig: Cypress.PluginConfigOptions,
  config: Config,
  feature: FeatureData
): string => {
  const outputDir = path.join(cypressConfig.projectRoot, config.outDir, feature.dirPath);
  const outputFile = path.join(outputDir, `${feature.slug}.md`);

  ensureDirectoryExists(outputDir);
  writeFileSync(outputFile, featureToMarkdown(feature));
  return outputFile;
};
