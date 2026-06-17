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
        this.Yre = t, this.Mhg = new Map, this.Ehg = new Set, this.Ihg = new Map, this.Thg = new Map, this.bhg =
            new Map, this.Xwg = new Map, this.Rhg = !1, this.Npp = !1, this.Vpp = !1, this.e8 = 0, this.Rqe =
            void 0, this.whg = 0, this.BindingMapTrackDataCache = new Map, this.Phg = t => {
                var e, t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(t);
                t?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Ehg.has(t.TreeConfigId) && (
                    this.Ehg.has(this.whg) || (this.whg = t.TreeConfigId), e = this.Xwg.get(t.TreeConfigId) ??
                    0, this.AddBindingExpression(e, t.TreeConfigId))
            }, this.Ahg = (t, e) => {
                var i, s, t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(t);
                t?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Ehg.has(t.TreeConfigId) && (
                    t?.GetBlackBoard()
                    ?.GetCurrentActiveChildQuestNode() || (i = this.Yre.ContainTag(16) || "Disabled" !==
                        ModelManager_1.ModelManager.AutoRunModel.GetAutoRunMode(), s = this.Ohg(), EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeUpdateShowTrackText, s, i)),
                    this.RemoveBindingExpression(t.TreeConfigId))
            }, this.PNg = t => {
                var e, t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1
                    .Aki.Protocol.hps.Proto_BtTypeLevelPlay, t);
                t?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Ehg.has(t.TreeConfigId) && (
                    this.Ehg.has(this.whg) || (this.whg = t.TreeConfigId), e = this.Xwg.get(t.TreeConfigId) ??
                    0, this.AddBindingExpression(e, t.TreeConfigId))
            }, this.ANg = t => {
                t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki
                    .Protocol.hps.Proto_BtTypeLevelPlay, t);
                t?.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.Ehg.has(t.TreeConfigId) &&
                    this.RemoveBindingExpression(t.TreeConfigId)
            }, this.J_ = t => {
                this.Uhg(t), this.Dhg(t)
            }
    }
    Init() {
        this.Ehg.clear(), this.Ore(), this.Rqe = TickSystem_1.TickSystem.Add(this.J_,
            "BindingExpressionComponentHolder")
    }
    Destroy() {
        this.Mhg?.clear(), this.Ehg.clear(), this.BindingMapTrackDataCache.clear(), this.Ihg.clear(), this.Thg
            .clear(), this.bhg.clear(), this.Xwg.clear(), this.kre(), this.Rqe && (TickSystem_1.TickSystem.Remove(
                this.Rqe.Id), this.Rqe = void 0), ModelManager_1.ModelManager.LevelPlayModel.EverBoundLevelPlayIds
            ?.get(this.Yre.TreeConfigId)
            ?.clear()
    }
    AddBindingExpression(t, e) {
        this.Xwg.set(e, t);
        var i, s = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki
            .Protocol.hps.Proto_BtTypeLevelPlay, e);
        !0 === s?.Expression?.IsValid && ((i = ModelManager_1.ModelManager.LevelPlayModel.EverBoundLevelPlayIds)
            ?.has(this.Yre.TreeConfigId) || i?.set(this.Yre.TreeConfigId, new Set), i?.get(this.Yre
                .TreeConfigId)
            ?.add(e), s.SetTrack(!1), s.Expression.BoundParentTreeId = this.Yre.TreeIncId, s.Expression
            .BoundParentNodeId = t, this.Mhg?.set(e, s.Expression), this.whg === e) && this.xhg()
    }
    RemoveBindingExpression(t) {
        var e = this.Mhg?.get(t);
        e && (e.BoundParentTreeId = void 0, e.BoundParentNodeId = void 0), this.Mhg?.delete(t), this
            .BindingMapTrackDataCache.delete(t), this.whg === t && this.xhg()
    }
    AddWatchingLevelPlay(t) {
        this.Ehg.add(t)
    }
    RemoveWatchingLevelPlay(t) {
        this.Ehg.delete(t)
    }
    EnableTrack(t, e = 0, i = 3) {
        var s = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.Yre.TreeIncId)
            ?.Expression;
        if (s && s.ForceSetAllMapMarksVisible(!this.IsValid()), this.IsBinding()) {
            for (var [r, h] of this.Mhg) h.EnableTrack(t && r === this.whg, e, !0);
            1 & i && this.khg(t, e), 2 & i && this.qhg(t, e)
        }
    }
    IsValid() {
        for (var [t] of this.Mhg ?? [])
            if (this.Bhg(t)) return !0;
        return !1
    }
    IsBinding() {
        for (var [, t] of this.Mhg ?? [])
            if (t?.IsValid) return !0;
        return !1
    }
    OnBindingNodeTextUpdate() {
        this.Npp = !0
    }
    OnBindingNodeTrackMarkUpdate() {
        this.Vpp = !0
    }
    GetShowData(t) {
        return this.Ohg()
    }
    GetNodeIdByLevelPlayConfigId(t) {
        return this.Xwg.get(t) ?? 0
    }
    GetCurFocusLevelPlayId() {
        return this.whg
    }
    Bhg(t) {
        var e;
        return !(!(this.Mhg?.get(t))
            ?.IsValid || (e = this.Xwg.get(t) ?? 0, e = this.Yre.GetNode(e)
                ?.TrackTarget?.TrackType, !(ModelManager_1.ModelManager.LevelPlayModel?.GetLevelPlayInfo(t))
                ?.IsInTrackRange() && "SwitchByLevelPlayTrack" === (e?.TrackSwitchRule ??
                    "SwitchByLevelPlayTrack")))
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCreateBehaviorTree, this.Phg), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnGeneralLogicTreeRemove, this.Ahg), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnEnterLevelPlayNotify, this.PNg), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnLeaveLevelPlayNotify, this.ANg)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCreateBehaviorTree, this.Phg), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnGeneralLogicTreeRemove, this.Ahg), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnEnterLevelPlayNotify, this.PNg), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnLeaveLevelPlayNotify, this.ANg)
    }
    khg(t, e) {
        let i = 0;
        1 === e && (i = 2);
        e = this.Yre.ContainTag(16) || "Disabled" !== ModelManager_1.ModelManager.AutoRunModel.GetAutoRunMode();
        t ? ((t = this.Ohg())
            .MainStepInfo || t.SubStepInfos && 0 !== t.SubStepInfos.length) && (this.Rhg ? (EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeUpdateShowTrackText, t, e), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("GeneralLogicTree", 74, "更新追踪文本显示", ["showData", t])) : (
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeStartShowTrackText, t,
                i, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GeneralLogicTree", 74, "开始追踪文本显示", [
                "showData", t
            ]), this.Rhg = !0)) : this.Rhg && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .GeneralLogicTreeEndShowTrackText, this.Yre.TreeIncId, i, e), this.Rhg = !1, Log_1.Log
            .CheckDebug()) && Log_1.Log.Debug("GeneralLogicTree", 74, "结束追踪文本显示")
    }
    qhg(t, e) {
        if (t)
            for (const i of this.Ghg()) ControllerHolder_1.ControllerHolder.TrackController.StartTrack(i)
    }
    Ohg(t = !0) {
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
        var l = this.Mhg.get(this.whg);
        return l && (((l = l.CreateShowData())
            .MainStepInfo || 0 < (l.SubStepInfos?.length ?? 0)) && (e = l.BtType, i = l.Id, s = l
            .TreeConfigId, o = l.IsInChallenge || o, a = Math.max(l.ShowPriority, a), _ = l.MainStepInfo,
            v = l.SubStepInfos ?? []), r = t.Id), MissionViewDefine_1.BehaviorTreeViewShowData.Create(e, i, s,
            o, h, a, n, _, v, r)
    }
    Ghg() {
        var t, e, i = QuestUtil_1.QuestUtil.GetQuestMarkIconPathByQuestId(this.Yre.TreeConfigId),
            s = [];
        for ([t] of this.Mhg)
            if (this.Bhg(t))
                if (t === this.whg)
                    for ([, e] of this.BindingMapTrackDataCache.get(t) ?? [])
                        for (const r of e) r.WeakTrack || (r.IconPath = i), s.push(r);
        return s
    }
    xhg() {
        var t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.Yre.TreeIncId);
        t && this.Yre.IsTracking && (t.SetTrack(!1), t.SetTrack(!0))
    }
    Dhg(t) {
        this.IsValid() && (this.e8 += t, this.e8 < TICK_INTERVAL || (t = this.e8 = 0, (t = (t |= this.Npp ? 1 : 0) |
            (this.Vpp ? 2 : 0)) && this.Yre.IsTracking && (this.Npp = !1, this.Vpp = !1, this
            .EnableTrack(!0, void 0, t))))
    }
    Uhg(t) {
        var e = this.whg,
            i = ModelManager_1.ModelManager.LevelPlayModel.GetTrackBoundLevelPlayId();
        e !== i && (this.whg = i, this.whg && e ? this.Bhg(i) && this.Yre.IsTracking && this.EnableTrack(!0) : this
            .xhg())
    }
    GetTrackDistance() {
        var t = this.DNg();
        return this.Mhg.get(this.whg)
            ?.GetTrackDistance(t?.NodeId ?? 0) ?? TrackDefine_1.INVALID_TRACKDISTANCE
    }
    GetDefaultMark() {
        var t = this.DNg();
        return this.Mhg.get(this.whg)
            ?.GetDefaultMark(t?.NodeId ?? 0) ?? 0
    }
    GetRangeMarkSize() {
        var t = this.DNg();
        return this.Mhg.get(this.whg)
            ?.GetRangeMarkSize(t?.NodeId ?? 0) ?? 0
    }
    GetRangeMarkShowDis() {
        var t = this.DNg();
        return this.Mhg.get(this.whg)
            ?.GetRangeMarkShowDis(t?.NodeId ?? 0) ?? 0
    }
    GetNodeTrackPosition() {
        var t = this.DNg();
        return this.Mhg.get(this.whg)
            ?.GetNodeTrackPosition(t?.NodeId ?? 0)
    }
    DNg() {
        var t = this.Ohg(),
            t = ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.GetTitleTrackNodeId(t.MainStepInfo
                ?.QuestScheduleType),
            e = this.Mhg.get(this.whg);
        return t ? e?.GetBlackBoard()
            .GetNode(t) : e?.GetBlackBoard()
            .GetCurrentActiveChildQuestNode()
    }
}
exports.BindingExpressionComponentHolder = BindingExpressionComponentHolder;
//# sourceMappingURL=BindingExpressionComponentHolder.js.map
