"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPayShopTagItem = void 0;
const UE = require("ue"),
    PayItemDefine_1 = require("../../../../PayItem/PayItemDefine"),
    PayShopGoods_1 = require("../../../../PayShop/PayShopData/PayShopGoods"),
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
        var e, t = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController?.GetCurrentScoreIconPath();
        t && "" !== t && (e = this.GetTexture(1), this.SetTextureByPath(t, e))
    }
    Refresh(t) {
        var o = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController;
        if (o) {
            let e = 0;
            t instanceof PayShopGoods_1.PayShopGoods ? e = o.GetGoodsScore(t.GetGoodsId()) : t instanceof PayItemDefine_1.PayItemData && (e = o.GetRechargeItemScore(t.PayItemId)), e <= 0 ? this.SetUiActive(!1) : (this.SetUiActive(!0), this.GetText(0)?.SetText(e.toString()))
        }
    }
}
exports.TotalTopUpPayShopTagItem = TotalTopUpPayShopTagItem;
//# sourceMappingURL=TotalTopUpPayShopTagItem.js.map