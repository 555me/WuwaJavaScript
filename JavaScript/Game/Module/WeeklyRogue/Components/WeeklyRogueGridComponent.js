"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRougeShopDiscountTag = void 0;
const UE = require("ue"),
    MediumItemGridComponent_1 = require("../../Common/MediumItemGrid/MediumItemGridComponent/MediumItemGridComponent"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class WeeklyRougeShopDiscountTag extends MediumItemGridComponent_1.MediumItemGridComponent {
    GetResourceId() {
        return "UiItem_ItemDiscountTag"
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnRefresh(e) {
        e = 100 * (1 - e.qN_ / e.kN_);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "RogueInfoViewShopDiscount", e)
    }
}
exports.WeeklyRougeShopDiscountTag = WeeklyRougeShopDiscountTag;
//# sourceMappingURL=WeeklyRogueGridComponent.js.map
