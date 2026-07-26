"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeGameShopRefreshItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
class RoverlikeGameShopRefreshItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.VC = void 0;
        this.zwd = () =>
        {
            this.VC?.()
        }
    }
    BindOnRefresh(e)
    {
        this.VC = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText], [3, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.zwd]]
    }
    Refresh(e, s, i, t, r)
    {
        var o = this.GetText(1);
        h = this.GetText(2);
        o = (LguiUtil_1.LguiUtil.SetLocalTextNew(o, "RoverRogue_RefreshCount", s, i), r < e);
        r = (h.SetChangeColor(o, h.changeColor), LguiUtil_1.LguiUtil.SetLocalTextNew(h, "RoverRogue_RefreshCost", e); this.GetTexture(3));
        this.SetItemIcon(r, t);
        this.GetButton(0).SetSelfInteractive(s < i)
    }
}
exports.RoverlikeGameShopRefreshItem = RoverlikeGameShopRefreshItem;
//# sourceMappingURL=RoverlikeGameShopRefreshItem.js.map
