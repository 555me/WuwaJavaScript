"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeGameShopDiscountTagComponent = void 0;
const UE = require("ue");
MediumItemGridComponent_1 = require("../../../../../../Common/MediumItemGrid/MediumItemGridComponent/MediumItemGridComponent");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
class RoverlikeGameShopDiscountTagComponent extends MediumItemGridComponent_1.MediumItemGridComponent
{
    GetResourceId()
    {
        return "UiItem_ItemDiscountTag"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnRefresh(e)
    {
        var t = e.OriginalPrice > e.FinalPrice;
        e.IsBought || !t ? this.SetActive(!1) : (t = e.OriginalPrice; e = e.FinalPrice; e = Math.floor(e / t * 100), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "RogueInfoViewShopDiscount", (100 - e).toString()); this.SetActive(!0))
    }
}
exports.RoverlikeGameShopDiscountTagComponent = RoverlikeGameShopDiscountTagComponent;
//# sourceMappingURL=RoverlikeGameShopDiscountTagComponent.js.map
