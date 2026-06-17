"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleSkillDpadItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class BattleSkillDpadItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.x5e = [], this.DNf = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.x5e.push(this.GetItem(1)), this.x5e.push(this.GetItem(2)), this.x5e.push(this.GetItem(3)), this.x5e
            .push(this.GetItem(4));
        for (let t = 0; t < 4; t++) this.DNf.push(!0)
    }
    SetVisible(t) {
        t ? this.IsShowOrShowing || this.Show() : this.IsShowOrShowing && this.Hide()
    }
    SetArrowVisible(t, s) {
        this.x5e[t].SetUIActive(s)
    }
    SetBgVisible(t) {
        this.GetItem(0)
            .SetUIActive(t)
    }
    SetArrowEnable(t, s, e = !1) {
        this.DNf[t] === s && !e || (s ? this.x5e[t].SetAlpha(1) : this.x5e[t].SetAlpha(.2), this.DNf[t] = s)
    }
}
exports.BattleSkillDpadItem = BattleSkillDpadItem;
//# sourceMappingURL=BattleSkillDpadItem.js.map
