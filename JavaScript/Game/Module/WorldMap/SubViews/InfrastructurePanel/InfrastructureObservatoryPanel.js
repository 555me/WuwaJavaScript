"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrastructureObservatoryPanel = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MapVerticalLayoutItem_1 = require("../MapVerticalLayoutItem"),
    WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
class InfrastructureObservatoryPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
    constructor() {
        super(...arguments), this.q_o = void 0
    }
    GetResourceId() {
        return "UiItem_GeneralPanel_Prefab"
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.q_o = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(
            5), () => new MapVerticalLayoutItem_1.MapVerticalLayoutItem)
    }
    SetupWorldMapSecondaryUiLayout() {
        super.SetupWorldMapSecondaryUiLayout(), this.GetVerticalLayout(7)
            .RootUIComp.SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!0), this.GetVerticalLayout(5)
            .RootUIComp.SetUIActive(!0)
    }
    OnShowWorldMapSecondaryUi(e) {
        this.LayoutContext.MarkItem = e, this.Gxm(), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateTrackButtonTextWithTrackStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateIconAndTitle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAreaTxtByConfigMarkItem(this
                .LayoutContext), this.GetText(4)
            .ShowTextNew(e.GetLocaleDesc()), this.UpdateMultiMap(), this.UpdateTopRightIconByTeleportState();
        e = this.UpdateQuickGoto();
        this.LayoutContext.SetConfirmBtnActive(!e), this.wHm(), this.q_o.RefreshByData(this.LHm())
    }
    Gxm() {
        var e = this.LayoutContext.MarkItem;
        this.LayoutContext.SetConfirmBtnEnableClick(!e.IsLocked)
    }
    wHm() {
        var e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetLevelConfigById(ModelManager_1
                .ModelManager.InfrastructureModel.FireLevel),
            r = ConfigManager_1.ConfigManager.InfrastructureConfig.GetMaxLevel(),
            e = Array.from(e.Requirement.entries());
        const a = ModelManager_1.ModelManager.InventoryModel;
        e = e.every(([e, r]) => a.GetItemCountByConfigId(e) >= r);
        ModelManager_1.ModelManager.InfrastructureModel.FireLevel < r && ModelManager_1.ModelManager
            .InfrastructureModel.FireStatus === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusProgress && e && (
                this.GetItem(25)
                .SetUIActive(!0), this.GetText(30)
                .ShowTextNew("Map_BuildObser_BuildAllowedTips"))
    }
    LHm() {
        var e;
        return ModelManager_1.ModelManager.InfrastructureModel.FireLevel < ConfigManager_1.ConfigManager
            .InfrastructureConfig.GetMaxLevel() ? [] : (e = new Date(ModelManager_1.ModelManager
                .InfrastructureModel.FireLevelReachTime * TimeUtil_1.TimeUtil.InverseMillisecond), [{
                LeftTextId: "Build_CompleteTime",
                RightText: TimeUtil_1.TimeUtil.DateFormat3(e),
                ShowBtnHelp: !1,
                ShowIcon: !1,
                ShowSprite: !1,
                ShowScaleIcon: !1
            }])
    }
}
exports.InfrastructureObservatoryPanel = InfrastructureObservatoryPanel;
//# sourceMappingURL=InfrastructureObservatoryPanel.js.map
