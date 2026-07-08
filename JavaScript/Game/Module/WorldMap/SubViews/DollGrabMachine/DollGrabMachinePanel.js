"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachinePanel = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
RewardItemBar_1 = require("../RewardItemBar");
TipsListView_1 = require("../TipsListView");
WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA");
WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
class DollGrabMachinePanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA
{
    constructor()
    {
        super(...arguments);
        this.eel = void 0;
        this.h9f = void 0
    }
    GetResourceId()
    {
        return "UiItem_GeneralPanel_Prefab"
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync(), await Promise.all([this.Egv();
this.Igv()])
    }
    async Egv()
    {
        this.h9f = new RewardItemBar_1.RewardItemBar, await this.h9f.CreateThenShowByActorAsync(this.GetItem(8).GetOwner());
        this.h9f.SetTitleNewTxt("")
    }
    async Igv()
    {
        this.eel = new TipsListView_1.InstanceDungeonCostTip, await this.eel.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())
    }
    l3e()
    {
        var e = this.LayoutContext.MarkItem;
        a = e.GetEntityId();
        r = ModelManager_1.ModelManager.DollGrabModel.IsDollGrabMachineDeliveryComplete(e.MapId, a);
        e = ModelManager_1.ModelManager.DollGrabModel.GetDollGrabMachineDeliveryScore(e.MapId, a);
        a = (this.eel?.SetLeftTextNew("KClaw_EndlessReward_Desc", e), r ? "SP_ComChoose" : "SP_LockRing");
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(a);
        this.eel?.SetSprStarByPath(e);
        this.eel?.SetSprStarChangeColor(r);
        this.eel?.SetRightText("");
        this.eel?.SetHelpButtonVisible(!1);
        this.eel?.SetIconVisible(!1)
    }
    jqe()
    {
        var e = this.LayoutContext.MarkItem;
        a = e.GetEntityId();
        e = ModelManager_1.ModelManager.DollGrabModel.GetDollGrabMachineReward(e.MapId, a);
        this.GetItem(8).SetUIActive(!0);
        this.h9f.RebuildRewardsByLevelRewardData(e)
    }
    OnShowWorldMapSecondaryUi(e)
    {
        this.LayoutContext.MarkItem = e;
        this.jqe();
        this.l3e();
        this.UpdateEnableFastMoveLayout(), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateTrackButtonTextWithTrackStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateIconAndTitle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateDesc(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAreaTxtByConfigMarkItem(this.LayoutContext)
    }
}
exports.DollGrabMachinePanel = DollGrabMachinePanel;
//# sourceMappingURL=DollGrabMachinePanel.js.map
