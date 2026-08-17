import * as assert from 'assert';
import * as vscode from 'vscode';
import { templates } from '../templates';

suite('Mold Generator', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Python has template structure', () => {
		const python = templates.find(
			template => template.label === 'Python'
		);

		assert.ok(python);

		const basic = python.structure.find(
			structure => structure.name === 'Basic'
		);

		const fastapi = python.structure.find(
			structure => structure.name === 'FastAPI'
		);

		const backend = python.structure.find(
			structure => structure.name === 'Backend'
		);

		assert.ok(basic && fastapi && backend, "python template failed");
	});

	test('Rust has template structure', () => {
		const rust = templates.find(
			template => template.label === 'Rust'
		);

		assert.ok(rust);

		const backend = rust.structure.find(
			structure => structure.name === 'Backend'
		);

		const cli = rust.structure.find(
			structure => structure.name === 'CLI'
		);

		const basic = rust.structure.find(
			structure => structure.name === 'Basic'
		);

		assert.ok(backend && basic && cli, "rust template failed");
	});

	test('Node has template structure', () => {
		const node = templates.find(
			template => template.label === 'Node'
		);

		assert.ok(node);

		const backend = node.structure.find(
			structure => structure.name === 'Backend'
		);

		const express = node.structure.find(
			structure => structure.name === 'Express'
		);

		const basic = node.structure.find(
			structure => structure.name === 'Basic'
		);

		assert.ok(backend && basic && express, "node template failed");
	});
});
