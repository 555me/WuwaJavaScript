"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleQuickHackLongPressItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class BattleQuickHackLongPressItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CurrentPressTime = 0, this.gYp = 0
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
        this.CurrentPressTime = 0, this.gYp = s, this.cEo()
    }
    StopLongPress() {
        this.CurrentPressTime = 0, this.gYp = 0, this.cEo()
    }
    Update(s) {
        0 < this.gYp && (this.CurrentPressTime += s, this.cEo())
    }
    cEo() {
        var s = this.gYp <= 0 ? 0 : this.CurrentPressTime >= this.gYp ? 1 : this.CurrentPressTime / this.gYp;
        this.GetTexture(0).SetFillAmount(s)
    }
}
exports.BattleQuickHackLongPressItem = BattleQuickHackLongPressItem;
//# sourceMappingURL=BattleQuickHackLongPressItem.js.map