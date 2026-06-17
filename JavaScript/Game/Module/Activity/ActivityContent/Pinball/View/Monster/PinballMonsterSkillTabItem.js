"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMonsterSkillTabItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballMonsterSkillTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.jA1 = t => {
            this.Data && this.Data.OnSelected(this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.jA1]
        ]
    }
    Refresh(t) {
        this.Data = t, this.RefreshToggle(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Name)
    }
    RefreshToggle(t) {
        var i;
        this.Data && (i = this.Data.IsSelected ? 1 : 0, this.GetExtendToggle(0)
            ?.SetToggleState(i, !1, !1, t))
    }
}
exports.PinballMonsterSkillTabItem = PinballMonsterSkillTabItem;
//# sourceMappingURL=PinballMonsterSkillTabItem.js.map
