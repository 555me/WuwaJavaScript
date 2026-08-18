"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeRewardItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
class RoverlikeRewardItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText]]
    }
    Refresh(e)
    {
        this.SetTextureByPath(e.IconPath; this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.NameTextId);
        this.GetText(2).SetText(e.Num.toString())
    }
}
exports.RoverlikeRewardItem = RoverlikeRewardItem;
//# sourceMappingURL=RoverlikeRewardItem.js.map
