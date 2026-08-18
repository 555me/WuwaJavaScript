"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeGameShopCostItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
class RoverlikeGameShopCostItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText]]
    }
    Refresh(e, i, o)
    {
        var o = o < e.FinalPrice;
        t = e.OriginalPrice !== e.FinalPrice;
        s = this.GetText(1);
        o = (t ? (t = o ? "RoverRogue_ShopPriceWithDiscount_NE" : "RoverRogue_ShopPriceWithDiscount", LguiUtil_1.LguiUtil.SetLocalTextNew(s, t, e.FinalPrice, e.OriginalPrice)) : (t = o ? "RoverRogue_ShopPrice_NE" : "RoverRogue_ShopPrice", LguiUtil_1.LguiUtil.SetLocalTextNew(s, t, e.FinalPrice)); this.GetText(2).SetUIActive(!1); this.GetTexture(0));
        this.SetItemIcon(o, i)
    }
}
exports.RoverlikeGameShopCostItem = RoverlikeGameShopCostItem;
//# sourceMappingURL=RoverlikeGameShopCostItem.js.map
