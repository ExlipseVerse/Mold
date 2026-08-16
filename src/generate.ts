import * as vscode from 'vscode';
import { templates } from './templates';

export async function GenerateStructure(templatePath: vscode.Uri, destinationPath: vscode.Uri) {

    await vscode.workspace.fs.copy(templatePath, destinationPath, {overwrite:false});
}