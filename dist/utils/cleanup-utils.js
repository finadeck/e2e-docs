"use strict";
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
exports.removeOldPages = void 0;
const path = __importStar(require("path"));
const fs_1 = require("fs");
/** Lists the pages of the latest run, so that the next one knows which files it may remove */
const PAGE_LIST = '.e2e-docs-pages.json';
/**
 * Removes the pages an earlier run wrote but this one did not: their test was removed or renamed.
 * Only listed pages inside the output directory are removed, never other files.
 *
 * @param outputDir Path to the output directory
 * @param writtenFiles Paths of the files this run wrote
 */
const removeOldPages = (outputDir, writtenFiles) => {
    const listFile = path.join(outputDir, PAGE_LIST);
    const pages = writtenFiles.map(file => path.relative(outputDir, file).replace(/\\/g, '/')).sort();
    const earlierPages = (0, fs_1.existsSync)(listFile) ? JSON.parse((0, fs_1.readFileSync)(listFile, 'utf8')) : [];
    const current = new Set(pages);
    earlierPages
        .filter(page => !current.has(page) && /\.(html|md)$/.test(page) && !page.split('/').includes('..'))
        .forEach(page => (0, fs_1.rmSync)(path.join(outputDir, page), { force: true }));
    (0, fs_1.writeFileSync)(listFile, JSON.stringify(pages, null, 2));
};
exports.removeOldPages = removeOldPages;
