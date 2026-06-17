"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffQuestPanel = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ConditionGroupData_1 = require("../../../Activity/ConditionGroupData"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    MarkUiUtils_1 = require("../../../Map/Mark/Misc/MarkUiUtils"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    WorldMapSecondaryUi_1 = require("../../ViewComponent/WorldMapSecondaryUi"),
    WorldMapController_1 = require("../../WorldMapController"),
    SheriffPopupRightItem_1 = require("./SheriffPopupRightItem");
class SheriffQuestPanel extends WorldMapSecondaryUi_1.WorldMapSecondaryUi {
    constructor() {
        super(...arguments), this.FRe = 0, this.bOe = void 0, this.PanelLock = void 0, this.PanelActivate =
            void 0, this.QWi = void 0, this.UiBgItem = void 0, this.g5m = () => {
                var i;
                this.QWi && (ControllerHolder_1.ControllerHolder.QuestNewController.RequestTrackQuest(this.FRe,
                        !0, 2), void 0 !== (i = (i = this.XI0()) ? MarkUiUtils_1.MarkUiUtils
                        .FindNearbyValidGotoMarkByPosition(this.Map, i) : void 0) ? WorldMapController_1
                    .WorldMapController.TryTeleport(i, () => {
                        this.Close()
                    }) : UiManager_1.UiManager.ResetToBattleView(i => {
                        i && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                            .ShowTipsByTextId("FunctionMap_Content_12")
                    }))
            }, this.V1C = () => {
                var i = ConfigManager_1.ConfigManager.SheriffConfig?.GetQuestConfigByQuestId(this.FRe);
                if (i) {
                    var e = [],
                        t = ConfigManager_1.ConfigManager.ConditionConfig?.GetGroupConditionIds(i
                            .UnlockConditionGroupId);
                    if (t) {
                        for (const a of t) {
                            var r, o = ConfigManager_1.ConfigManager.ConditionConfig?.GetConditionConfig(a);
                            if (o) {
                                let i = -1;
                                if (!StringUtils_1.StringUtils.IsEmpty(o.Description)) {
                                    o.AccessId && (r = ConfigManager_1.ConfigManager.GetWayConfig
                                        ?.GetConfigById(o.AccessId), i = r?.SkipName ?? -1);
                                    const n = {
                                        ConditionId: a,
                                        ConditionTextId: o.Description,
                                        IsFinished: !1,
                                        AccessId: o.AccessId,
                                        AccessType: i
                                    };
                                    e.push(n)
                                }
                            }
                        }
                        const n = new ConditionGroupData_1.ConditionGroupData(i.UnlockConditionGroupId, e);
                        UiManager_1.UiManager.OpenView("CommonConditionView", n)
                    }
                }
            }, this.rOe = () => {
                var i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return i.ShowReceivedCallBack = () => ModelManager_1.ModelManager.QuestNewModel
                    .CheckQuestFinished(this.FRe), i
            }
    }
    GetResourceId() {
        return "UiItem_SkeEyeRecordPopup"
    }
    GetPopupRightItem() {
        return new SheriffPopupRightItem_1.SheriffPopupRightItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.g5m]
        ]
    }
    XI0() {
        var i = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.FRe);
        if (i && i.HasBehaviorTree()) {
            var e = this.YI0(this.FRe);
            if (e) return i.GetNodeTrackPosition(e)
        }
    }
    YI0(i) {
        i = ModelManager_1.ModelManager.QuestNewModel.GetQuest(i);
        if (i && i.HasBehaviorTree()) {
            var e = i.IsSuspend();
            if (!e) {
                e = i.GetCurrentActiveChildQuestNode();
                if (e) return e.NodeId
            }
        }
    }
    async OnBeforeStartAsync() {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this
        .rOe);
        var i = [];
        this.PanelLock = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, this.PanelLock
            .ButtonCallBack = this.V1C, i.push(this.PanelLock.CreateByActorAsync(this.GetItem(5)
                .GetOwner())), this.PanelActivate = new ActivityFunctionalTypeA_1
            .FunctionalPanelConditionActivate, i.push(this.PanelActivate.CreateByActorAsync(this.GetItem(6)
                .GetOwner())), i.push(this.UiBgItem?.CreateByResourceIdAsync("UiView_SkyEyeMapMain", this
                .ParentUiItem, this.UsePool)), await Promise.all(i), this.PanelActivate?.SetTextByTextId(
                "FunctionMap_Content_8"), this.UiBgItem && (i = this.GetOriginalActor()
                .GetComponentByClass(UE.UIItem.StaticClass()), this.UiBgItem.AttachItem(i, this.GetRootItem()),
                this.UiBgItem.SetPopupViewBase(), this.UiBgItem.OverrideBackBtnCallBack(this.Close), this
                .AddChild(this.UiBgItem))
    }
    OnShowWorldMapSecondaryUi(e) {
        this.QWi = e, this.FRe = e.QuestId;
        var t = ConfigManager_1.ConfigManager.SheriffConfig.GetQuestConfigByQuestId(this.FRe);
        if (t) {
            var r = ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(this.FRe),
                o = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(this.FRe),
                n = 0 === o,
                e = (this.UiBgItem?.SetTitleIcon(e.IconPath), this.UiBgItem?.SetTitleText(e.GetTitleText()),
                    StringUtils_1.StringUtils.IsEmpty(t.Picture) ? this.GetTexture(0)
                    .SetUIActive(!1) : (e = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(
                        "T_RecordPopupLock"), this.TrySetTextureByPath(n ? e : t.Picture, this.GetTexture(
                        0))), ModelManager_1.ModelManager.QuestNewModel.GetDisplayRewardCommonInfo(this.FRe) ??
                    ModelManager_1.ModelManager.QuestNewModel.GetDisplayRewardCommonInfoFromQuestConfig(this
                        .FRe));
            e && this.bOe?.RefreshByData(e);
            let i = void 0;
            i = r ? (e = ModelManager_1.ModelManager.WorldModel?.GetWorldState(t.GlobalVar) ?? 0, t
                    .FinishedDescDic.get(e)) : t.UnFinishDesc, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this
                    .GetText(1), i), n ? (this.PanelLock?.SetUiActive(!0), this.PanelLock?.SetTextByTextId(
                    LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t
                        .UnlockConditionGroupId))) : this.PanelLock?.SetUiActive(!1), this.PanelActivate
                ?.SetUiActive(r), this.GetButton(4)
                .RootUIComp.SetUIActive(!r && !n);
            e = new LogReportDefine_1.SheriffQuestLogEvent;
            e.i_area_id = this.QWi.MarkConfig.EntityConfigId, e.i_quest_id = this.FRe, e.i_quest_status = o,
                ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)
        }
    }
}
exports.SheriffQuestPanel = SheriffQuestPanel;
//# sourceMappingURL=SheriffQuestPanel.js.map
