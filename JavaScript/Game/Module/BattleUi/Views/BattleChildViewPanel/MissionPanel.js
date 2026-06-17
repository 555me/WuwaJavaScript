"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MissionPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    DangoAbyssBattlePanel_1 = require("../../../Dango/DangoAbyss/View/DangoAbyssBattlePanel"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    BattleQuestUpdateTipsView_1 = require("../MissionView/BattleQuestUpdateTipsView"),
    MissionViewItem_1 = require("../MissionView/MissionViewItem"),
    PendingProcessController_1 = require("../MissionView/PendingProcessController"),
    QuestUpdateTipsController_1 = require("../MissionView/QuestUpdateTipsController"),
    BattleChildViewPanel_1 = require("./BattleChildViewPanel");
class MissionPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
        constructor() {
            super(...arguments), this.Cvg = !0, this.ILr = new Map, this.LU_ = new Map, this.wfm = new Map, this
                .PFc = void 0, this.wU_ = () => !this.GetActive(), this.RU_ = async e => {
                    var i = e.ShowData,
                        t = e.Reason,
                        s = ModelManager_1.ModelManager.BattleUiModel.CheckMissionViewItem(i, t);
                    if (void 0 !== s) switch (s) {
                        case 0:
                            if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance())
                        break;
                            return this.LU_.get(s)
                                .StartShow(e.ProcessId, i, e.IsSkipAnim);
                        case 1:
                        case 2:
                            return this.Lfm(s, e.ProcessId, i, e.IsSkipAnim)
                    }
                    return !0
                }, this.AU_ = async e => {
                    for (var [, i] of this.LU_)
                        if (i.ShowDataId === e.ShowData.Id || i.ShowDataId === e.ShowData.ParentId &&
                            void 0 !== e.ShowData.ParentId || i.ShowData?.ParentId === e.ShowData
                            .ParentId && void 0 !== e.ShowData.ParentId) return i.OnLogicTreeUpdateShow(e
                            .ProcessId, e.ShowData, e.IsSkipAnim);
                    return this.aet(e.ShowData), !0
                }, this.PU_ = async e => {
                    var i = this.LU_.get(0),
                        t = e.Id;
                    return t === i.ShowDataId || t === i.ShowData?.ParentId ? i.EndShow(e.ProcessId, e
                        .IsSkipAnim, e.Reason) : !await this.Pfm(1, e) || this.Pfm(2, e)
                }, this.xU_ = async e => this.UU_(1)
                    .ShowQuestUpdateTipsHandle(e), this.$fc = async e => {
                        return await this.LU_.get(e.ViewId)
                            .ChildStepConditionIndexChange(e.StepId, e.CurConditionTextIndex), !0
                    }, this.DU_ = () => {
                        for (var [, e] of this.LU_)
                            if (ModelManager_1.ModelManager.BattleUiModel.IsShowingMissionViewItems
                                ?.get(e.ViewType) && e.CheckVisible()) return !1;
                        return !0
                    }, this.BU_ = () => {
                        var e = this.UU_(0)
                            .GetCurrentProcess();
                        e ? 3 !== e.ProcessType ? Log_1.Log.CheckError() && Log_1.Log.Error("Quest",
                                18, "MissionPanel:任务更新提示结束动画开始时当前正在处理的操作类型异常", ["processType", e
                                    .ProcessType
                                ]) : this.aet(e.Info.MissionViewShowData) : Log_1.Log
                        .CheckError() && Log_1.Log.Error("Quest", 18,
                                "MissionPanel:任务更新提示结束动画开始时找不到当前正在处理的操作")
                    }, this.lpm = () => {
                        this.sY_()
                    }, this.FWe = () => {
                        ModelManager_1.ModelManager.BattleUiModel.CheckAndUpdateRule()
                    }
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIItem],
                [2, UE.UIItem],
                [3, UE.UIItem]
            ]
        }
        async InitializeAsync() {
            await this.kU_(), await Promise.all([this.xFc()]), await this.Afm(), this.Cvg && this.sY_(), this
                .RootItem.SetAnchorOffsetX(0), this.GetItem(1)
                ?.SetUIActive(!1), this.GetItem(2)
                .SetUIActive(!0)
        }
        async Afm() {
            var e = this.GetItem(0),
                i = LguiUtil_1.LguiUtil.CopyItem(e, e.GetParentAsUIItem()),
                t = LguiUtil_1.LguiUtil.CopyItem(i, i.GetParentAsUIItem()),
                e = await this.NewDynamicChildViewAsync(e.GetOwner(), MissionViewItem_1.MissionViewItem, 0),
                e = (await e.HideAsync(), this.LU_.set(0, e), await this.NewDynamicChildViewAsync(i.GetOwner(),
                    MissionViewItem_1.MissionViewItem, 1)),
                i = (await e.HideAsync(), this.LU_.set(1, e), await this.NewDynamicChildViewAsync(t.GetOwner(),
                    MissionViewItem_1.MissionViewItem, 2));
            await i.HideAsync(), this.LU_.set(2, i)
        }
        sY_() {
            var e = ModelManager_1.ModelManager.BattleUiModel.GetAllMissionViewData(),
                i = this.UU_(0);
            if (e)
                for (var [, t] of e)
                    if (t) switch (t.DataSource) {
                        case 0:
                            i.BehaviorTreeStartShow(t, 0, !0);
                            break;
                        case 1:
                            i.FishingEntrustStartShow(t, 0)
                    }
        }
        SetRestoreWhenInit(e) {
            this.Cvg = e
        }
        async kU_() {
            var e = new PendingProcessController_1.PendingProcessController(this.wU_, this.RU_, this.PU_, this.AU_,
                    this.xU_, this.$fc),
                e = (this.ILr.set(0, e), this.GetItem(1)),
                i = this.GetItem(2),
                e = await this.NewDynamicChildViewAsync(e.GetOwner(), BattleQuestUpdateTipsView_1
                    .BattleQuestUpdateTipsView),
                e = new QuestUpdateTipsController_1.QuestUpdateTipsController(new LevelSequencePlayer_1
                    .LevelSequencePlayer(this.RootItem), e, this.DU_, i);
            this.ILr.set(1, e)
        }
        UU_(e) {
            return this.ILr.get(e)
        }
        Reset() {
            this.wfm.clear();
            for (var [, e] of this.LU_) e.Destroy();
            this.LU_.clear();
            for (var [, i] of this.ILr) i.OnDestroy();
            super.Reset()
        }
        OnShowBattleChildViewPanel() {
            for (var [, e] of this.LU_) e.OnPanelShow();
            this.UU_(1)
                .OnPanelShow()
        }
        OnHideBattleChildViewPanel() {
            for (var [, e] of this.LU_) e.OnPanelHide();
            this.UU_(1)
                .OnPanelHide()
        }
        AddEvents() {
            for (var [, e] of this.ILr) e.AddEvents();
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.QuestUpdateTipsEndSequenceStart, this.BU_),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MissionTrackRuleChange, this.lpm),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)
        }
        RemoveEvents() {
            for (var [, e] of this.ILr) e.RemoveEvents();
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.QuestUpdateTipsEndSequenceStart, this.BU_),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MissionTrackRuleChange, this.lpm),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)
        }
        OnTickBattleChildViewPanel(e) {
            ModelManager_1.ModelManager.GameModeModel.WorldDoneAndLoadingClosed && (MissionPanel.vJe.Start(), this
                .UU_(0)
                .ProcessCacheList(), this.XOn(e), MissionPanel.vJe.Stop())
        }
        XOn(e) {
            if (this.LU_) {
                var i, t = this.UU_(0)
                    .GetCurrentProcess();
                for ([, i] of this.LU_) i.OnRefresh(e, t?.ProcessId ?? 0)
            }
        }
        async Pfm(e, i) {
            var t, s, n = this.Dfm(e, i.Id);
            return n < 0 || !(t = this.LU_.get(e)) || !(s = this.wfm.get(e)) || (s.splice(n, 1), await t.EndShow(i
                .ProcessId, i.IsSkipAnim), 0 === s.length) || this.Ufm(e, i.ProcessId, i.IsSkipAnim)
        }
        aet(e) {
            for (var [i, t] of this.wfm) {
                i = this.Dfm(i, e.Id);
                1 <= i && (t[i] = e)
            }
        }
        Dfm(e, i) {
            e = this.wfm.get(e);
            return e ? e.findIndex(e => e.Id === i) : -1
        }
        async Lfm(e, i, t, s) {
            let n = this.wfm.get(e);
            n || (n = [], this.wfm.set(e, n));
            var r = this.Dfm(e, t.Id);
            if (0 <= r) {
                if (n[r] = t, this.LU_.get(1)
                    .ShowDataId !== t.Id) return !0
            } else n.push(t);
            return this.Ufm(e, i, s)
        }
        async Ufm(e, i, t) {
            var s = this.LU_.get(e);
            if (!s) return !0;
            e = this.wfm.get(e);
            if (!e) return !0;
            ModelManager_1.ModelManager.BattleUiModel.SortMissionViewItem(e);
            e = e[e.length - 1];
            return s.StartShow(i, e, t)
        }
        async xFc() {
            var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
            33 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)
                ?.InstSubType && (e = this.GetItem(3), this.PFc = await this.NewDynamicChildViewByResourceId(e,
                        "UiItem_AnniversaryCelebrationMission", DangoAbyssBattlePanel_1.DangoAbyssBattlePanel), this
                    .PFc.SetVisible(0, !0))
        }
        OnCheckBattleChildViewPanelShowCondition() {
            return ModelManager_1.ModelManager.BattleUiModel.IsMissionPanelVisible
        }
        GetGuideUiItemAndUiItemForShowEx(e) {
            if (0 !== e.length) return this.PFc?.GetGuideUiItemAndUiItemForShowEx(e)
        }
    }(exports.MissionPanel = MissionPanel)
    .vJe = Stats_1.Stat.Create("[BattleView]MissionPanelTick");
//# sourceMappingURL=MissionPanel.js.map
