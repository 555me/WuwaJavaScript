"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrTreePanel = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MapSubViewRewardPanel_1 = require("../MapSubViewRewardPanel"),
    MapVerticalLayoutItem_1 = require("../MapVerticalLayoutItem"),
    WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
class VillageInfrTreePanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
    constructor() {
        super(...arguments), this.q_o = void 0, this.RewardsView = new MapSubViewRewardPanel_1
            .MapSubViewRewardPanel
    }
    GetResourceId() {
        return "UiItem_GeneralPanel_Prefab"
    }
    async OnBeforeStartAsync() {
        await Promise.all([super.OnBeforeStartAsync(), this.R3f()]), this.q_o = new GenericLayout_1
            .GenericLayout(this.GetVerticalLayout(5), () => new MapVerticalLayoutItem_1.MapVerticalLayoutItem)
    }
    SetupWorldMapSecondaryUiLayout() {
        super.SetupWorldMapSecondaryUiLayout(), this.GetVerticalLayout(7)
            .RootUIComp.SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!0), this.GetVerticalLayout(5)
            .RootUIComp.SetUIActive(!0)
    }
    async R3f() {
        await this.RewardsView.CreateThenShowByActorAsync(this.GetItem(8)
            .GetOwner())
    }
    OnShowWorldMapSecondaryUi(e) {
        this.LayoutContext.MarkItem = e, this.Gxm(), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateTrackButtonTextWithTrackStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateIconAndTitle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAreaTxtByConfigMarkItem(this
                .LayoutContext), this.GetText(4)
            .ShowTextNew(e.GetLocaleDesc()), this.UpdateMultiMap(), this.UpdateTopRightIconActive();
        e = this.UpdateQuickGoto();
        this.LayoutContext.SetConfirmBtnActive(!e), this.wHm(), this.q_o.RefreshByData(this.LHm()), this.L3f()
    }
    Gxm() {
        var e = this.LayoutContext.MarkItem;
        this.LayoutContext.SetConfirmBtnEnableClick(!e.IsLocked)
    }
    wHm() {
        var e = this.LayoutContext.MarkItem,
            e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetTreeConfigByMarkId(e.MarkId);
        ModelManager_1.ModelManager.VillageInfrModel.GetCanTreeLevelUp(e.Id) ? (this.GetItem(25)
                .SetUIActive(!0), this.GetText(30)
                .ShowTextNew("VillageInfr_Map_Tree5")) : this.GetItem(25)
            .SetUIActive(!1)
    }
    LHm() {
        var e = this.LayoutContext.MarkItem,
            e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetTreeConfigByMarkId(e.MarkId);
        return [{
            LeftTextId: "VillageInfr_Map_Tree1",
            RightTextId: (ModelManager_1.ModelManager.VillageInfrModel.GetTreeData(e.Id)
                    ?.Status ?? Protocol_1.Aki.Protocol.d8C.Proto_InfrV2StatusLock) === Protocol_1.Aki
                .Protocol.d8C.Proto_InfrV2StatusComplete ? "VillageInfr_Map_Tree3" :
                "VillageInfr_Map_Tree2",
            ShowBtnHelp: !1,
            ShowIcon: !1,
            ShowSprite: !1,
            ShowScaleIcon: !1
        }]
    }
    L3f() {
        var e = this.LayoutContext.MarkItem,
            e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetTreeConfigByMarkId(e.MarkId);
        ModelManager_1.ModelManager.VillageInfrModel.GetTreeData(e.Id)
            ?.Status !== Protocol_1.Aki.Protocol.d8C.Proto_InfrV2StatusComplete && (this.GetVerticalLayout(7)
                .RootUIComp.SetUIActive(!0), this.GetItem(8)
                .SetUIActive(!0), e = Array.from(e.Requirement.entries())
                .sort((e, a) => e[0] - a[0])
                .map(([e, a]) => [{
                    ItemId: e,
                    IncId: 0
                }, a]), this.RewardsView.RebuildRewardsByData(e), this.RewardsView.SetTitleNewTxt(
                    "VillageInfr_Map_Tree4"))
    }
}
exports.VillageInfrTreePanel = VillageInfrTreePanel;
//# sourceMappingURL=VillageInfrTreePanel.js.map
