export const INPUT_COUNT = 8

export const inputField = { type: 'number', id: 'input', label: 'Input', default: 1, min: 1, max: INPUT_COUNT }

export function getActions(instance) {
	return {
		input: {
			name: 'Switch input',
			options: [inputField],
			callback: ({ options }) => instance.device?.selectInput(options.input),
		},
	}
}
