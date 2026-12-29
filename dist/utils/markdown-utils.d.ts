import { Config } from '../types';
import { FeatureData } from './html-utils';
/**
 * Converts a feature to Markdown: only its texts, without navigation or screenshots
 */
export declare const featureToMarkdown: (feature: FeatureData) => string;
/**
 * Writes a feature's Markdown file next to its HTML page
 *
 * @returns Path of the written file
 */
export declare const writeFeatureMarkdown: (cypressConfig: Cypress.PluginConfigOptions, config: Config, feature: FeatureData) => string;
