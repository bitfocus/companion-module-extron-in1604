import { combineRgb } from '@companion-module/base'
import { INPUT_COUNT } from './actions.js'
import { SELECTED_STYLE } from './feedbacks.js'

const input = { isExpression: true, value: '$(local:input)' }

export function getPresets() {
	return {
		presets: {
			input: {
				type: 'simple',
				name: 'Switch input',
				style: {
					text: 'Input $(local:input)',
					size: 18,
					color: combineRgb(255, 255, 255),
					bgcolor: combineRgb(0, 0, 0),
				},
				steps: [{ down: [{ actionId: 'input', options: { input } }], up: [] }],
				feedbacks: [{ feedbackId: 'input', options: { input }, style: SELECTED_STYLE }],
				localVariables: [{ variableType: 'simple', variableName: 'input', startupValue: 1 }],
			},
		},
		structure: [
			{
				id: 'inputs',
				name: 'Inputs',
				definitions: [
					{
						id: 'input',
						name: 'Switch input',
						type: 'template',
						presetId: 'input',
						templateVariableName: 'input',
						templateValues: Array.from({ length: INPUT_COUNT }, (_, i) => ({ name: `Input ${i + 1}`, value: i + 1 })),
					},
				],
			},
		],
	}
}
