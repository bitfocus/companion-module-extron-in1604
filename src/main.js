import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { getConfigFields } from './config.js'
import { getFeedbacks } from './feedbacks.js'
import { getPresets } from './presets.js'
import { Switcher } from './switcher.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class SwitcherInstance extends InstanceBase {
	/** @type {Switcher | undefined} */
	device

	async init(config, _isFirstInit, secrets) {
		this.setActionDefinitions(getActions(this))
		this.setFeedbackDefinitions(getFeedbacks(this))
		this.setVariableDefinitions({ input: { name: 'Selected input' } })
		const { structure, presets } = getPresets()
		this.setPresetDefinitions(structure, presets)
		await this.configUpdated(config, secrets)
	}

	async configUpdated(config, secrets) {
		await this.destroy()
		this.device = new Switcher(
			{ host: config.host, password: secrets?.password },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
				onInput: () => this.#showInput(),
			},
		)
		this.#showInput()
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}

	#showInput() {
		this.setVariableValues({ input: this.device?.input })
		this.checkFeedbacks('input')
	}
}
