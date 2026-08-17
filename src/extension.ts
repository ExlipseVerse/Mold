import * as vscode from 'vscode';
import { templates } from './templates';
import { GenerateStructure } from './generate';

//runs the first time on activation of the extension
export async function activate(context: vscode.ExtensionContext) {

	//exectures once the extenstion runs
	console.log('Mold is active!');
	const templatePath = vscode.Uri.joinPath(context.extensionUri, "templates");

	//commands is registerd like this and we had to change the the command name to match this from package.json/contributors/commands
	const disposable = vscode.commands.registerCommand('mold.createProject', async () => {

		//step1 get the language
		const languages = templates.map(t => {
			return {
				label: t.label,
				description: t.description
			}
		});

		const language = await vscode.window.showQuickPick(
			languages,
			{ placeHolder: "Select a language to begin", canPickMany: false }
		);

		if (!language) { return; }
		console.log("Available template labels:", templates.map(t => t.label));
		
		//step2 get the template from our templates
		const template = templates.find(t => t.label === language.label);

		if (!template) {
			vscode.window.showErrorMessage(`No templates found for ${language.label}`);
			return;
		};

		//step 3 get the structure out of our template
		const structures = template.structure.map(s => {
			return {
				label: s.name,
				description: s.description,
			};
		});

		//step4 get the choice like what the project structure user wants
		const choice = await vscode.window.showQuickPick(
			structures,
			{ placeHolder: "Select a project type", canPickMany: false }
		);

		if (!choice) { return; };

		//get name
		const prjName = await vscode.window.showInputBox({
			prompt: "Enter your project name",
			placeHolder: "MyWproject",
			validateInput(value) {
				const name = value.trim()
				if (!name) {
					return "Project name cannot be empty.";
				}

				if (name === "." || name === "..") {
					return "Invalid project name.";
				}

				if (/[<>:"/\\|?*]/.test(name)) {
					return "Project name contains invalid characters.";
				}

				return undefined;
			},
		}); 
		if (!prjName) { vscode.window.showInformationMessage('enter a project name to construct the structure'); return;}

		//get path to make the proeject on
		const prjPath = await vscode.window.showOpenDialog({
			canSelectFiles:false,
			canSelectFolders:true,
			canSelectMany:false,
			openLabel:"Select Project Location"
		});

		if (!prjPath || prjPath.length === 0) {
			vscode.window.showInformationMessage('select a path to construct the structure');
			return;
		};

		//get location
		const loc = prjPath[0];
		const projectPath = vscode.Uri.joinPath(
			loc,
			prjName
		);

		const tempPath = vscode.Uri.joinPath(
			templatePath,
			language.label,
			choice.label
		);

		try {
			await vscode.workspace.fs.stat(projectPath);

			vscode.window.showErrorMessage(
				`A project named "${prjName}" already exists at this location.`
			);

			return;
		} catch {
			// project dosent exists so its fine
		}
		
		try {
			//now finnally generate
			await GenerateStructure(tempPath, projectPath);

			vscode.window.showInformationMessage(
				`Successfully created ${prjName}!`
			);
		} catch (error) {
			vscode.window.showErrorMessage(
				`Failed to create project: ${error}`
			);
		}
	});

	//disposes for cleanup
	context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
