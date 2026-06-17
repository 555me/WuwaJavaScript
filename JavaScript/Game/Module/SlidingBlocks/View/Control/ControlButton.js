"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ControlButton = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    BattleUiNiagaraItem_1 = require("../../../BattleUi/Views/BattleUiNiagaraItem");
class ControlButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Button = void 0, this.ClickEffect = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [5, UE.UIButtonComponent],
            [10, UE.UINiagara]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.Button = this.GetButton(5), this.ClickEffect =
            new BattleUiNiagaraItem_1.BattleUiNiagaraItem(this.GetUiNiagara(10))
    }
    PlayClickEffect() {
        this.ClickEffect?.Play()
    }
}
exports.ControlButton = ControlButton;
//# sourceMappingURL=ControlButton.js.map
