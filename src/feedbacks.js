import { combineRgb } from '@companion-module/base'
import { inputField } from './actions.js'

export const SELECTED_STYLE = { color: combineRgb(255, 255, 255), bgcolor: combineRgb(255, 0, 0) }

export function getFeedbacks(instance) {
	return {
		input: {
			type: 'boolean',
			name: 'Input is selected',
			defaultStyle: SELECTED_STYLE,
			options: [inputField],
			callback: ({ options }) => instance.device?.input === options.input,
		},
	}
}
