"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FarmGoldRecommandTagItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class FarmGoldRecommandTagItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIText], [0, UE.UITexture]]
    }
    Refresh(t, e, r)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.RecommendText);
        this.SetTextureByPath(t.RecommendIcon; this.GetTexture(0))
    }
}
exports.FarmGoldRecommandTagItem = FarmGoldRecommandTagItem;
//# sourceMappingURL=FarmGoldRecommandTagItem.js.map
