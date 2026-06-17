"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleCardEffectItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class BattleCardEffectItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CardConfigId = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UINiagara],
            [1, UE.UINiagara]
        ]
    }
    async RefreshNiagara(t, e) {
        StringUtils_1.StringUtils.IsBlank(t) ? e.SetUIActive(!1) : (await this.SetNiagaraSystemByPathAsync(t,
            e), e.SetUIActive(!0))
    }
    async OnBeforeStartAsync() {
        await this.pB1(this.CardConfigId)
    }
    async pB1(t) {
        t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t);
        await Promise.all([this.RefreshNiagara(t.SettingEffect[0], this.GetUiNiagara(0)), this.RefreshNiagara(t
            .SettingEffect[1], this.GetUiNiagara(1))])
    }
    async RefreshEffectById(t) {
        this.CardConfigId !== t && (this.CardConfigId = t, await this.pB1(t))
    }
    PlayStartEffect() {
        var t = this.GetUiNiagara(0),
            e = this.GetUiNiagara(1);
        this.SetActive(!0), t.IsUIActiveSelf() && t.ActivateSystem(!0), e.IsUIActiveSelf() && e.ActivateSystem(!
            0)
    }
    SetCardConfigId(t) {
        this.CardConfigId = t
    }
}
exports.BattleCardEffectItem = BattleCardEffectItem;
//# sourceMappingURL=BattleCardEffectItem.js.map
