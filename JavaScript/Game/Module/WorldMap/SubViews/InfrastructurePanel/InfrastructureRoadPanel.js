"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrastructureRoadPanel = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    InfrastructureDefine_1 = require("../../../Infrastructure/InfrastructureDefine"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MapSubViewRewardPanel_1 = require("../MapSubViewRewardPanel"),
    MapVerticalLayoutItem_1 = require("../MapVerticalLayoutItem"),
    WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
class InfrastructureRoadPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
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
        this.LayoutContext.SetConfirmBtnActive(!e), this.wHm(), this.q_o.RefreshByData(this.LHm()), this.L3f(),
            this.Nqe()
    }
    Gxm() {
        var e = this.LayoutContext.MarkItem;
        this.LayoutContext.SetConfirmBtnEnableClick(!e.IsLocked)
    }
    wHm() {
        var e = this.LayoutContext.MarkItem,
            e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigByMarkId(e.MarkId),
            t = ModelManager_1.ModelManager.InfrastructureModel.GetRoadDataByRoadId(e.Id)
            ?.Status ?? Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusLock,
            e = Array.from(e.Requirement.entries());
        const r = ModelManager_1.ModelManager.InventoryModel;
        e = e.every(([e, t]) => r.GetItemCountByConfigId(e) >= t);
        t === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusProgress && e && (this.GetItem(25)
            .SetUIActive(!0), this.GetText(30)
            .ShowTextNew("Map_BuildRoad_BuildAllowedTips"))
    }
    LHm() {
        var e = this.LayoutContext.MarkItem,
            e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigByMarkId(e.MarkId),
            t = ModelManager_1.ModelManager.InfrastructureModel.GetRoadDataByRoadId(e.Id),
            r = t?.Status ?? Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusLock,
            a = {
                LeftTextId: "Map_BuildRoad_State",
                RightTextId: r === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusComplete ?
                    "Map_BuildRoad_State_BuildingComplete" : "Map_BuildRoad_State_Building",
                ShowBtnHelp: !1,
                ShowIcon: !1,
                ShowSprite: !1,
                ShowScaleIcon: !1
            };
        return r === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusComplete ? (r = new Date((t?.CompleteTime ??
            0) * TimeUtil_1.TimeUtil.InverseMillisecond), [a, {
            LeftTextId: "PrefabTextItem_1724067072_Text",
            RightText: TimeUtil_1.TimeUtil.DateFormat3(r),
            ShowBtnHelp: !1,
            ShowIcon: !1,
            ShowSprite: !1
        }]) : [a, {
            LeftTextId: "JijianTask_ConstructionDifficulty",
            ShowBtnHelp: !1,
            ShowIcon: !1,
            ShowSprite: !1,
            ShowScaleIcon: !0,
            ScaleIconPath: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourceConfig(
                    InfrastructureDefine_1.difficultySpriteResourceId[e.Difficulty])
                .Path
        }]
    }
    L3f() {
        var e = this.LayoutContext.MarkItem,
            e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigByMarkId(e.MarkId);
        ModelManager_1.ModelManager.InfrastructureModel.GetRoadDataByRoadId(e.Id)
            ?.Status !== Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusComplete && (this.GetVerticalLayout(7)
                .RootUIComp.SetUIActive(!0), this.GetItem(8)
                .SetUIActive(!0), e = Array.from(e.Requirement.entries())
                .sort((e, t) => e[0] - t[0])
                .map(([e, t]) => [{
                    ItemId: e,
                    IncId: 0
                }, t]), this.RewardsView.RebuildRewardsByData(e), this.RewardsView.SetTitleNewTxt(
                    "PrefabTextItem_3987853903_Text"))
    }
    Nqe() {
        var e = this.LayoutContext.MarkItem,
            e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigByMarkId(e.MarkId);
        ModelManager_1.ModelManager.InfrastructureModel.GetRoadDataByRoadId(e.Id)
            ?.Status === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusComplete ? this.GetItem(48)
            .SetUIActive(!1) : (this.GetItem(48)
                .SetUIActive(!0), this.GetText(49)
                .ShowTextNew("PrefabTextItem_3953589534_Text"), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(50), e.EffectDes[0], e.FireExpReward.toString()))
    }
}
exports.InfrastructureRoadPanel = InfrastructureRoadPanel;
//# sourceMappingURL=InfrastructureRoadPanel.js.map
