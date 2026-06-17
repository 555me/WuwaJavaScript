"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleRoleSelectFetterItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RogueBattleRoleSelectFetterItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnToggleClick = void 0, this.ALu = void 0, this.XA1 = t => {
            t && this.OnToggleClick?.(this.ALu)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.XA1]
        ]
    }
    Refresh(t, e, i) {
        var r, s, o, h = t.v9n,
            h = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBond(h),
            t = (this.ALu = t)
            .F6n,
            a = ConfigManager_1.ConfigManager.RogueBattleConfig.GetBondLvConfigByLv(t);
        h && a && (o = this.GetTexture(2), r = this.GetText(3), s = this.GetText(4), o.SetChangeColor(0 === t &&
                !e, o.changeColor), this.SetTextureShowUntilLoaded(h.Icon, o), o = this.GetSprite(1), a = UE
            .Color.FromHex(a.LvColor), o.SetColor(a), o.SetUIActive(0 < t && !e), r.SetColor(a), s.SetColor(
                a), LguiUtil_1.LguiUtil.SetLocalTextNew(r, "RogueResSynergyLV", t), LguiUtil_1.LguiUtil
            .SetLocalTextNew(s, h.Name))
    }
    OnSelected(t) {
        var e = this.GetSprite(1),
            i = this.GetTexture(2);
        i.SetChangeColor(!1, i.changeColor), e.SetUIActive(!1), this.GetExtendToggle(0)
            .SetToggleState(1, t)
    }
    OnDeselected(t) {
        var e = this.ALu?.F6n,
            i = this.GetSprite(1),
            r = this.GetTexture(2);
        i.SetUIActive(0 < e), r.SetChangeColor(0 === e, r.changeColor), this.GetExtendToggle(0)
            .SetToggleState(0, t)
    }
    GetKey(t, e) {
        return t.v9n
    }
}
exports.RogueBattleRoleSelectFetterItem = RogueBattleRoleSelectFetterItem;
//# sourceMappingURL=RogueBattleRoleSelectFetterItem.js.map
