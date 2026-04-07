"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleRoleSkillMaxTips = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    PinballBattleTipsBase_1 = require("./PinballBattleTipsBase");
class PinballBattleRoleSkillMaxTips extends PinballBattleTipsBase_1.PinballBattleTipsBase {
    constructor() {
        super(...arguments), this.eGe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UILayoutBase],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam.RoleId,
            t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e);
        this.GetText(0)?.ShowTextNew(t.RoleSkillReadyDesc), this.eGe = new GenericLayout_1.GenericLayout(this.GetLayoutBase(1), () => new PinballBattleRoleHeadItem), await this.eGe.RefreshByDataAsync([e])
    }
}
exports.PinballBattleRoleSkillMaxTips = PinballBattleRoleSkillMaxTips;
class PinballBattleRoleHeadItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    Refresh(e, t, i) {
        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e);
        this.SetTextureShowUntilLoaded(e.Icon, this.GetTexture(0))
    }
}
//# sourceMappingURL=PinballBattleRoleSkillMaxTips.js.map