"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BindingExpressionComponentHolder = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TickSystem_1 = require("../../../../../Core/Tick/TickSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MissionViewDefine_1 = require("../../../BattleUi/Views/MissionView/MissionViewDefine"),
    QuestUtil_1 = require("../../../QuestNew/QuestUtil"),
    TrackDefine_1 = require("../../../Track/TrackDefine"),
    TICK_INTERVAL = 100;
class BindingExpressionComponentHolder {
    constructor(e) {
        this.Yre = e, this.Mhg = new Map, this.Ehg = new Set, this.Ihg = new Map, this.Thg = new Map, this.bhg = new Map, this.Xwg = new Map, this.Rhg = !1, this.Lhg = !1, this.e8 = 0, this.Rqe = void 0, this.whg = 0, this.BindingMapTrackDataCache = new Map, this.Phg = e => {
            var t, e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(e);
            e?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Ehg.has(e.TreeConfigId) && (this.Ehg.has(this.whg) || (this.whg = e.TreeConfigId), t = this.Xwg.get(e.TreeConfigId) ?? 0, this.AddBindingExpression(t, e.TreeConfigId))
        }, this.Ahg = (e, t) => {
            var i, s, e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(e);
            e?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Ehg.has(e.TreeConfigId) && (e?.GetBlackBoard()?.GetCurrentActiveChildQuestNode() || (i = this.Yre.ContainTag(16) || "Disabled" !== ModelManager_1.ModelManager.AutoRunModel.GetAutoRunMode(), s = this.Ohg(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeUpdateShowTrackText, s, i)), this.RemoveBindingExpression(e.TreeConfigId))
        }, this.fNg = e => {
            var t, e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay, e);
            e?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Ehg.has(e.TreeConfigId) && (this.Ehg.has(this.whg) || (this.whg = e.TreeConfigId), t = this.Xwg.get(e.TreeConfigId) ?? 0, this.AddBindingExpression(t, e.TreeConfigId))
        }, this.gNg = e => {
            e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay, e);
            e?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Ehg.has(e.TreeConfigId) && this.RemoveBindingExpression(e.TreeConfigId)
        }, this.J_ = e => {
            this.Uhg(e), this.Dhg(e)
        }
    }
    Init() {
        this.Ehg.clear(), this.Ore(), this.Rqe = TickSystem_1.TickSystem.Add(this.J_, "BindingExpressionComponentHolder")
    }
    Destroy() {
        this.Mhg?.clear(), this.Ehg.clear(), this.BindingMapTrackDataCache.clear(), this.Ihg.clear(), this.Thg.clear(), this.bhg.clear(), this.Xwg.clear(), this.kre(), this.Rqe && (TickSystem_1.TickSystem.Remove(this.Rqe.Id), this.Rqe = void 0), ModelManager_1.ModelManager.LevelPlayModel.EverBoundLevelPlayIds?.get(this.Yre.TreeConfigId)?.clear()
    }
    AddBindingExpression(e, t) {
        this.Xwg.set(t, e);
        var i, s = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay, t);
        !0 === s?.Expression?.IsValid && ((i = ModelManager_1.ModelManager.LevelPlayModel.EverBoundLevelPlayIds)?.has(this.Yre.TreeConfigId) || i?.set(this.Yre.TreeConfigId, new Set), i?.get(this.Yre.TreeConfigId)?.add(t), s.SetTrack(!1), s.Expression.BoundParentTreeId = this.Yre.TreeIncId, s.Expression.BoundParentNodeId = e, this.Mhg?.set(t, s.Expression), this.whg === t) && this.xhg()
    }
    RemoveBindingExpression(e) {
        var t = this.Mhg?.get(e);
        t && (t.BoundParentTreeId = void 0, t.BoundParentNodeId = void 0), this.Mhg?.delete(e), this.BindingMapTrackDataCache.delete(e), this.whg === e && this.xhg()
    }
    AddWatchingLevelPlay(e) {
        this.Ehg.add(e)
    }
    RemoveWatchingLevelPlay(e) {
        this.Ehg.delete(e)
    }
    EnableTrack(e, t = 0) {
        var i = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.Yre.TreeIncId)?.Expression;
        if (i && i.ForceSetAllMapMarksVisible(!this.IsValid()), this.IsBinding()) {
            for (var [s, r] of this.Mhg) r.EnableTrack(e && s === this.whg, t, !0);
            this.khg(e, t), this.qhg(e, t)
        }
    }
    IsValid() {
        for (var [e] of this.Mhg ?? [])
            if (this.Bhg(e)) return !0;
        return !1
    }
    IsBinding() {
        for (var [, e] of this.Mhg ?? [])
            if (e?.IsValid) return !0;
        return !1
    }
    OnBindingNodeUpdate() {
        this.Lhg = !0
    }
    GetShowData(e) {
        return this.Ohg()
    }
    GetNodeIdByLevelPlayConfigId(e) {
        return this.Xwg.get(e) ?? 0
    }
    GetCurFocusLevelPlayId() {
        return this.whg
    }
    Bhg(e) {
        var t;
        return !(!(this.Mhg?.get(e))?.IsValid || (t = this.Xwg.get(e) ?? 0, t = this.Yre.GetNode(t)?.TrackTarget?.TrackType, !(ModelManager_1.ModelManager.LevelPlayModel?.GetLevelPlayInfo(e))?.IsInTrackRange() && "SwitchByLevelPlayRange" === (t?.TrackSwitchRule ?? "SwitchByLevelPlayRange")))
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCreateBehaviorTree, this.Phg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGeneralLogicTreeRemove, this.Ahg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterLevelPlayNotify, this.fNg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveLevelPlayNotify, this.gNg)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCreateBehaviorTree, this.Phg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGeneralLogicTreeRemove, this.Ahg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterLevelPlayNotify, this.fNg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveLevelPlayNotify, this.gNg)
    }
    khg(e, t) {
        let i = 0;
        1 === t && (i = 2);
        t = this.Yre.ContainTag(16) || "Disabled" !== ModelManager_1.ModelManager.AutoRunModel.GetAutoRunMode();
        e ? ((e = this.Ohg()).MainStepInfo || e.SubStepInfos && 0 !== e.SubStepInfos.length) && (this.Rhg ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeUpdateShowTrackText, e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GeneralLogicTree", 74, "更新追踪文本显示", ["showData", e])) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeStartShowTrackText, e, i, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GeneralLogicTree", 74, "开始追踪文本显示", ["showData", e]), this.Rhg = !0)) : this.Rhg && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeEndShowTrackText, this.Yre.TreeIncId, i, t), this.Rhg = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("GeneralLogicTree", 74, "结束追踪文本显示")
    }
    qhg(e, t) {
        if (e)
            for (const i of this.Ghg()) ControllerHolder_1.ControllerHolder.TrackController.StartTrack(i)
    }
    Ohg(e = !0) {
        e = this.Yre.CreateOriginalShowData(e);
        let t = e.BtType,
            i = e.Id,
            s = e.TreeConfigId,
            r = 0n;
        var h = e.TrackIconConfigId,
            n = e.TitleTextKey;
        let o = e.IsInChallenge,
            a = e.ShowPriority,
            _ = e.MainStepInfo,
            v = [];
        var l = this.Mhg.get(this.whg);
        return l && (((l = l.CreateShowData()).MainStepInfo || 0 < (l.SubStepInfos?.length ?? 0)) && (t = l.BtType, i = l.Id, s = l.TreeConfigId, o = l.IsInChallenge || o, a = Math.max(l.ShowPriority, a), _ = l.MainStepInfo, v = l.SubStepInfos ?? []), r = e.Id), MissionViewDefine_1.BehaviorTreeViewShowData.Create(t, i, s, o, h, a, n, _, v, r)
    }
    Ghg() {
        var e, t, i = QuestUtil_1.QuestUtil.GetQuestMarkIconPathByQuestId(this.Yre.TreeConfigId),
            s = [];
        for ([e] of this.Mhg)
            if (this.Bhg(e))
                if (e === this.whg)
                    for ([, t] of this.BindingMapTrackDataCache.get(e) ?? [])
                        for (const r of t) r.IconPath = i, s.push(r);
        return s
    }
    xhg() {
        var e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.Yre.TreeIncId);
        e && this.Yre.IsTracking && (e.SetTrack(!1), e.SetTrack(!0))
    }
    Dhg(e) {
        this.IsValid() && (this.e8 += e, this.e8 < TICK_INTERVAL || (this.e8 = 0, this.Lhg && this.Yre.IsTracking && (this.Lhg = !1, this.EnableTrack(!0))))
    }
    Uhg(e) {
        var t = this.whg,
            i = ModelManager_1.ModelManager.LevelPlayModel.GetTrackBoundLevelPlayId();
        t !== i && (this.whg = i, this.whg && t ? this.Bhg(i) && this.Yre.IsTracking && this.EnableTrack(!0) : this.xhg())
    }
    GetTrackDistance() {
        var e = this.CNg();
        return this.Mhg.get(this.whg)?.GetTrackDistance(e?.NodeId ?? 0) ?? TrackDefine_1.INVALID_TRACKDISTANCE
    }
    GetDefaultMark() {
        var e = this.CNg();
        return this.Mhg.get(this.whg)?.GetDefaultMark(e?.NodeId ?? 0) ?? 0
    }
    GetRangeMarkSize() {
        var e = this.CNg();
        return this.Mhg.get(this.whg)?.GetRangeMarkSize(e?.NodeId ?? 0) ?? 0
    }
    GetRangeMarkShowDis() {
        var e = this.CNg();
        return this.Mhg.get(this.whg)?.GetRangeMarkShowDis(e?.NodeId ?? 0) ?? 0
    }
    GetNodeTrackPosition() {
        var e = this.CNg();
        return this.Mhg.get(this.whg)?.GetNodeTrackPosition(e?.NodeId ?? 0)
    }
    CNg() {
        var e = this.Ohg(),
            e = ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.GetTitleTrackNodeId(e.MainStepInfo?.QuestScheduleType),
            t = this.Mhg.get(this.whg);
        return e ? t?.GetBlackBoard().GetNode(e) : t?.GetBlackBoard().GetCurrentActiveChildQuestNode()
    }
}
exports.BindingExpressionComponentHolder = BindingExpressionComponentHolder;
//# sourceMappingURL=BindingExpressionComponentHolder.js.map