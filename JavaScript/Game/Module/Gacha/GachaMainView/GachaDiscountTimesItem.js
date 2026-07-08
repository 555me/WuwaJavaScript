"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaDiscountTimesItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../Util/LguiUtil");
class GachaDiscountTimesItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UIText], [3, UE.UIText]]
    }
    Refresh(e)
    {
        var t = e.UN0;
        i = e.PN0;
        i = Math.max(0, i - t);
        t = 0 < i;
        s = 0 < e.$Us ? e.$Us : 1;
        i = Math.floor(i / s);
        s = (this.GetSprite(1).SetUIActive(t); this.GetSprite(0).SetUIActive(!t); this.GetText(2));
        u = this.GetText(3);
        t = (s.useChangeColor = t; u.useChangeColor = t; 1 === e.$Us ? "DiscountCount_1" : 10 === e.$Us ? "DiscountCount_2" : "");
        t ? LguiUtil_1.LguiUtil.SetLocalTextNew(s, t) : s.SetText(""), LguiUtil_1.LguiUtil.SetLocalTextNew(u, "DiscountCount_Num", i.toString())
    }
}
exports.GachaDiscountTimesItem = GachaDiscountTimesItem;
//# sourceMappingURL=GachaDiscountTimesItem.js.map
