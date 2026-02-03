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
    constructor(t) {
        this.Yre = t, this.Shg = new Map, this.Mhg = new Set, this.Ehg = new Map, this.Ihg = new Map, this.Thg = new Map, this.jwg = new Map, this.bhg = !1, this.Rhg = !1, this.e8 = 0, this.Rqe = void 0, this.Lhg = 0, this.BindingMapTrackDataCache = new Map, this.whg = t => {
            var e, t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(t);
            t?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Mhg.has(t.TreeConfigId) && (this.Mhg.has(this.Lhg) || (this.Lhg = t.TreeConfigId), e = this.jwg.get(t.TreeConfigId) ?? 0, this.AddBindingExpression(e, t.TreeConfigId))
        }, this.Phg = (t, e) => {
            var i, s, t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(t);
            t?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Mhg.has(t.TreeConfigId) && (t?.GetBlackBoard()?.GetCurrentActiveChildQuestNode() || (i = this.Yre.ContainTag(16) || "Disabled" !== ModelManager_1.ModelManager.AutoRunModel.GetAutoRunMode(), s = this.qhg(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeUpdateShowTrackText, s, i)), this.RemoveBindingExpression(t.TreeConfigId))
        }, this.kFg = t => {
            var e, t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay, t);
            t?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Mhg.has(t.TreeConfigId) && (this.Mhg.has(this.Lhg) || (this.Lhg = t.TreeConfigId), e = this.jwg.get(t.TreeConfigId) ?? 0, this.AddBindingExpression(e, t.TreeConfigId))
        }, this.qFg = t => {
            t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay, t);
            t?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Mhg.has(t.TreeConfigId) && this.RemoveBindingExpression(t.TreeConfigId)
        }, this.J_ = t => {
            this.Dhg(t), this.Ahg(t)
        }
    }
    Init() {
        this.Mhg.clear(), this.Ore(), this.Rqe = TickSystem_1.TickSystem.Add(this.J_, "BindingExpressionComponentHolder")
    }
    Destroy() {
        this.Shg?.clear(), this.Mhg.clear(), this.BindingMapTrackDataCache.clear(), this.Ehg.clear(), this.Ihg.clear(), this.Thg.clear(), this.jwg.clear(), this.kre(), this.Rqe && (TickSystem_1.TickSystem.Remove(this.Rqe.Id), this.Rqe = void 0), ModelManager_1.ModelManager.LevelPlayModel.EverBoundLevelPlayIds?.get(this.Yre.TreeConfigId)?.clear()
    }
    AddBindingExpression(t, e) {
        this.jwg.set(e, t);
        var i, t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay, e);
        !0 === t?.Expression?.IsValid && ((i = ModelManager_1.ModelManager.LevelPlayModel.EverBoundLevelPlayIds)?.has(this.Yre.TreeConfigId) || i?.set(this.Yre.TreeConfigId, new Set), i?.get(this.Yre.TreeConfigId)?.add(e), t.SetTrack(!1), t.Expression.BoundParentTreeId = this.Yre.TreeIncId, this.Shg?.set(e, t.Expression), this.Lhg === e) && this.Uhg()
    }
    RemoveBindingExpression(t) {
        var e = this.Shg?.get(t);
        e && (e.BoundParentTreeId = void 0), this.Shg?.delete(t), this.BindingMapTrackDataCache.delete(t), this.Lhg === t && this.Uhg()
    }
    AddWatchingLevelPlay(t) {
        this.Mhg.add(t)
    }
    RemoveWatchingLevelPlay(t) {
        this.Mhg.delete(t)
    }
    EnableTrack(t, e = 0) {
        if (this.IsBinding()) {
            for (var [i, s] of this.Shg) s.EnableTrack(t && i === this.Lhg, e, !0);
            this.Bhg(t, e), this.khg(t, e);
            var r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.Yre.TreeIncId)?.Expression;
            r && r.ForceSetAllMapMarksVisible(!this.IsValid())
        }
    }
    IsValid() {
        for (var [t] of this.Shg ?? [])
            if (this.xhg(t)) return !0;
        return !1
    }
    IsBinding() {
        for (var [, t] of this.Shg ?? [])
            if (t?.IsValid) return !0;
        return !1
    }
    OnBindingNodeUpdate() {
        this.Rhg = !0
    }
    GetShowData(t) {
        return this.qhg()
    }
    GetNodeIdByLevelPlayConfigId(t) {
        return this.jwg.get(t) ?? 0
    }
    GetCurFocusLevelPlayId() {
        return this.Lhg
    }
    xhg(t) {
        var e;
        return !(!(this.Shg?.get(t))?.IsValid || (e = this.jwg.get(t) ?? 0, e = this.Yre.GetNode(e)?.TrackTarget?.TrackType, !(ModelManager_1.ModelManager.LevelPlayModel?.GetLevelPlayInfo(t))?.IsInTrackRange() && "SwitchByLevelPlayTrack" === e?.TrackSwitchRule))
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCreateBehaviorTree, this.whg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGeneralLogicTreeRemove, this.Phg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterLevelPlayNotify, this.kFg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveLevelPlayNotify, this.qFg)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCreateBehaviorTree, this.whg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGeneralLogicTreeRemove, this.Phg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterLevelPlayNotify, this.kFg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveLevelPlayNotify, this.qFg)
    }
    Bhg(t, e) {
        let i = 0;
        1 === e && (i = 2);
        e = this.Yre.ContainTag(16) || "Disabled" !== ModelManager_1.ModelManager.AutoRunModel.GetAutoRunMode();
        t ? ((t = this.qhg()).MainStepInfo || t.SubStepInfos && 0 !== t.SubStepInfos.length) && (this.bhg ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeUpdateShowTrackText, t, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GeneralLogicTree", 74, "更新追踪文本显示", ["showData", t])) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeStartShowTrackText, t, i, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GeneralLogicTree", 74, "开始追踪文本显示", ["showData", t]), this.bhg = !0)) : this.bhg && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeEndShowTrackText, this.Yre.TreeIncId, i, e), this.bhg = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("GeneralLogicTree", 74, "结束追踪文本显示")
    }
    khg(t, e) {
        if (t)
            for (const i of this.Ohg()) ControllerHolder_1.ControllerHolder.TrackController.StartTrack(i)
    }
    qhg(t = !0) {
        t = this.Yre.CreateOriginalShowData(t);
        let e = t.BtType,
            i = t.Id,
            s = t.TreeConfigId,
            r = 0n;
        var h = t.TrackIconConfigId,
            n = t.TitleTextKey;
        let o = t.IsInChallenge,
            a = t.ShowPriority,
            _ = t.MainStepInfo,
            v = [];
        var l = this.Shg.get(this.Lhg);
        return l && (((l = l.CreateShowData()).MainStepInfo || 0 < (l.SubStepInfos?.length ?? 0)) && (e = l.BtType, i = l.Id, s = l.TreeConfigId, o = l.IsInChallenge || o, a = Math.max(l.ShowPriority, a), _ = l.MainStepInfo, v = l.SubStepInfos ?? []), r = t.Id), MissionViewDefine_1.BehaviorTreeViewShowData.Create(e, i, s, o, h, a, n, _, v, r)
    }
    Ohg() {
        var t, e, i = QuestUtil_1.QuestUtil.GetQuestMarkIconPathByQuestId(this.Yre.TreeConfigId),
            s = [];
        for ([t] of this.Shg)
            if (this.xhg(t))
                if (t === this.Lhg)
                    for ([, e] of this.BindingMapTrackDataCache.get(t) ?? [])
                        for (const r of e) r.IconPath = i, s.push(r);
        return s
    }
    Uhg() {
        var t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.Yre.TreeIncId);
        t && this.Yre.IsTracking && (t.SetTrack(!1), t.SetTrack(!0))
    }
    Ahg(t) {
        this.IsValid() && (this.e8 += t, this.e8 < TICK_INTERVAL || (this.e8 = 0, this.Rhg && this.Yre.IsTracking && (this.Rhg = !1, this.EnableTrack(!0))))
    }
    Dhg(t) {
        var e = this.Lhg,
            i = ModelManager_1.ModelManager.LevelPlayModel.GetTrackBoundLevelPlayId();
        e !== i && (this.Lhg = i, this.Lhg && e ? this.xhg(i) && this.Yre.IsTracking && this.EnableTrack(!0) : this.Uhg())
    }
    GetTrackDistance() {
        var t = this.OFg();
        return this.Shg.get(this.Lhg)?.GetTrackDistance(t?.NodeId ?? 0) ?? TrackDefine_1.INVALID_TRACKDISTANCE
    }
    GetDefaultMark() {
        var t = this.OFg();
        return this.Shg.get(this.Lhg)?.GetDefaultMark(t?.NodeId ?? 0) ?? 0
    }
    GetRangeMarkSize() {
        var t = this.OFg();
        return this.Shg.get(this.Lhg)?.GetRangeMarkSize(t?.NodeId ?? 0) ?? 0
    }
    GetRangeMarkShowDis() {
        var t = this.OFg();
        return this.Shg.get(this.Lhg)?.GetRangeMarkShowDis(t?.NodeId ?? 0) ?? 0
    }
    GetNodeTrackPosition() {
        var t = this.OFg();
        return this.Shg.get(this.Lhg)?.GetNodeTrackPosition(t?.NodeId ?? 0)
    }
    OFg() {
        var t = this.qhg(),
            t = ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.GetTitleTrackNodeId(t.MainStepInfo?.QuestScheduleType),
            e = this.Shg.get(this.Lhg);
        return t ? e?.GetBlackBoard().GetNode(t) : e?.GetBlackBoard().GetCurrentActiveChildQuestNode()
    }
}
exports.BindingExpressionComponentHolder = BindingExpressionComponentHolder;
//# sourceMappingURL=BindingExpressionComponentHolder.js.map