import * as vscode from 'vscode';
import Gtags from './global/gtags';
import Configuration from './configuration';
import Logger from './logger';

export default class RebuildLibraryPathGtagsHandler {
    gtags: Gtags;
    configuration: Configuration;

    constructor(gtags: Gtags, configuration: Configuration) {
        this.gtags = gtags;
        this.configuration = configuration;
    }

    rebuildLibraryPathGtags() {
        const paths = this.configuration.collectLibraryPaths();
        if (paths.length === 0) {
            vscode.window.showWarningMessage('gnuGlobal.libraryPath is not configured');
            return;
        }

        const errors: string[] = [];
        for (const libraryPath of paths) {
            try {
                this.gtags.rebuildTags(vscode.Uri.file(libraryPath));
            } catch (e) {
                Logger.error("Failed to build tag for " + libraryPath + ". " + e);
                errors.push(libraryPath);
            }
        }

        if (0 == errors.length) {
            vscode.window.showInformationMessage('Build tag files successfully');
        } else {
            vscode.window.showErrorMessage("Failed to build tag files: " + errors);
        }
    }
}
