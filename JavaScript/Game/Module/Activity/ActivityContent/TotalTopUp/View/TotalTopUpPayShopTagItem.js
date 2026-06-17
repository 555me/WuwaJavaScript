"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPayShopTagItem = void 0;
const UE = require("ue"),
    PayShopExtraTagItem_1 = require("../../../../PayShop/PayShopTab/TabItem/PayShopExtraTagItem"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class TotalTopUpPayShopTagItem extends PayShopExtraTagItem_1.PayShopExtraTagItem {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture]
        ]
    }
    OnStart() {
        var t, e = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController
            ?.GetCurrentScoreIconPath();
        e && "" !== e && (t = this.GetTexture(1), this.SetTextureByPath(e, t))
    }
    Refresh(e) {
        var o = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController;
        if (o) {
            let t = 0;
            e.PayShopGoodsId ? t = o.GetGoodsScore(e.PayShopGoodsId) : e.PayItemId && (t = o
                .GetRechargeItemScore(e.PayItemId)), t <= 0 ? this.SetUiActive(!1) : (this.SetUiActive(!0),
                this.GetText(0)
                ?.SetText(t.toString()))
        }
    }
}
exports.TotalTopUpPayShopTagItem = TotalTopUpPayShopTagItem;
//# sourceMappingURL=TotalTopUpPayShopTagItem.js.map
