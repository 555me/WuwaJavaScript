"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffQuestPanel = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityFunctionalTypeA_1 = require("../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA");
ConditionGroupData_1 = require("../../../Activity/ConditionGroupData");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
LogReportDefine_1 = require("../../../LogReport/LogReportDefine");
MapController_1 = require("../../../Map/Controller/MapController");
MarkUiUtils_1 = require("../../../Map/Mark/Misc/MarkUiUtils");
LguiUtil_1 = require("../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
WorldMapSecondaryUi_1 = require("../../ViewComponent/WorldMapSecondaryUi");
WorldMapController_1 = require("../../WorldMapController");
SheriffPopupRightItem_1 = require("./SheriffPopupRightItem");
class SheriffQuestPanel extends WorldMapSecondaryUi_1.WorldMapSecondaryUi
{
    constructor()
    {
        super(...arguments);
        this.FRe = 0;
        this.bOe = void 0;
        this.PanelLock = void 0;
        this.PanelActivate = void 0;
        this.QWi = void 0;
        this.UiBgItem = void 0;
        this.g5m = () =>
        {
            if (this.QWi)
            {
                let e = this.iT0();
                e ? ControllerHolder_1.ControllerHolder.QuestNewController.RequestTrackQuest(this.FRe, !0, 2) : (void 0 !== (i = ModelManager_1.ModelManager.MapModel.GetMarkByQuestId(this.FRe))?.MarkId && MapController_1.MapController.RequestTrackMapMark(
                {
                    MarkType: 12,
                    MarkId: i.MarkId,
                    Track: !0
                }); e = this.QWi.WorldPosition);
                var i = e ? MarkUiUtils_1.MarkUiUtils.FindNearbyValidGotoMarkByPosition(this.Map, e) : void 0;
                void 0 !== i ? WorldMapController_1.WorldMapController.TryTeleport(i, () =>
                {
                    this.Close()
                }) : UiManager_1.UiManager.ResetToBattleView(e =>
                {
                    e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("FunctionMap_Content_12")
                })
            }
        };
        this.V1C = () =>
        {
            var e = ConfigManager_1.ConfigManager.SheriffConfig?.GetQuestConfigByQuestId(this.FRe);
            if (e)
            {
                var i = [];
                t = ConfigManager_1.ConfigManager.ConditionConfig?.GetGroupConditionIds(e.UnlockConditionGroupId);
                if (t)
                {
                    for (const a of t)
                    {
                        var r;
                        o = ConfigManager_1.ConfigManager.ConditionConfig?.GetConditionConfig(a);
                        if (o)
                        {
                            let e = -1;
                            if (!StringUtils_1.StringUtils.IsEmpty(o.Description))
                            {
                                o.AccessId && (r = ConfigManager_1.ConfigManager.GetWayConfig?.GetConfigById(o.AccessId); e = r?.SkipName ?? -1);
                                const n = {
                                    ConditionId: a,
                                    ConditionTextId: o.Description,
                                    IsFinished: !1,
                                    AccessId: o.AccessId,
                                    AccessType: e
                                };
                                i.push(n)
                            }
                        }
                    }
                    const n = new ConditionGroupData_1.ConditionGroupData(e.UnlockConditionGroupId, i);
                    UiManager_1.UiManager.OpenView("CommonConditionView", n)
                }
            }
        };
        this.rOe = () =>
        {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = () => ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(this.FRe), e
        }
    }
    GetResourceId()
    {
        return "UiItem_SkeEyeRecordPopup"
    }
    GetPopupRightItem()
    {
        return new SheriffPopupRightItem_1.SheriffPopupRightItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.g5m]]
    }
    iT0()
    {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.FRe);
        if (e && e.HasBehaviorTree() && !e.IsSuspend())
        {
            var i = e.GetCurrentActiveChildQuestNode();
            if (i) return e.GetNodeTrackPosition(i.NodeId)
        }
    }
    async OnBeforeStartAsync()
    {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.rOe);
        var e = [];
        this.PanelLock = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock;
        this.PanelLock.ButtonCallBack = this.V1C, e.push(this.PanelLock.CreateByActorAsync(this.GetItem(5).GetOwner()));
        this.PanelActivate = new ActivityFunctionalTypeA_1.FunctionalPanelConditionActivate, e.push(this.PanelActivate.CreateByActorAsync(this.GetItem(6).GetOwner())), e.push(this.UiBgItem?.CreateByResourceIdAsync("UiView_SkyEyeMapMain"; this.ParentUiItem; this.UsePool)), await Promise.all(e);
        this.PanelActivate?.SetTextByTextId("FunctionMap_Content_8");
        this.UiBgItem && (e = this.GetOriginalActor().GetComponentByClass(UE.UIItem.StaticClass()); this.UiBgItem.AttachItem(e; this.GetRootItem()); this.UiBgItem.SetPopupViewBase(); this.UiBgItem.OverrideBackBtnCallBack(this.Close); this.AddChild(this.UiBgItem))
    }
    OnShowWorldMapSecondaryUi(i)
    {
        AudioSystem_1.AudioSystem.PostEvent("play_ui_skyeye_pop_up_right");
        this.QWi = i;
        this.FRe = i.QuestId;
        var t = ConfigManager_1.ConfigManager.SheriffConfig.GetQuestConfigByQuestId(this.FRe);
        if (t)
        {
            var r = ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(this.FRe);
            o = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(this.FRe);
            n = 0 === o;
            i = (this.UiBgItem?.SetTitleIcon(i.IconPath); this.UiBgItem?.SetTitleText(i.GetTitleText()), StringUtils_1.StringUtils.IsEmpty(t.Picture) ? this.GetTexture(0).SetUIActive(!1) : (i = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("T_RecordPopupLock"); this.TrySetTextureByPath(n ? i : t.Picture; this.GetTexture(0))), ModelManager_1.ModelManager.QuestNewModel.GetDisplayRewardCommonInfo(this.FRe) ?? ModelManager_1.ModelManager.QuestNewModel.GetDisplayRewardCommonInfoFromQuestConfig(this.FRe));
            i && this.bOe?.RefreshByData(i);
            let e = void 0;
            e = r ? (i = ModelManager_1.ModelManager.WorldModel?.GetWorldState(t.GlobalVar) ?? 0, t.FinishedDescDic.get(i)) : t.UnFinishDesc, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), e), n ? (this.PanelLock?.SetUiActive(!0); this.PanelLock?.SetTextByTextId(LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t.UnlockConditionGroupId))) : this.PanelLock?.SetUiActive(!1);
            this.PanelActivate?.SetUiActive(r);
            this.GetButton(4).RootUIComp.SetUIActive(!r && !n);
            i = new LogReportDefine_1.SheriffQuestLogEvent;
            i.i_area_id = this.QWi.MarkConfig.EntityConfigId;
            i.i_quest_id = this.FRe;
            i.i_quest_status = o, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i)
        }
    }
}
exports.SheriffQuestPanel = SheriffQuestPanel;
//# sourceMappingURL=SheriffQuestPanel.js.map
