"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerModeSettlementTitleItem = exports.WheelTowerModeTitleItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class WheelTowerModeTitleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIText]
        ]
    }
    Refresh(e) {
        this.GetTexture(0)
            .SetUIActive(!e), this.GetTexture(1)
            .SetUIActive(e);
        var t = this.GetText(2),
            i = e ? "WheelTowerModeTitle_Endless" : "WheelTowerModeTitle_Normal";
        t?.SetChangeColor(e, t.changeColor), LguiUtil_1.LguiUtil.SetLocalTextNew(t, i)
    }
}
exports.WheelTowerModeTitleItem = WheelTowerModeTitleItem;
class WheelTowerModeSettlementTitleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText]
        ]
    }
    Refresh(e) {
        this.GetTexture(0)
            .SetUIActive(!e), this.GetTexture(1)
            .SetUIActive(e);
        var t = this.GetTexture(2),
            i = this.GetText(3),
            s = e ? "WheelTowerModeTitle_Endless" : "WheelTowerModeTitle_Normal";
        t?.SetChangeColor(e, t.changeColor), i?.SetChangeColor(e, i.changeColor), LguiUtil_1.LguiUtil
            .SetLocalTextNew(i, s)
    }
}
exports.WheelTowerModeSettlementTitleItem = WheelTowerModeSettlementTitleItem;
//# sourceMappingURL=WheelTowerModeTitleItem.js.map
