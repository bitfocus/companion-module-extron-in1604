import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

test('the input becomes a number', () => {
	const actions = [
		{ actionId: 'input', options: { input: { isExpression: false, value: '3' } } },
		{ actionId: 'input', options: { input: { isExpression: true, value: '$(custom:input)' } } },
	]
	const { updatedActions } = UpgradeScripts[0]({ currentConfig: {} }, { config: null, actions, feedbacks: [] })
	assert.deepEqual(updatedActions, [{ actionId: 'input', options: { input: { isExpression: false, value: 3 } } }])
})
