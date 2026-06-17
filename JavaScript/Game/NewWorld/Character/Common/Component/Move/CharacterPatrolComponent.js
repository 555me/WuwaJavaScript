"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s) {
    var o, r = arguments.length,
        h = r < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, i, e, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(o = t[n]) && (h = (r < 3 ? o(h) : 3 < r ? o(i, e, h) : o(i, e)) ||
            h);
    return 3 < r && h && Object.defineProperty(i, e, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterPatrolComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    GameSplineComponent_1 = require("../../../../../LevelGamePlay/Common/GameSplineComponent"),
    BehaviorTreeDefines_1 = require("../../../../../LevelGamePlay/LevelAi/BehaviorTree/BehaviorTreeDefines"),
    LevelGeneralContextDefine_1 = require("../../../../../LevelGamePlay/LevelGeneralContextDefine"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    NpcTimetableController_1 = require("../../../Npc/Controller/NpcTimetableController"),
    CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes");
class PatrolRecord {
    constructor(t) {
        this.IsActive = !1, this.PatrolState = 0, this.LastPointIndex = -1, this.OnArrivePointHandle = void 0, this
            .OnTriggerActionsHandle = void 0, this.OnPatrolEndHandle = void 0, this.OnResetLocationCallback =
            void 0, this.OnArrivePointHandle = t.OnArrivePointHandle, this.OnTriggerActionsHandle = t
            .OnTriggerActionsHandle, this.OnPatrolEndHandle = t.OnPatrolEndHandle, this.OnResetLocationCallback = t
            .OnResetLocationCallback
    }
}
class SplineInfo {
    constructor() {
        this.SplineId = 0, this.SplineComp = void 0, this.VirtualSplinePoints = void 0, this.SegmentsMoveConfig =
            void 0, this.IsLoop = !1, this.IsCircle = !1
    }
}
let CharacterPatrolComponent = class CharacterPatrolComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.MoveComp = void 0, this.CreatureData = void 0, this
            .RecordList = void 0, this.SplineInfoList = void 0, this.CurrentPatrol = void 0, this
            .CurrentSplineInfo = void 0, this.PauseKeyMap = new Map, this.ExternalData = void 0, this
            .CacheVector = void 0, this.CacheVector2 = void 0, this.DebugMode = !1, this
            .OnSegmentPatrolFinished = t => {
                switch (t) {
                    case 2:
                        this.OnPatrolFinished(2);
                        break;
                    case 1:
                        var i = this.GetPointActions(this.CurrentPatrol.LastPointIndex);
                        i && i.length ? this.OnTriggerSplineActions(i) : (i = this.GetNextPointMoveConfig()) ? (
                                i.StartIndex = 0, i.NavigateToStartPos = !1, this.MoveComp.MoveAlongPath(i,
                                    "CharacterPatrolComponent.OnSegmentPatrolFinished")) : this
                            .OnPatrolFinished(1)
                }
            }, this.OnPatrolFinished = t => {
                var i = this.CurrentPatrol.OnPatrolEndHandle;
                this.StopPatrol(this.CurrentSplineInfo.SplineId), i?.(t)
            }, this.OnTriggerSplineActions = t => {
                var i = this.CurrentSplineInfo.SplineId,
                    e = this.GetRawIndexInSpline(this.CurrentPatrol.LastPointIndex),
                    s = this.CurrentPatrol.OnTriggerActionsHandle;
                switch (this.CurrentPatrol.PatrolState = 2, this.CurrentSplineInfo.SplineComp.Option.Type) {
                    case IComponent_1.ESplineType.LevelAI:
                        s?.(t);
                        break;
                    case IComponent_1.ESplineType.Patrol:
                        this.PausePatrol(i, "ExecuteSplineAction"), s?.(t), this.SplineActionRunner(i, e, t)
                }
            }, this.pKl = !1
    }
    OnStart() {
        return this.CreatureData = this.Entity.GetComponent(0), this.ActorComp = this.Entity.GetComponent(1),
            this.MoveComp = this.Entity.GetComponent(50), this.RecordList = new Map, this.SplineInfoList =
            new Map, this.CacheVector = Vector_1.Vector.Create(), this.CacheVector2 = Vector_1.Vector.Create(),
            !0
    }
    OnActivate() {}
    OnEnd() {
        return this.CurrentPatrol && this.CurrentSplineInfo && this.StopPatrol(this.CurrentSplineInfo.SplineId,
            !0), !0
    }
    OnClear() {
        return !0
    }
    StartPatrol(t, i) {
        var e;
        this.CurrentPatrol?.IsActive || (this.SplineInfoList ? (e = this.SplineInfoList.get(t) ?? this
                .InitSplineInfo(t, i)) && this.PartitionSplineAndCreateMoveConfig(e, i) ? this.Pih(e, i) :
            Log_1.Log.CheckError() && Log_1.Log.Error("AI", 50, "初始化样条失败，无法开始巡逻", ["PbDataId", this
                .ActorComp?.CreatureData.GetPbDataId()
            ], ["SplineId", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("AI", 50,
                "[CharPatrolComp] SplineInfoList未初始化，组件OnStart可能尚未执行", ["PbDataId", this.ActorComp
                    ?.CreatureData.GetPbDataId()
                ], ["SplineId", t]))
    }
    StartSplineCurvePatrol(t, i, e, s) {
        if (this.CurrentPatrol?.IsActive) {
            if (t === this.CurrentSplineInfo.SplineId) return;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 50, "[CharPatrolComp] 开启新巡逻时存在未完成的巡逻，停止未完成巡逻", [
                "PbDataId", this.ActorComp?.CreatureData.GetPbDataId()
            ], ["NewSplineId", t], ["OldSplineId", this.CurrentSplineInfo.SplineId]), this.OnPatrolFinished(
                2)
        }
        this.SplineInfoList ? (i = this.SplineInfoList.get(t) ?? this.InitSplineInfoWithCurve(t, i, e, s, !
            0)) && this.PartitionSplineAndCreateMoveConfig(i, s) ? this.Pih(i, s) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("AI", 50, "初始化样条失败，无法开始巡逻", ["PbDataId", this.ActorComp?.CreatureData
            .GetPbDataId()], ["SplineId", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("AI", 50,
                "[CharPatrolComp] SplineInfoList未初始化，组件OnStart可能尚未执行", ["PbDataId", this.ActorComp?.CreatureData
                    .GetPbDataId()
                ], ["SplineId", t])
    }
    Pih(t, i) {
        var e = t.SplineId,
            s = new PatrolRecord(i);
        s.IsActive = !0, s.PatrolState = 1, this.CurrentPatrol = s, this.CurrentSplineInfo = t, this.RecordList
            ?.set(e, s), this.SplineInfoList?.set(e, t), this.pKl = i.NoRequestServer ?? !1, this
            .ExternalData && (s = this.ExternalData.SplineId, t = this.ExternalData.PointId, r = this
                .ExternalData.State, s === e && 2 === r && (this.CurrentPatrol.LastPointIndex = t), this
                .ExternalData = void 0);
        let o = this.GetNextPointIndex();
        i.UseNearestPoint && (o = i.IgnorePointDirection ? this.GetNearestDistancePointIndex() : this
            .GetNearestPatrolPointIndex()), this.CurrentPatrol.LastPointIndex = o - 1;
        var s = this.GetSegmentInfo(o),
            r = this.CurrentSplineInfo.SegmentsMoveConfig[s.SegmentIndex];
        r && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 50, "[CharacterPatrolComp.StartPatrol] 开始样条巡逻", [
                "PbDataId", this.ActorComp?.CreatureData.GetPbDataId()
            ], ["Actor", this.ActorComp?.Owner?.GetName()], ["SplineId", e], ["NextPoint", o], [
                "LastPoint", this.CurrentPatrol?.LastPointIndex
            ]), r.StartIndex = s.IndexInSegment, r.NavigateToStartPos = !0, this.MoveComp.MoveAlongPath(r,
                "CharacterPatrolComponent.SetStartPatrol"), this.PatrolBeginRequest(), EventSystem_1
            .EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolStart, e))
    }
    PausePatrol(i, e) {
        var s = this.RecordList?.get(i);
        if (s) {
            let t = this.PauseKeyMap.get(i);
            t || (t = new Set, this.PauseKeyMap.set(i, t)), t.has(e) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "AI", 50, "[CharacterPlanComponent] 重复使用暂停巡逻的Key", ["PbDataId", this.CreatureData
                    ?.GetPbDataId()
                ], ["SplineId", i], ["context", this.constructor.name], ["Key", e]) : (t.add(e), 1 === t
                .size && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 50,
                        "[CharacterPatrolComp.PausePatrol] 暂停样条巡逻", ["PbDataId", this.ActorComp
                            ?.CreatureData.GetPbDataId()
                        ], ["Actor", this.ActorComp?.Owner?.GetName()], ["SplineId", this.CurrentSplineInfo
                            ?.SplineId
                        ], ["LastPoint", this.CurrentPatrol?.LastPointIndex]), s.IsActive = !1, this
                    .CurrentSplineInfo?.SplineId === i && (this.MoveComp.StopMoveNew(
                        "CharacterPatrolComponent.PausePatrol"), this.PatrolEndRequest()), EventSystem_1
                    .EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolPause, i)))
        }
    }
    ResumePatrol(t, i) {
        var e, s;
        this.CurrentPatrol?.IsActive || (e = this.RecordList?.get(t)) && ((s = this.PauseKeyMap.get(t))
            ?.delete(i) ? s.size || (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 50,
                    "[CharacterPatrolComp.ResumePatrol] 继续样条巡逻", ["PbDataId", this.ActorComp?.CreatureData
                        .GetPbDataId()
                    ], ["Actor", this.ActorComp?.Owner?.GetName()], ["SplineId", this.CurrentSplineInfo
                        ?.SplineId
                    ], ["LastPoint", this.CurrentPatrol?.LastPointIndex]), e.IsActive = !0, e.PatrolState =
                1, this.RestoreState(t), this.MoveAlongPathWithRecord(), this.PatrolBeginRequest(),
                EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnPatrolResume, t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 50,
                "[CharacterPatrolComp] 继续巡逻使用了未定义的Key", ["PbDataId", this.CreatureData?.GetPbDataId()], [
                    "SplineId", t
                ], ["context", this.constructor.name], ["Key", i]))
    }
    StopPatrol(t, i = !1) {
        this.CurrentSplineInfo?.SplineId === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 50,
                "[CharacterPatrolComp.StopPatrol] 停止样条巡逻", ["PbDataId", this.ActorComp?.CreatureData
                    .GetPbDataId()
                ], ["Actor", this.ActorComp?.Owner?.GetName()], ["SplineId", this.CurrentSplineInfo
                    ?.SplineId
                ], ["LastPoint", this.CurrentPatrol?.LastPointIndex]), EventSystem_1.EventSystem
            .EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolStop, t), this.MoveComp
            .StopMoveNew("CharacterPatrolComponent.StopPatrol"), i || this.PatrolEndRequest(), this
            .ResetState(t))
    }
    SavePatrolData() {
        var t;
        return this.ExternalData ? this.ExternalData.DeepCopy() : this.CurrentPatrol && this.CurrentSplineInfo
            ?.SplineId ? ((t = new NpcTimetableController_1.PatrolSavedData)
                .SplineId = this.CurrentSplineInfo.SplineId, t.PointId = this.GetLastPointRawIndex(), t.State =
                this.CurrentPatrol.PatrolState, t.Direction = this.IsPositiveDirection(), t.StateName =
                ControllerHolder_1.ControllerHolder.BlackboardController.GetStringValueByEntity(this.Entity.Id,
                    BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolStateName) ?? "", t) : void 0
    }
    LoadPatrolData(t) {
        t?.StateName && "" !== t.StateName && (this.ExternalData = t.DeepCopy(), ControllerHolder_1
            .ControllerHolder.BlackboardController.SetStringValueByEntity(this.Entity.Id,
                BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolStateName, t.StateName))
    }
    GetLastPointRawIndex() {
        return this.CurrentPatrol ? this.GetRawIndexInSpline(this.CurrentPatrol.LastPointIndex) : -1
    }
    GetLastPointLocation() {
        if (this.CurrentPatrol && this.CurrentSplineInfo) return this.CurrentSplineInfo.VirtualSplinePoints[this
            .CurrentPatrol.LastPointIndex].Point
    }
    GetCurrentPatrolSplineId() {
        return this.CurrentPatrol && this.CurrentSplineInfo ? this.CurrentSplineInfo.SplineId : 0
    }
    HasPatrolRecord(t) {
        return t ? !!this.RecordList?.has(t) : !!this.CurrentPatrol
    }
    GetIsPauseState(t) {
        return !!this.PauseKeyMap.get(t) && 0 < this.PauseKeyMap.get(t)
            .size
    }
    GetLastPatrolLocation(t) {
        var i = this.RecordList?.get(t);
        if (i && !(i.LastPointIndex < 0)) {
            t = this.SplineInfoList?.get(t);
            if (t) return t.VirtualSplinePoints[i.LastPointIndex].Point
        }
    }
    IsInPatrol() {
        return this.CurrentPatrol?.IsActive ?? !1
    }
    IsPositiveDirection() {
        return !(this.CurrentSplineInfo && this.CurrentPatrol && this.CurrentSplineInfo.IsLoop && this
                .CurrentSplineInfo.IsCircle) || this.CurrentPatrol.LastPointIndex < this.CurrentSplineInfo
            .SplineComp.PathPoint.length - 1
    }
    SplineActionRunner(i, e, t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 50, "开始执行同步事件", ["PbDataId", this.CreatureData
                ?.GetPbDataId()
            ], ["SplineId", i], ["PointIndex", e]), ControllerHolder_1.ControllerHolder.LevelGeneralController
            .ExecuteActionsNew(t, LevelGeneralContextDefine_1.EntityContext.Create(this.ActorComp.Entity.Id),
                t => {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 50, "同步事件执行完毕", ["PbDataId", this
                        .CreatureData?.GetPbDataId()
                    ], ["SplineId", i], ["PointIndex", e]), this.ResumePatrol(i, "ExecuteSplineAction")
                })
    }
    InitSplineInfo(t, i) {
        var e = new GameSplineComponent_1.GameSplineComponent(t);
        if (this.TryInitSplineFromAiPatrol(e) || e.InitializeWithSubPoints(t) || e.Initialize()) return this
            .InitSplineInfoFromSplineComp(e, i);
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 42,
            "[CharacterPatrolComp.InitSpline] GameSplineComponent初始化失败", ["PbDataId", this.ActorComp
                ?.CreatureData.GetPbDataId()
            ], ["SplinePbDataId", t])
    }
    InitSplineInfoWithCurve(t, i, e, s, o) {
        t = new GameSplineComponent_1.GameSplineComponent(t);
        return t.InitializeWithSplineCurve(i, e, o), this.InitSplineInfoFromSplineComp(t, s)
    }
    InitSplineInfoFromSplineComp(e, t) {
        if (e.Option.Type === IComponent_1.ESplineType.LevelAI || e.Option.Type === IComponent_1.ESplineType
            .Patrol) {
            var s, o = e.SplineId,
                r = new SplineInfo;
            switch (r.SplineId = o, e.Option.Type) {
                case IComponent_1.ESplineType.Patrol:
                    r.IsLoop = !1, r.IsCircle = !1, e.Option.CycleOption && e.Option.CycleOption.Type ===
                        IComponent_1.EPatrolCycleMode.Loop && (r.IsLoop = !0, r.IsCircle = e.Option.CycleOption
                            .IsCircle);
                    break;
                case IComponent_1.ESplineType.LevelAI:
                    r.IsLoop = !1, r.IsCircle = !1, e.Option.CycleOption && e.Option.CycleOption.Type ===
                        IComponent_1.ELevelAiCycleMode.Loop && (r.IsLoop = !0, r.IsCircle = e.Option.CycleOption
                            .IsCircle)
            }
            if (void 0 === t.StartPointIndex && void 0 === t.EndPointIndex || (o = e.PathPoint.length, s = t
                    .StartPointIndex ? MathUtils_1.MathUtils.Clamp(t.StartPointIndex, 0, o - 1) : 0, t = t
                    .EndPointIndex ? MathUtils_1.MathUtils.Clamp(t.EndPointIndex, 0, o - 1) : o - 1, e
                    .PathPoint = e.PathPoint.slice(s, t + 1)), r.SplineComp = e, r.VirtualSplinePoints = e
                .PathPoint.slice(0), r.IsCircle && 2 < r.VirtualSplinePoints.length)
                for (let t = e.PathPoint.length - 2; 0 < t; --t) r.VirtualSplinePoints.push(e.PathPoint[t]);
            let i = Number.MAX_VALUE;
            var h = r.VirtualSplinePoints.length;
            for (let t = 0; t < h; ++t) {
                var n, a, l = r.VirtualSplinePoints[t],
                    _ = t < h - 1 ? Vector_1.Vector.Dist(l.Point, r.VirtualSplinePoints[t + 1].Point) : Number
                    .MAX_VALUE;
                i = Math.min(i, Math.min(_, l.OffsetRadius)), MathUtils_1.MathUtils.IsNearlyZero(i) ? i = _ : (
                    n = MathUtils_1.MathUtils.GetRandomFloatNumber(0, i), a = r.VirtualSplinePoints[t]
                    .OffsetNormal ?? Vector_1.Vector.UpVectorProxy, i = (a.IsNearlyZero() || (this
                        .GetRandomVectorWithNormal(a, MathUtils_1.MathUtils.CommonTempVector),
                        MathUtils_1.MathUtils.CommonTempVector.Normalize(), MathUtils_1.MathUtils
                        .CommonTempVector.MultiplyEqual(n), l.Point.AdditionEqual(MathUtils_1.MathUtils
                            .CommonTempVector)), _))
            }
            return r
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 50,
            "[CharacterPatrolComp.InitSpline] 非巡逻样条或关卡Ai样条，无法初始化", ["PbDataId", this.ActorComp?.CreatureData
                .GetPbDataId()
            ], ["SplinePbDataId", e.SplineId])
    }
    PartitionSplineAndCreateMoveConfig(s, o) {
        if (!s.VirtualSplinePoints.length) return !1;
        if (!s.SegmentsMoveConfig) {
            s.SegmentsMoveConfig = new Array;
            let i = [],
                e = 0;
            var r = s.VirtualSplinePoints.length;
            for (let t = 0; t < r; ++t) {
                var h = s.VirtualSplinePoints[t];
                i.push(h), (t === r - 1 || h.Actions && 0 !== h.Actions.length) && (this.CreateMoveConfig(s, i,
                    e, o), e += i.length, i = [])
            }
        }
        return !0
    }
    CreateMoveConfig(t, i, e, s) {
        if (t.SplineComp && i.length) {
            var o = [];
            for (let t = 0; t < i.length; t++) {
                const n = i[t];
                var r = {
                    Index: t,
                    Position: n.Point,
                    Actions: new Array,
                    MoveState: n.MoveState,
                    MoveSpeed: n.MoveSpeed,
                    PosState: n.CharPositionState ? this.GetPosStateType(n.CharPositionState) : void 0,
                    Callback: () => {
                        this.UpdatePatrolRecord(t + e), n.IsMain && this.CurrentPatrol
                            ?.OnArrivePointHandle && this.CurrentPatrol.OnArrivePointHandle()
                    }
                };
                this.ActorComp?.CreatureData.IsRole() || r.MoveState !== IComponent_1.EPatrolMoveState.Sprint ||
                    (r.MoveState = IComponent_1.EPatrolMoveState.Run), o.push(r)
            }
            var h = t.SplineComp.Option,
                h = {
                    Points: o,
                    Navigation: h.IsNavigation ?? !1,
                    IsFly: s.IsFollowStrictly ?? h.IsFloating ?? !1,
                    DebugMode: s.DebugMode ?? !1,
                    Loop: !1,
                    CircleMove: !1,
                    UsePreviousIndex: !1,
                    UseNearestPoint: !1,
                    ReturnFalseWhenNavigationFailed: !1,
                    NoAsyncPoint: s.NoSyncPoint,
                    OnResetLocationCallback: s.OnResetLocationCallback
                };
            h.Callback = this.OnSegmentPatrolFinished, t.SegmentsMoveConfig.push(h)
        }
    }
    UpdatePatrolRecord(t) {
        this.CurrentPatrol?.IsActive && (this.PatrolPointReachedRequest(t), this.CurrentSplineInfo.IsLoop &&
            this.CurrentSplineInfo.IsCircle && this.DirectionChangeRequest(t), this.CurrentPatrol
            .LastPointIndex = t, Log_1.Log.CheckInfo()) && Log_1.Log.Info("AI", 50, "到达点巡逻点", ["PbDataId",
                this.ActorComp?.CreatureData.GetPbDataId()
            ], ["Actor", this.ActorComp?.Owner?.GetName()], ["SplineId", this.CurrentSplineInfo?.SplineId],
            ["PointIndex", this.CurrentPatrol.LastPointIndex])
    }
    MoveAlongPathWithRecord() {
        var t, i, e;
        this.CurrentPatrol?.IsActive && this.CurrentSplineInfo && (t = (e = 2 === this.CurrentPatrol
                .PatrolState) ? this.CurrentPatrol.LastPointIndex : this.GetNextPointIndex(), i = this
            .GetSegmentInfo(t), e || -1 !== i.SegmentIndex ? ((e = this.CurrentSplineInfo
                    .SegmentsMoveConfig[i.SegmentIndex])
                .StartIndex = i.IndexInSegment, e.NavigateToStartPos = !0, Log_1.Log.CheckInfo() && Log_1
                .Log.Info("AI", 50, "[CharacterPatrolComp.MoveAlongPathWithRecord] 依据历史选择下个目标点", [
                    "PbDataId", this.ActorComp?.CreatureData.GetPbDataId()
                ], ["Actor", this.ActorComp?.Owner?.GetName()], ["SplineId", this.CurrentSplineInfo
                    ?.SplineId
                ], ["StartIndex", t]), this.MoveComp.MoveAlongPath(e,
                    "CharacterPatrolComponent.MoveAlongPathWithRecord")) : -1 !== (i = this.GetSegmentInfo(
                this.CurrentPatrol.LastPointIndex))
            .SegmentIndex && i.IsEnd && this.OnPatrolFinished(1))
    }
    ResetState(t) {
        this.RecordList?.delete(t), this.PauseKeyMap.delete(t), t === this.CurrentSplineInfo?.SplineId && (this
            .CurrentPatrol = void 0, this.CurrentSplineInfo = void 0)
    }
    RestoreState(t) {
        return this.RestorePatrolState(t) && this.RestoreSplineState(t)
    }
    RestorePatrolState(t) {
        t = this.RecordList?.get(t);
        return !!t && (this.CurrentPatrol = t, !0)
    }
    RestoreSplineState(t) {
        t = this.SplineInfoList?.get(t);
        return !!t && (this.CurrentSplineInfo = t, !0)
    }
    PatrolBeginRequest() {
        var t;
        this.CreatureData.IsMonster() && !this.pKl && ((t = Protocol_1.Aki.Protocol.Kes.create())
            .F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()), t.V4n = this
            .CurrentPatrol.LastPointIndex < this.CurrentSplineInfo.SplineComp.PathPoint.length - 1, Net_1
            .Net.Call(22211, t, () => {}))
    }
    PatrolEndRequest() {
        var t;
        this.CreatureData.IsMonster() && !this.pKl && ((t = Protocol_1.Aki.Protocol.Xes.create())
            .F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()), Net_1.Net
            .Call(21531, t, () => {}))
    }
    DirectionChangeRequest(t) {
        var i;
        this.CreatureData.IsMonster() && !this.pKl && (0 === t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI",
                    50, "往返式巡逻：回到起点", ["PbDataID", this.ActorComp.CreatureData.GetPbDataId()]), (i =
                    Protocol_1.Aki.Protocol.Jes.create())
                .F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()), i.V4n = !
                0, Net_1.Net.Call(23106, i, () => {})) : t === this.CurrentSplineInfo.SplineComp.PathPoint
            .length - 1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 50, "往返式巡逻：走到终点", ["PbDataID",
                    this.ActorComp.CreatureData.GetPbDataId()
                ]), (i = Protocol_1.Aki.Protocol.Jes.create())
                .F4n = MathUtils_1.MathUtils.NumberToLong(this.ActorComp.CreatureData.GetCreatureDataId()),
                i.V4n = !1, Net_1.Net.Call(23106, i, () => {})))
    }
    PatrolPointReachedRequest(t) {
        var i;
        this.CreatureData.IsMonster() && !this.pKl && this.IsPatrolWithAiConfig() && this.CurrentSplineInfo
            ?.VirtualSplinePoints && this.CurrentPatrol && (t < 0 || t >= this.CurrentSplineInfo
                .VirtualSplinePoints.length || this.CurrentSplineInfo.VirtualSplinePoints[t].IsMain && ((i =
                        Protocol_1.Aki.Protocol.uMp.create())
                    .F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()), i.u5n =
                    this.CurrentSplineInfo.SplineId, i.c5n = this.GetRawIndexInSpline(t), Net_1.Net.Call(25538,
                        i, () => {})))
    }
    GetSegmentInfo(e) {
        if (!(!this.CurrentSplineInfo?.SegmentsMoveConfig || e < 0 || e >= this.CurrentSplineInfo
                .VirtualSplinePoints.length)) {
            let i = 0;
            var s = this.CurrentSplineInfo.SegmentsMoveConfig.length;
            for (let t = 0; t < s; ++t) {
                var o = this.CurrentSplineInfo.SegmentsMoveConfig[t].Points.length;
                if (e >= i && e < i + o) return {
                    SegmentIndex: t,
                    IndexInSegment: e - i,
                    IsEnd: e - i == o - 1
                };
                i += o
            }
        }
        return {
            SegmentIndex: -1,
            IndexInSegment: -1,
            IsEnd: !1
        }
    }
    GetPointActions(t) {
        if (!(!this.CurrentSplineInfo?.VirtualSplinePoints || t < 0 || t >= this.CurrentSplineInfo
                .VirtualSplinePoints.length)) return this.CurrentSplineInfo.VirtualSplinePoints[t].Actions
    }
    GetNearestPatrolPointIndex() {
        if (!this.CurrentSplineInfo?.VirtualSplinePoints?.length) return Log_1.Log.CheckError() && Log_1.Log
            .Error("AI", 50, "获取最近点失败", ["PbDataId", this.ActorComp.CreatureData.GetPbDataId()]), 0;
        var e = this.CurrentSplineInfo.VirtualSplinePoints;
        let s = 0,
            o = Number.MAX_VALUE;
        var r = this.ActorComp.ActorLocationProxy,
            h = Vector_1.Vector.Create(),
            t = Vector_1.Vector.Create();
        for (let i = 0; i < e.length - 1; i++) {
            h.DeepCopy(e[i].Point), t.DeepCopy(e[i + 1].Point), this.CacheVector.Set(t.X, t.Y, t.Z), this
                .CacheVector.Subtraction(h, this.CacheVector);
            var n = this.CacheVector.Size();
            if (this.CacheVector2.Set(r.X, r.Y, r.Z), this.CacheVector2.Subtraction(t, this.CacheVector2), !(0 <
                    this.CacheVector.DotProduct(this.CacheVector2))) {
                this.CacheVector2.Set(r.X, r.Y, r.Z), this.CacheVector2.Subtraction(h, this.CacheVector2);
                let t = !1;
                if (this.CacheVector.DotProduct(this.CacheVector2) < 0) {
                    if (0 !== i) continue;
                    t = !0
                }
                this.CacheVector.DotProduct(this.ActorComp.ActorForwardProxy) < 0 || (this.CacheVector
                    .CrossProduct(this.CacheVector2, this.CacheVector), (n = this.CacheVector.Size() / n) <
                    o && (o = n, s = t ? i : i + 1))
            }
        }
        if (o === Number.MAX_VALUE)
            for (let t = 0; t < e.length; t++) {
                var i = Vector_1.Vector.DistSquared(r, e[t].Point);
                i < o && (s = t, o = i)
            }
        return s
    }
    GetNearestDistancePointIndex() {
        if (!this.CurrentSplineInfo?.VirtualSplinePoints?.length) return Log_1.Log.CheckError() && Log_1.Log
            .Error("AI", 50, "获取最近点失败", ["PbDataId", this.ActorComp.CreatureData.GetPbDataId()]), 0;
        var i = this.CurrentSplineInfo.VirtualSplinePoints;
        let e = 0,
            s = Number.MAX_VALUE;
        var o = this.ActorComp.ActorLocationProxy;
        for (let t = 0; t < i.length; t++) {
            var r = Vector_1.Vector.DistSquared(o, i[t].Point);
            r < s && (e = t, s = r)
        }
        return e
    }
    GetRawIndexInSpline(t) {
        var i;
        return this.CurrentSplineInfo ? (i = this.CurrentSplineInfo.SplineComp.PathPoint.length, !this
            .CurrentSplineInfo.IsCircle && i <= t || this.CurrentSplineInfo.IsCircle && t >= this
            .CurrentSplineInfo.VirtualSplinePoints.length ? (Log_1.Log.CheckError() && Log_1.Log.Error(
                "LevelAi", 50, "[CharacterPatrolComp.GetRawIndexInSpline] 索引越界", ["PbDataId", this
                    .ActorComp?.CreatureData.GetPbDataId()
                ], ["SplineId", this.CurrentSplineInfo?.SplineId]), -1) : this.CurrentSplineInfo.SplineComp
            .GetLastMainPointIndex(t < i ? t : 2 * i - 2 - t)) : -1
    }
    GetNextPointIndex(t) {
        return this.CurrentPatrol && this.CurrentSplineInfo && ((t = t ?? this.CurrentPatrol.LastPointIndex) !==
            this.CurrentSplineInfo.VirtualSplinePoints.length - 1 || this.CurrentSplineInfo.IsLoop) ? (t +
            1) % this.CurrentSplineInfo.VirtualSplinePoints.length : -1
    }
    GetNextPointMoveConfig() {
        if (this.CurrentPatrol && this.CurrentSplineInfo?.SegmentsMoveConfig) {
            var t = this.GetNextPointIndex(),
                t = this.GetSegmentInfo(t);
            if (-1 !== t.SegmentIndex) return this.CurrentSplineInfo.SegmentsMoveConfig[t.SegmentIndex]
        }
    }
    GetSymmetryPointIndex(t) {
        return this.CurrentSplineInfo?.IsLoop && this.CurrentSplineInfo.IsCircle ? 0 === t ? t : this
            .CurrentSplineInfo.VirtualSplinePoints.length - t : -1
    }
    GetPosStateType(t) {
        switch (t) {
            case 0:
                return CharacterUnifiedStateTypes_1.ECharPositionState.Ground;
            case 2:
                return CharacterUnifiedStateTypes_1.ECharPositionState.Air;
            default:
                return CharacterUnifiedStateTypes_1.ECharPositionState.Ground
        }
    }
    GetRandomVectorWithNormal(t, i) {
        var e, s, o;
        t.IsNearlyZero() || (MathUtils_1.MathUtils.IsNearlyZero(t.Z) ? MathUtils_1.MathUtils.IsNearlyZero(t.Y) ?
            (o = MathUtils_1.MathUtils.GetRandomFloatNumber(0, 1), s = MathUtils_1.MathUtils
                .GetRandomFloatNumber(0, 1), e = -(t.Y * o + t.Z * s) / t.X, i.Set(e, o, s)) : (e =
                MathUtils_1.MathUtils.GetRandomFloatNumber(0, 1), o = MathUtils_1.MathUtils
                .GetRandomFloatNumber(0, 1), s = -(t.X * e + t.Z * o) / t.Y, i.Set(e, s, o)) : (e =
                MathUtils_1.MathUtils.GetRandomFloatNumber(0, 1), s = MathUtils_1.MathUtils
                .GetRandomFloatNumber(0, 1), o = -(t.X * e + t.Y * s) / t.Z, i.Set(e, s, o)))
    }
    TryInitSplineFromAiPatrol(i) {
        var t = this.Entity.GetComponent(52)
            ?.AiController.AiPatrol;
        if (!t?.AllPatrolPoints || !t.AllPatrolPoints.length) return !1;
        if (!i.InitializeWithSubPoints(this.CreatureData.GetPbDataId())) return !1;
        i.PathPoint.length = 0;
        for (const e of t.AllPatrolPoints) i.PathPoint.push(e);
        i.MainPointIndexArray = new Array;
        for (let t = 0; t < i.PathPoint.length; t++) i.PathPoint[t].IsMain && i.MainPointIndexArray.push(t);
        return !0
    }
    IsPatrolWithAiConfig() {
        var t = this.Entity.GetComponent(52)
            ?.AiController.AiPatrol;
        return !(!t?.AllPatrolPoints || !t.AllPatrolPoints.length)
    }
};
CharacterPatrolComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(53)], CharacterPatrolComponent),
    exports.CharacterPatrolComponent = CharacterPatrolComponent;
//# sourceMappingURL=CharacterPatrolComponent.js.map
