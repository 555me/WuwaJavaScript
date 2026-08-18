"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ShareBtnItem = void 0;
const UE = require("ue");
ShareRewardById_1 = require("../../../../Core/Define/ConfigQuery/ShareRewardById");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class ShareBtnItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$Wi = 0;
        this.NTt = void 0;
        this.FWt = () =>
        {
            this.NTt?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [3, UE.UIText], [2, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.FWt]]
    }
    OnStart()
    {}
    SetClickCallBack(e)
    {
        this.NTt = e
    }
    SetShareActionId(e)
    {
        this.$Wi = e;
        this.p3v()
    }
    p3v()
    {
        var e = ModelManager_1.ModelManager.ChannelModel.CouldGetShareReward(this.$Wi);
        this.GetItem(1).SetUIActive(e), e && (e = [...ShareRewardById_1.configShareRewardById.GetConfig(this.$Wi).Reward][0]; this.GetText(3).SetText(e[1].toString()); this.GetTexture(2).SetUIActive(!0); e = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e[0]).Icon; this.SetTextureByPath(e; this.GetTexture(2)))
    }
}
exports.ShareBtnItem = ShareBtnItem;
//# sourceMappingURL=ShareBtnItem.js.map
