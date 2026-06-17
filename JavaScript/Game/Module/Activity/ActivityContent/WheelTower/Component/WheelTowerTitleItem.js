"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTitleItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class WheelTowerTitleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UITexture]
        ]
    }
    OnBeforeShow() {
        var e = this.OpenParam,
            i = (this.GetTexture(0)
                ?.SetUIActive(e), this.GetTexture(1)
                ?.SetUIActive(!e), e ? "WheelTowerModeTitle_Endless" : "WheelTowerModeTitle_Normal"),
            t = this.GetText(2);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, i), t?.SetChangeColor(e, t.changeColor), this.GetTexture(3)
            ?.SetUIActive(e), this.GetTexture(4)
            ?.SetUIActive(!e)
    }
}
exports.WheelTowerTitleItem = WheelTowerTitleItem;
//# sourceMappingURL=WheelTowerTitleItem.js.map
