"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CheckInRewardItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
CheckInRewardDefine_1 = require("./CheckInRewardDefine");
class CheckInRewardItem extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ETt = 0;
        this.Pe = void 0;
        this.OnClickAction = void 0;
        this.UFe = () =>
        {
            1 !== this.Pe?.RewardState && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.ETt);
            this.OnClickAction?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIText], [3, UE.UISprite], [4, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.UFe]]
    }
    Refresh(e, i, t)
    {
        switch (this.Pe = e; this.ETt = i; this.GetText(2).SetText("" + t); this.Pe.RewardState)
        {
            case 0:
                return void this.GetTexture(1).SetColor(UE.Color.FromHex(CheckInRewardDefine_1.CheckInRewardDefine.TexIcon1NormalColor));
            case 1:
                return void this.GetTexture(1).SetColor(UE.Color.FromHex(CheckInRewardDefine_1.CheckInRewardDefine.TexIcon1ReceiveColor));
            case 2:
                this.GetTexture(1).SetColor(UE.Color.FromHex(CheckInRewardDefine_1.CheckInRewardDefine.TexIcon1FinishedColor))
        }
    }
    SetTextIcon(e)
    {
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetTextureByPath(e; this.GetTexture(1))
    }
}
exports.CheckInRewardItem = CheckInRewardItem;
//# sourceMappingURL=CheckInRewardItem.js.map
