"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestPanel = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
GeneralLogicTreeController_1 = require("../../../GeneralLogicTree/GeneralLogicTreeController");
MapController_1 = require("../../../Map/Controller/MapController");
QuestController_1 = require("../../../QuestNew/Controller/QuestController");
FastReturnUtil_1 = require("../../../QuestNew/FastReturnUtil");
RewardItemBar_1 = require("../RewardItemBar");
TipsListView_1 = require("../TipsListView");
WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA");
WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
QUEST_CONDIGION_KEY = "questCondition";
class QuestPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA
{
    constructor()
    {
        super(...arguments);
        this.sOe = void 0;
        this.Wno = void 0;
        this.Fno = !1;
        this.FRe = 0;
        this.Z2o = 0;
        this.u2o = void 0;
        this.eFo = void 0;
        this.tFo = void 0;
        this.OnTrackBtnClick = () =>
        {
            this.CheckAndShowCrossMapTips(this.u2o);
            var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(this.u2o?.InstanceDungeonId ?? 0);
            if (0 !== this.Z2o)
            {
                let e = this.FRe;
                t = t?.RelatedQuestId ?? 0;
                0 !== t && (e = t), QuestController_1.QuestNewController.RequestTrackQuest(e, !this.Fno, 1, 0, () =>
                {
                    this.Zno();
                    this.Close()
                })
            }
            else MapController_1.MapController.RequestTrackMapMark(
            {
                MarkType: 12,
                MarkId: this.u2o.MarkId,
                Track: !this.Fno
            });
            this.Fno = !this.Fno;
            this.Close()
        }
    }
    GetResourceId()
    {
        return "UiView_Task_Prefab"
    }
    async OnBeforeStartAsync()
    {
        this.eFo = new RewardItemBar_1.RewardItemBar;
        this.eFo.SkipDestroyActor = !0, await Promise.all([super.OnBeforeStartAsync();
this.eFo.CreateThenShowByActorAsync(this.GetItem(8).GetOwner(), !0)])
    }
    OnStart()
    {
        this.Wno = [];
        this.sOe = [];
        this.tFo = new TipsListView_1.TipsListView;
        this.tFo.Initialize(this.GetVerticalLayout(5)), super.OnStart()
    }
    OnBeforeDestroy()
    {
        for (const e of this.sOe) this.AddChild(e);
        this.sOe.length = 0;
        this.eFo.Destroy();
        this.tFo.Clear(), super.OnBeforeDestroy()
    }
    SetupWorldMapSecondaryUiLayout()
    {
        super.SetupWorldMapSecondaryUiLayout();
        this.GetItem(2).SetUIActive(!1);
        this.GetItem(14).SetUIActive(!1)
    }
    OnShowWorldMapSecondaryUi(e)
    {
        var t = e.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest || e.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall;
        t = (this.FRe = t ? e.TreeConfigId : 0; this.Z2o = e.NodeId; this.u2o = e; this.LayoutContext.MarkItem = e; this.iFo(); this.Zno(), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateIcon(this.LayoutContext); this.UpdateRightDownIconActive(); this.UpdateQuickGoto());
        this.LayoutContext?.SetConfirmBtnActive(!t)
    }
    OnCloseWorldMapSecondaryUi()
    {
        this.tFo?.Clear()
    }
    GetGuideFocusUiItem()
    {
        var e = this.GetButton(29)?.GetRootComponent();
        if (void 0 !== e) return e
    }
    iFo()
    {
        var e = ModelManager_1.ModelManager.QuestNewModel;
        t = e.GetQuest(this.FRe);
        i = e.GetQuestName(this.FRe);
        r = this.u2o?.InstanceDungeonId ?? 0;
        r = (ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(r))?.RelatedQuestId ?? 0;
        r = r ? e.GetQuestConfig(r) : void 0;
        t && i ? (this.GetText(1).SetText(i); this.GetText(4).SetText(e.GetQuestDetails(this.FRe))) : r ? (this.GetText(1).ShowTextNew(r.TidName); this.GetText(4).ShowTextNew(r.TidDesc)) : (this.GetText(1).SetText(e.GetQuestNameFromConfig(this.FRe)); this.GetText(4).SetText(e.GetQuestDetailsFromConfig(this.FRe)));
        0 === this.Z2o ? this.eFo.SetUiActive(!1) : (this.eFo.SetUiActive(!0); this.oFo(this.FRe; this.Z2o); this.rso())
    }
    oFo(e, t)
    {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        e && (e = GeneralLogicTreeController_1.GeneralLogicTreeController.GetNodeTrackText(e.TreeId, t), (t = this.tFo.AddItemByKey(QUEST_CONDIGION_KEY)).SetHelpButtonVisible(!1); t.SetLeftText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("TowerProcess") ?? ""); t.SetRightText(e))
    }
    u5y()
    {
        return void 0 === this.u2o || this.u2o.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall
    }
    rso()
    {
        this.Wno.length = 0;
        var e = ModelManager_1.ModelManager.QuestNewModel;
        e = e.GetDisplayRewardCommonInfo(this.FRe) ?? e.GetDisplayRewardCommonInfoFromQuestConfig(this.FRe);
        e && this.u5y() ? (this.Wno = e; this.GetVerticalLayout(7).RootUIComp.SetUIActive(!0); this.eFo.RebuildRewardsByData(this.Wno)) : this.GetVerticalLayout(7).RootUIComp.SetUIActive(!1)
    }
    Zno()
    {
        0 !== this.Z2o ? (e = (ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(this.u2o?.InstanceDungeonId ?? 0))?.RelatedQuestId ?? 0; this.Fno = 0 !== e ? ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(e) : ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(this.FRe)) : (e = this.u2o.MarkId; t = ModelManager_1.ModelManager.MapModel.GetCurTrackMark(); this.Fno = !!t && t.MarkId === e);
        var e;
        t = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById(this.Fno ? "InstanceDungeonEntranceCancelTrack" : "InstanceDungeonEntranceTrack");
        this.LayoutContext?.SetConfirmBtnText(t);
        this.TrackBtn.SetLocalText(this.Fno ? "InstanceDungeonEntranceCancelTrack" : "InstanceDungeonEntranceTrack")
    }
    OnRefreshPanel()
    {
        this.Zno()
    }
    HandleQuickGoto()
    {
        if (0 !== this.FRe)
        {
            var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.FRe)?.Tree;
            t = FastReturnUtil_1.FastReturnUtil.Resolve(e);
            if (e && t) return void FastReturnUtil_1.FastReturnUtil.Trigger(e, t, !0)
        }
        super.HandleQuickGoto()
    }
    IsFastReturnAvailable()
    {
        var e;
        return 0 !== this.FRe && (e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.FRe)?.Tree, void 0 !== FastReturnUtil_1.FastReturnUtil.Resolve(e))
    }
}
exports.QuestPanel = QuestPanel;
//# sourceMappingURL=QuestPanel.js.map
