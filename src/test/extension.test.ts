import * as assert from 'assert';
import * as vscode from 'vscode';
import { templates } from '../templates';

suite('Mold Generator', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Python template exists', () => {
		const python = templates.find(
			template => template.label === 'Python'
		);

		assert.ok(python);
	});

	test('Python has Basic structure', () => {
		const python = templates.find(
			template => template.label === 'Python'
		);

		assert.ok(python);

		const basic = python.structure.find(
			structure => structure.name === 'Basic'
		);

		assert.ok(basic);
	});

	test('Rust has Backend structure', () => {
		const rust = templates.find(
			template => template.label === 'Rust'
		);

		assert.ok(rust);

		const backend = rust.structure.find(
			structure => structure.name === 'Backend'
		);

		assert.ok(backend);
	});

});
