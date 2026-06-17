"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPayAdditiveTagItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class TotalTopUpPayAdditiveTagItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture]
        ]
    }
    OnStart() {
        var e, t = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController
            ?.GetCurrentScoreIconPath();
        t && "" !== t && (e = this.GetTexture(1), this.SetTextureByPath(t, e))
    }
    RefreshByGoodsId(e) {
        var t, i = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController;
        i && (t = 0, (t = i.GetGoodsScore(e)) <= 0 ? this.SetUiActive(!1) : (this.SetUiActive(!0), this.GetText(
                0)
            ?.SetText(t.toString())))
    }
}
exports.TotalTopUpPayAdditiveTagItem = TotalTopUpPayAdditiveTagItem;
//# sourceMappingURL=TotalTopUpPayAdditiveTagItem.js.map
