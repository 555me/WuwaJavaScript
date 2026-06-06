"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleQuickHackLongPressItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class BattleQuickHackLongPressItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CurrentPressTime = 0, this.dYp = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UITexture],
            [8, UE.UISprite]
        ]
    }
    OnBeforeShow() {
        this.cEo()
    }
    StartLongPress(s) {
        this.CurrentPressTime = 0, this.dYp = s, this.cEo()
    }
    StopLongPress() {
        this.CurrentPressTime = 0, this.dYp = 0, this.cEo()
    }
    Update(s) {
        0 < this.dYp && (this.CurrentPressTime += s, this.cEo())
    }
    cEo() {
        var s = this.dYp <= 0 ? 0 : this.CurrentPressTime >= this.dYp ? 1 : this.CurrentPressTime / this.dYp;
        this.GetTexture(0).SetFillAmount(s)
    }
}
exports.BattleQuickHackLongPressItem = BattleQuickHackLongPressItem;
//# sourceMappingURL=BattleQuickHackLongPressItem.js.map