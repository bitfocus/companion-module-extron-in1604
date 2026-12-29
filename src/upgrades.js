// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the input was text
	(_context, { actions }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		for (const action of actions) {
			const option = action.options.input
			if (typeof option?.value !== 'string' || option.isExpression) continue
			option.value = Number(option.value)
			result.updatedActions.push(action)
		}
		return result
	},
]
