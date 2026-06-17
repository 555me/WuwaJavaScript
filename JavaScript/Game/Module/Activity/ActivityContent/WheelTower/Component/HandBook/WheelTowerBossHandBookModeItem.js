"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossHandBookModeItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerBossHandBookModeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickToggleBack = void 0, this.ouf = !1, this.N8e = e => {
            this.OnClickToggleBack?.(this.ouf, this.GetExtendToggle(0), e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    Refresh(e, t, s) {
        e = (this.ouf = e) ? "WheelTowerModeTitle_Endless" : "WheelTowerModeTitle_Normal";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e), this.GetItem(2)
            .SetUIActive(!1)
    }
    OnSelected(e) {
        this.N8e(e)
    }
}
exports.WheelTowerBossHandBookModeItem = WheelTowerBossHandBookModeItem;
//# sourceMappingURL=WheelTowerBossHandBookModeItem.js.map
