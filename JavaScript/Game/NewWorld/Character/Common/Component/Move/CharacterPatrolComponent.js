"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var r;
    o = arguments.length;
    h = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (h = (o < 3 ? r(h) : 3 < o ? r(e, i, h) : r(e, i)) || h);
    return 3 < o && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterPatrolComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
Net_1 = require("../../../../../../Core/Net/Net");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
Global_1 = require("../../../../../Global");
GameSplineComponent_1 = require("../../../../../LevelGamePlay/Common/GameSplineComponent");
BehaviorTreeDefines_1 = require("../../../../../LevelGamePlay/LevelAi/BehaviorTree/BehaviorTreeDefines");
LevelGeneralContextDefine_1 = require("../../../../../LevelGamePlay/LevelGeneralContextDefine");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
NpcTimetableController_1 = require("../../../Npc/Controller/NpcTimetableController");
CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes");
DEFAULT_RANDOM_DISTANCE_MIN = 3e3;
DEFAULT_RANDOM_DISTANCE_MAX = 7e3;
class PatrolRecord
{
    constructor(t)
    {
        this.IsActive = !1;
        this.PatrolState = 0;
        this.LastPointIndex = -1;
        this.OnArrivePointHandle = void 0;
        this.OnTriggerActionsHandle = void 0;
        this.OnPatrolEndHandle = void 0;
        this.OnResetLocationCallback = void 0;
        this.OnArrivePointHandle = t.OnArrivePointHandle;
        this.OnTriggerActionsHandle = t.OnTriggerActionsHandle;
        this.OnPatrolEndHandle = t.OnPatrolEndHandle;
        this.OnResetLocationCallback = t.OnResetLocationCallback
    }
}
class SplineInfo
{
    constructor()
    {
        this.SplineId = 0;
        this.SplineComp = void 0;
        this.VirtualSplinePoints = void 0;
        this.SegmentsMoveConfig = void 0;
        this.IsLoop = !1;
        this.IsCircle = !1
    }
}
let CharacterPatrolComponent = class CharacterPatrolComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.MoveComp = void 0;
        this.CreatureData = void 0;
        this.RecordList = void 0;
        this.SplineInfoList = void 0;
        this.CurrentPatrol = void 0;
        this.CurrentSplineInfo = void 0;
        this.PauseKeyMap = new Map;
        this.ExternalData = void 0;
        this.CacheVector = void 0;
        this.CacheVector2 = void 0;
        this.DebugMode = !1;
        this.OnSegmentPatrolFinished = t =>
        {
            switch (t)
            {
                case 2:
                    this.OnPatrolFinished(2);
                    break;
                case 1:
                    var e = this.GetPointActionsInternal(this.CurrentPatrol.LastPointIndex);
                    e && e.length ? this.OnTriggerSplineActions(e) : (e = this.GetNextPointMoveConfig()) ? (e.StartIndex = 0; e.NavigateToStartPos = !1; this.MoveComp.MoveAlongPath(e, "CharacterPatrolComponent.OnSegmentPatrolFinished")) : this.OnPatrolFinished(1)
            }
        };
        this.OnPatrolFinished = t =>
        {
            var e = this.CurrentPatrol.OnPatrolEndHandle;
            this.StopPatrol(this.CurrentSplineInfo.SplineId), e?.(t)
        };
        this.OnTriggerSplineActions = t =>
        {
            var e = this.CurrentSplineInfo.SplineId;
            i = this.GetRawIndexInSpline(this.CurrentPatrol.LastPointIndex);
            s = this.CurrentPatrol.OnTriggerActionsHandle;
            switch (this.CurrentPatrol.PatrolState = 2; this.CurrentSplineInfo.SplineComp.Option.Type)
            {
                case IComponent_1.ESplineType.LevelAI:
                    s?.(t);
                    break;
                case IComponent_1.ESplineType.Patrol:
                    this.PausePatrol(e, "ExecuteSplineAction"), s?.(t);
                    this.SplineActionRunner(e, i, t)
            }
        };
        this.pKl = !1;
        this.S$e = (0, puerts_1.$ref)(void 0)
    }
    OnStart()
    {
        return this.CreatureData = this.Entity.GetComponent(0);
        this.ActorComp = this.Entity.GetComponent(1);
        this.MoveComp = this.Entity.GetComponent(51);
        this.RecordList = new Map;
        this.SplineInfoList = new Map;
        this.CacheVector = Vector_1.Vector.Create();
        this.CacheVector2 = Vector_1.Vector.Create(), !0
    }
    OnActivate()
    {}
    OnEnd()
    {
        return this.CurrentPatrol && this.CurrentSplineInfo && this.StopPatrol(this.CurrentSplineInfo.SplineId, !0), !0
    }
    OnClear()
    {
        return !0
    }
    StartPatrol(t, e)
    {
        var i;
        this.CurrentPatrol?.IsActive || (this.SplineInfoList ? (i = this.SplineInfoList.get(t) ?? this.InitSplineInfo(t, e)) && this.PartitionSplineAndCreateMoveConfig(i, e) ? this.Pih(i, e) : Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "初始化样条失败，无法开始巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "[CharPatrolComp] SplineInfoList未初始化，组件OnStart可能尚未执行", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId", t]))
    }
    StartSplineCurvePatrol(t, e, i, s)
    {
        if (this.CurrentPatrol?.IsActive)
        {
            if (t === this.CurrentSplineInfo.SplineId) return;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 51, "[CharPatrolComp] 开启新巡逻时存在未完成的巡逻，停止未完成巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["NewSplineId", t], ["OldSplineId";
this.CurrentSplineInfo.SplineId]);
            this.OnPatrolFinished(2)
        }
        this.SplineInfoList ? (e = this.SplineInfoList.get(t) ?? this.InitSplineInfoWithCurve(t, e, i, s, !0)) && this.PartitionSplineAndCreateMoveConfig(e, s) ? this.Pih(e, s) : Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "初始化样条失败，无法开始巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "[CharPatrolComp] SplineInfoList未初始化，组件OnStart可能尚未执行", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId", t])
    }
    Pih(t, e)
    {
        var i = t.SplineId;
        s = new PatrolRecord(e);
        s.IsActive = !0;
        s.PatrolState = 1;
        this.CurrentPatrol = s;
        this.CurrentSplineInfo = t;
        this.RecordList?.set(i, s);
        this.SplineInfoList?.set(i, t);
        this.pKl = e.NoRequestServer ?? !1;
        this.ExternalData && (s = this.ExternalData.SplineId; t = this.ExternalData.PointId; o = this.ExternalData.State; s === i && 2 === o && (this.CurrentPatrol.LastPointIndex = t); this.ExternalData = void 0);
        let r = this.GetNextPointIndex();
        switch (e.StartMode)
        {
            case 1:
                r = this.GetNearestPatrolPointIndex();
                break;
            case 2:
                r = this.GetNearestDistancePointIndex();
                break;
            case 3:
                r = this.StartPatrolFromRandomPoint(e)
        }
        this.CurrentPatrol.LastPointIndex = r - 1;
        var s = this.GetSegmentInfo(r);
        o = this.CurrentSplineInfo.SegmentsMoveConfig[s.SegmentIndex];
        o && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp.StartPatrol] 开始样条巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId", i], ["NextPoint", r], ["LastPoint";
this.CurrentPatrol?.LastPointIndex]); o.StartIndex = s.IndexInSegment; o.NavigateToStartPos = !0; this.MoveComp.MoveAlongPath(o, "CharacterPatrolComponent.SetStartPatrol"); this.PatrolBeginRequest(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolStart, i))
    }
    PausePatrol(e, i)
    {
        var s = this.RecordList?.get(e);
        if (s)
        {
            let t = this.PauseKeyMap.get(e);
            t || (t = new Set; this.PauseKeyMap.set(e, t)), t.has(i) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 51, "[CharacterPlanComponent] 重复使用暂停巡逻的Key", ["PbDataId";
this.CreatureData?.GetPbDataId()], ["SplineId", e], ["context";
this.constructor.name], ["Key", i]) : (t.add(i); 1 === t.size && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp.PausePatrol] 暂停样条巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["LastPoint";
this.CurrentPatrol?.LastPointIndex]); s.IsActive = !1; this.CurrentSplineInfo?.SplineId === e && (this.MoveComp.StopMoveNew("CharacterPatrolComponent.PausePatrol"); this.PatrolEndRequest()), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolPause, e)))
        }
    }
    ResumePatrol(t, e)
    {
        var i, s;
        this.CurrentPatrol?.IsActive || (i = this.RecordList?.get(t)) && ((s = this.PauseKeyMap.get(t))?.delete(e) ? s.size || (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp.ResumePatrol] 继续样条巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["LastPoint";
this.CurrentPatrol?.LastPointIndex]); i.IsActive = !0; i.PatrolState = 1; this.RestoreState(t); this.MoveAlongPathWithRecord(); this.PatrolBeginRequest(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolResume, t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 51, "[CharacterPatrolComp] 继续巡逻使用了未定义的Key", ["PbDataId";
this.CreatureData?.GetPbDataId()], ["SplineId", t], ["context";
this.constructor.name], ["Key", e]))
    }
    StopPatrol(t; e = !1)
    {
        this.CurrentSplineInfo?.SplineId === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp.StopPatrol] 停止样条巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["LastPoint";
this.CurrentPatrol?.LastPointIndex]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolStop, t); this.MoveComp.StopMoveNew("CharacterPatrolComponent.StopPatrol"), e || this.PatrolEndRequest(); this.ResetState(t))
    }
    SavePatrolData()
    {
        var t;
        return this.ExternalData ? this.ExternalData.DeepCopy() : this.CurrentPatrol && this.CurrentSplineInfo?.SplineId ? ((t = new NpcTimetableController_1.PatrolSavedData).SplineId = this.CurrentSplineInfo.SplineId; t.PointId = this.GetLastPointRawIndex(); t.State = this.CurrentPatrol.PatrolState; t.Direction = this.IsPositiveDirection(); t.PatrolState = ControllerHolder_1.ControllerHolder.BlackboardController.GetStringValueByEntity(this.Entity.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolStateName) ?? ""; t.ActionIndex = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(this.Entity.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionIndexName) ?? 0; t.ActionType = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(this.Entity.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionTypeName) ?? 0, t) : void 0
    }
    LoadPatrolData(t)
    {
        t?.PatrolState && "" !== t.PatrolState && (this.ExternalData = t.DeepCopy(), ControllerHolder_1.ControllerHolder.BlackboardController.SetStringValueByEntity(this.Entity.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolStateName, t.PatrolState), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(this.Entity.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolPointIndexName, t.PointId), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(this.Entity.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionIndexName, t.ActionIndex), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(this.Entity.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionTypeName, t.ActionType))
    }
    GetLastPointRawIndex()
    {
        return this.CurrentPatrol ? this.GetRawIndexInSpline(this.CurrentPatrol.LastPointIndex) : -1
    }
    GetLastPointLocation()
    {
        if (this.CurrentPatrol && this.CurrentSplineInfo) return this.CurrentSplineInfo.VirtualSplinePoints[this.CurrentPatrol.LastPointIndex].Point
    }
    GetCurrentPatrolSplineId()
    {
        return this.CurrentPatrol && this.CurrentSplineInfo ? this.CurrentSplineInfo.SplineId : 0
    }
    HasPatrolRecord(t)
    {
        return t ? !!this.RecordList?.has(t) : !!this.CurrentPatrol
    }
    GetIsPauseState(t)
    {
        return !!this.PauseKeyMap.get(t) && 0 < this.PauseKeyMap.get(t).size
    }
    GetLastPatrolLocation(t)
    {
        var e = this.RecordList?.get(t);
        if (e && !(e.LastPointIndex < 0))
        {
            t = this.SplineInfoList?.get(t);
            if (t) return t.VirtualSplinePoints[e.LastPointIndex].Point
        }
    }
    IsInPatrol()
    {
        return this.CurrentPatrol?.IsActive ?? !1
    }
    IsPositiveDirection()
    {
        return !(this.CurrentSplineInfo && this.CurrentPatrol && this.CurrentSplineInfo.IsLoop && this.CurrentSplineInfo.IsCircle) || this.CurrentPatrol.LastPointIndex < this.CurrentSplineInfo.SplineComp.PathPoint.length - 1
    }
    SplineActionRunner(e, i, t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 51, "开始执行同步事件", ["PbDataId";
this.CreatureData?.GetPbDataId()], ["SplineId", e], ["PointIndex", i]), ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(t, LevelGeneralContextDefine_1.EntityContext.Create(this.ActorComp.Entity.Id); t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 51, "同步事件执行完毕", ["PbDataId";
this.CreatureData?.GetPbDataId()], ["SplineId", e], ["PointIndex", i]);
            this.ResumePatrol(e, "ExecuteSplineAction")
        })
    }
    InitSplineInfo(t, e)
    {
        var i = new GameSplineComponent_1.GameSplineComponent(t);
        if (this.TryInitSplineFromAiPatrol(i) || i.InitializeWithSubPoints(t) || i.Initialize()) return this.InitSplineInfoFromSplineComp(i, e);
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 43, "[CharacterPatrolComp.InitSpline] GameSplineComponent初始化失败", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplinePbDataId", t])
    }
    InitSplineInfoWithCurve(t, e, i, s, r)
    {
        t = new GameSplineComponent_1.GameSplineComponent(t);
        return t.InitializeWithSplineCurve(e, i, r);
        this.InitSplineInfoFromSplineComp(t, s)
    }
    InitSplineInfoFromSplineComp(i, t)
    {
        if (i.Option.Type === IComponent_1.ESplineType.LevelAI || i.Option.Type === IComponent_1.ESplineType.Patrol)
        {
            var s;
            r = i.SplineId;
            o = new SplineInfo;
            switch (o.SplineId = r, i.Option.Type)
            {
                case IComponent_1.ESplineType.Patrol:
                    o.IsLoop = !1;
                    o.IsCircle = !1, i.Option.CycleOption && i.Option.CycleOption.Type === IComponent_1.EPatrolCycleMode.Loop && (o.IsLoop = !0; o.IsCircle = i.Option.CycleOption.IsCircle);
                    break;
                case IComponent_1.ESplineType.LevelAI:
                    o.IsLoop = !1;
                    o.IsCircle = !1, i.Option.CycleOption && i.Option.CycleOption.Type === IComponent_1.ELevelAiCycleMode.Loop && (o.IsLoop = !0; o.IsCircle = i.Option.CycleOption.IsCircle)
            }
            if (void 0 === t.StartPointIndex && void 0 === t.EndPointIndex || (r = i.PathPoint.length; s = t.StartPointIndex ? MathUtils_1.MathUtils.Clamp(t.StartPointIndex, 0, r - 1) : 0; t = t.EndPointIndex ? MathUtils_1.MathUtils.Clamp(t.EndPointIndex, 0, r - 1) : r - 1; i.PathPoint = i.PathPoint.slice(s, t + 1)); o.SplineComp = i; o.VirtualSplinePoints = i.PathPoint.slice(0), o.IsCircle && 2 < o.VirtualSplinePoints.length)
                for (let t = i.PathPoint.length - 2; 0 < t;
                    --t) o.VirtualSplinePoints.push(i.PathPoint[t]);
            let e = Number.MAX_VALUE;
            var h = o.VirtualSplinePoints.length;
            for (let t = 0; t < h;
                ++t)
            {
                var a, n;
                l = o.VirtualSplinePoints[t];
                _ = t < h - 1 ? Vector_1.Vector.Dist(l.Point, o.VirtualSplinePoints[t + 1].Point) : Number.MAX_VALUE;
                e = Math.min(e, Math.min(_, l.OffsetRadius)), MathUtils_1.MathUtils.IsNearlyZero(e) ? e = _ : (a = MathUtils_1.MathUtils.GetRandomFloatNumber(0, e); n = o.VirtualSplinePoints[t].OffsetNormal ?? Vector_1.Vector.UpVectorProxy; e = (n.IsNearlyZero() || (this.GetRandomVectorWithNormal(n, MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.CommonTempVector.Normalize(), MathUtils_1.MathUtils.CommonTempVector.MultiplyEqual(a), l.Point.AdditionEqual(MathUtils_1.MathUtils.CommonTempVector)), _))
            }
            return o
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 51, "[CharacterPatrolComp.InitSpline] 非巡逻样条或关卡Ai样条，无法初始化", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplinePbDataId", i.SplineId])
    }
    PartitionSplineAndCreateMoveConfig(s, r)
    {
        if (!s.VirtualSplinePoints.length) return !1;
        if (!s.SegmentsMoveConfig)
        {
            s.SegmentsMoveConfig = new Array;
            let e = [];
            i = 0;
            var o = s.VirtualSplinePoints.length;
            for (let t = 0; t < o;
                ++t)
            {
                var h = s.VirtualSplinePoints[t];
                e.push(h), (t === o - 1 || h.Actions && 0 !== h.Actions.length) && (this.CreateMoveConfig(s, e, i, r), i += e.length; e = [])
            }
        }
        return !0
    }
    CreateMoveConfig(t, e, i, s)
    {
        if (t.SplineComp && e.length)
        {
            var r = [];
            for (let t = 0; t < e.length; t++)
            {
                const a = e[t];
                var o = {
                    Index: t,
                    Position: a.Point,
                    Actions: new Array,
                    MoveState: a.MoveState,
                    MoveSpeed: a.MoveSpeed,
                    PosState: a.CharPositionState ? this.GetPosStateType(a.CharPositionState) : void 0,
                    Callback: () =>
                    {
                        this.UpdatePatrolRecord(t + i), a.IsMain && this.CurrentPatrol?.OnArrivePointHandle && this.CurrentPatrol.OnArrivePointHandle(this.GetRawIndexInSpline(t + i))
                    }
                };
                this.ActorComp?.CreatureData.IsRole() || o.MoveState !== IComponent_1.EPatrolMoveState.Sprint || (o.MoveState = IComponent_1.EPatrolMoveState.Run), r.push(o)
            }
            var h = t.SplineComp.Option;
            h = {
                Points: r,
                Navigation: h.IsNavigation ?? !1,
                IsFly: s.IsFollowStrictly ?? h.IsFloating ?? !1,
                DebugMode: s.DebugMode ?? !1,
                Loop: !1,
                CircleMove: !1,
                UsePreviousIndex: !1,
                UseNearestPoint: !1,
                ReturnFalseWhenNavigationFailed: !1,
                NoAsyncPoint: s.NoSyncPoint,
                TurnSpeed: s.TurnSpeed ?? h.TurnSpeed,
                OnResetLocationCallback: s.OnResetLocationCallback
            };
            h.Callback = this.OnSegmentPatrolFinished, t.SegmentsMoveConfig.push(h)
        }
    }
    UpdatePatrolRecord(t)
    {
        this.CurrentPatrol?.IsActive && (this.PatrolPointReachedRequest(t); this.CurrentSplineInfo.IsLoop && this.CurrentSplineInfo.IsCircle && this.DirectionChangeRequest(t); this.CurrentPatrol.LastPointIndex = t, Log_1.Log.CheckInfo()) && Log_1.Log.Info("AI", 51, "到达点巡逻点", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["PointIndex";
this.CurrentPatrol.LastPointIndex])
    }
    MoveAlongPathWithRecord()
    {
        var t, e, i;
        this.CurrentPatrol?.IsActive && this.CurrentSplineInfo && (t = (i = 2 === this.CurrentPatrol.PatrolState) ? this.CurrentPatrol.LastPointIndex : this.GetNextPointIndex(); e = this.GetSegmentInfo(t), i || -1 !== e.SegmentIndex ? ((i = this.CurrentSplineInfo.SegmentsMoveConfig[e.SegmentIndex]).StartIndex = e.IndexInSegment; i.NavigateToStartPos = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp.MoveAlongPathWithRecord] 依据历史选择下个目标点", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["StartIndex", t]); this.MoveComp.MoveAlongPath(i, "CharacterPatrolComponent.MoveAlongPathWithRecord")) : -1 !== (e = this.GetSegmentInfo(this.CurrentPatrol.LastPointIndex)).SegmentIndex && e.IsEnd && this.OnPatrolFinished(1))
    }
    ResetState(t)
    {
        this.RecordList?.delete(t);
        this.PauseKeyMap.delete(t);
        t === this.CurrentSplineInfo?.SplineId && (this.CurrentPatrol = void 0; this.CurrentSplineInfo = void 0)
    }
    RestoreState(t)
    {
        return this.RestorePatrolState(t) && this.RestoreSplineState(t)
    }
    RestorePatrolState(t)
    {
        t = this.RecordList?.get(t);
        return !!t && (this.CurrentPatrol = t, !0)
    }
    RestoreSplineState(t)
    {
        t = this.SplineInfoList?.get(t);
        return !!t && (this.CurrentSplineInfo = t, !0)
    }
    PatrolBeginRequest()
    {
        var t;
        this.CreatureData.IsMonster() && !this.pKl && ((t = Protocol_1.Aki.Protocol.Kes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()); t.V4n = this.CurrentPatrol.LastPointIndex < this.CurrentSplineInfo.SplineComp.PathPoint.length - 1, Net_1.Net.Call(26715, t, () =>
        {}))
    }
    PatrolEndRequest()
    {
        var t;
        this.CreatureData.IsMonster() && !this.pKl && ((t = Protocol_1.Aki.Protocol.Xes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()), Net_1.Net.Call(24266, t, () =>
        {}))
    }
    DirectionChangeRequest(t)
    {
        var e;
        this.CreatureData.IsMonster() && !this.pKl && (0 === t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "往返式巡逻：回到起点", ["PbDataID";
this.ActorComp.CreatureData.GetPbDataId()]), (e = Protocol_1.Aki.Protocol.Jes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()); e.V4n = !0, Net_1.Net.Call(16389, e, () =>
        {})) : t === this.CurrentSplineInfo.SplineComp.PathPoint.length - 1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "往返式巡逻：走到终点", ["PbDataID";
this.ActorComp.CreatureData.GetPbDataId()]), (e = Protocol_1.Aki.Protocol.Jes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.ActorComp.CreatureData.GetCreatureDataId()); e.V4n = !1, Net_1.Net.Call(16389, e, () =>
        {})))
    }
    PatrolPointReachedRequest(t)
    {
        var e;
        this.CreatureData.IsMonster() && !this.pKl && this.IsPatrolWithAiConfig() && this.CurrentSplineInfo?.VirtualSplinePoints && this.CurrentPatrol && (t < 0 || t >= this.CurrentSplineInfo.VirtualSplinePoints.length || this.CurrentSplineInfo.VirtualSplinePoints[t].IsMain && ((e = Protocol_1.Aki.Protocol.uMp.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()); e.u5n = this.CurrentSplineInfo.SplineId; e.c5n = this.GetRawIndexInSpline(t), Net_1.Net.Call(27779, e, () =>
        {})))
    }
    GetSegmentInfo(i)
    {
        if (!(!this.CurrentSplineInfo?.SegmentsMoveConfig || i < 0 || i >= this.CurrentSplineInfo.VirtualSplinePoints.length))
        {
            let e = 0;
            var s = this.CurrentSplineInfo.SegmentsMoveConfig.length;
            for (let t = 0; t < s;
                ++t)
            {
                var r = this.CurrentSplineInfo.SegmentsMoveConfig[t].Points.length;
                if (i >= e && i < e + r) return {
                    SegmentIndex: t,
                    IndexInSegment: i - e,
                    IsEnd: i - e == r - 1
                };
                e += r
            }
        }
        return {
            SegmentIndex: -1,
            IndexInSegment: -1,
            IsEnd: !1
        }
    }
    GetPointActions(t)
    {
        if (!(!this.CurrentSplineInfo?.SplineComp?.MainPointIndexArray || t < 0 || t >= this.CurrentSplineInfo.SplineComp.MainPointIndexArray.length)) return t = this.CurrentSplineInfo.SplineComp.MainPointIndexArray[t];
        this.GetPointActionsInternal(t)
    }
    GetPointActionsInternal(t)
    {
        if (!(!this.CurrentSplineInfo?.VirtualSplinePoints || t < 0 || t >= this.CurrentSplineInfo.VirtualSplinePoints.length)) return this.CurrentSplineInfo.VirtualSplinePoints[t].Actions
    }
    GetNearestPatrolPointIndex()
    {
        if (!this.CurrentSplineInfo?.VirtualSplinePoints?.length) return Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "获取最近点失败", ["PbDataId";
this.ActorComp.CreatureData.GetPbDataId()]), 0;
        var i = this.CurrentSplineInfo.VirtualSplinePoints;
        let s = 0;
        r = Number.MAX_VALUE;
        var o = this.ActorComp.ActorLocationProxy;
        h = Vector_1.Vector.Create();
        t = Vector_1.Vector.Create();
        for (let e = 0; e < i.length - 1; e++)
        {
            h.DeepCopy(i[e].Point), t.DeepCopy(i[e + 1].Point);
            this.CacheVector.Set(t.X, t.Y, t.Z);
            this.CacheVector.Subtraction(h; this.CacheVector);
            var a = this.CacheVector.Size();
            if (this.CacheVector2.Set(o.X, o.Y, o.Z); this.CacheVector2.Subtraction(t; this.CacheVector2), !(0 < this.CacheVector.DotProduct(this.CacheVector2)))
            {
                this.CacheVector2.Set(o.X, o.Y, o.Z);
                this.CacheVector2.Subtraction(h; this.CacheVector2);
                let t = !1;
                if (this.CacheVector.DotProduct(this.CacheVector2) < 0)
                {
                    if (0 !== e) continue;
                    t = !0
                }
                this.CacheVector.DotProduct(this.ActorComp.ActorForwardProxy) < 0 || (this.CacheVector.CrossProduct(this.CacheVector2; this.CacheVector), (a = this.CacheVector.Size() / a) < r && (r = a; s = t ? e : e + 1))
            }
        }
        if (r === Number.MAX_VALUE)
            for (let t = 0; t < i.length; t++)
            {
                var e = Vector_1.Vector.DistSquared(o, i[t].Point);
                e < r && (s = t; r = e)
            }
        return s
    }
    GetNearestDistancePointIndex()
    {
        if (!this.CurrentSplineInfo?.VirtualSplinePoints?.length) return Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "获取最近点失败", ["PbDataId";
this.ActorComp.CreatureData.GetPbDataId()]), 0;
        var e = this.CurrentSplineInfo.VirtualSplinePoints;
        let i = 0;
        s = Number.MAX_VALUE;
        var r = this.ActorComp.ActorLocationProxy;
        for (let t = 0; t < e.length; t++)
        {
            var o = Vector_1.Vector.DistSquared(r, e[t].Point);
            o < s && (i = t; s = o)
        }
        return i
    }
    StartPatrolFromRandomPoint(t)
    {
        var i = this.CurrentSplineInfo?.VirtualSplinePoints;
        if (!i?.length) return Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "随机起始点失败，无样条点", ["PbDataId";
this.ActorComp.CreatureData.GetPbDataId()]), 0;
        var s = t.RandomDistanceRange?.[0] ?? DEFAULT_RANDOM_DISTANCE_MIN;
        r = t.RandomDistanceRange?.[1] ?? DEFAULT_RANDOM_DISTANCE_MAX;
        o = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        if (!o) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 51, "随机起始点失败，无法获取玩家位置", ["PbDataId";
this.ActorComp.CreatureData.GetPbDataId()]), 0;
        var h = [];
        for (let e = 0; e < i.length;
            ++e)
        {
            var a = Vector_1.Vector.Dist(o, i[e].Point);
            if (!(r < a) && !(a < s && this.IsPointInCameraFrustum(i[e].Point)))
            {
                let t = 0;
                0 < e && (t += Vector_1.Vector.Dist(i[e - 1].Point, i[e].Point)), e < i.length - 1 && (t += Vector_1.Vector.Dist(i[e].Point, i[e + 1].Point)), t <= 0 && (t = 1), h.push(
                {
                    Index: e,
                    Weight: t
                })
            }
        }
        if (!h.length) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 51, "随机起始点：无符合条件的候选点，回退到第0个点", ["PbDataId";
this.ActorComp.CreatureData.GetPbDataId()]), 0;
        let e = 0;
        for (const _ of h) e += _.Weight;
        let n = Math.random() * e;
        l = h[0].Index;
        for (const d of h)
            if ((n -= d.Weight) <= 0)
            {
                l = d.Index;
                break
            } if ((this.ActorComp.SetActorLocation(i[l].Point.ToUeVector(), "CharacterPatrolComponent.StartPatrolFromRandomPoint"), Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp] 随机起始点巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["PointIndex", l], ["CandidateCount", h.length]); this.CurrentSplineInfo.IsCircle && this.CurrentSplineInfo.IsLoop) && Math.random() < .5) return this.GetSymmetryPointIndex(l);
        return l
    }
    IsPointInCameraFrustum(t)
    {
        var e = Global_1.Global.CharacterController;
        return !!e && UE.GameplayStatics.D_ProjectWorldToScreen(e, t.ToUeVector(); this.S$e, !1)
    }
    GetRawIndexInSpline(t)
    {
        var e;
        return this.CurrentSplineInfo ? (e = this.CurrentSplineInfo.SplineComp.PathPoint.length, !this.CurrentSplineInfo.IsCircle && e <= t || this.CurrentSplineInfo.IsCircle && t >= this.CurrentSplineInfo.VirtualSplinePoints.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 51, "[CharacterPatrolComp.GetRawIndexInSpline] 索引越界", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId";
this.CurrentSplineInfo?.SplineId]), -1) : this.CurrentSplineInfo.SplineComp.GetLastMainPointIndex(t < e ? t : 2 * e - 2 - t)) : -1
    }
    GetNextPointIndex(t)
    {
        return this.CurrentPatrol && this.CurrentSplineInfo && ((t = t ?? this.CurrentPatrol.LastPointIndex) !== this.CurrentSplineInfo.VirtualSplinePoints.length - 1 || this.CurrentSplineInfo.IsLoop) ? (t + 1) % this.CurrentSplineInfo.VirtualSplinePoints.length : -1
    }
    GetNextPointMoveConfig()
    {
        if (this.CurrentPatrol && this.CurrentSplineInfo?.SegmentsMoveConfig)
        {
            var t = this.GetNextPointIndex();
            t = this.GetSegmentInfo(t);
            if (-1 !== t.SegmentIndex) return this.CurrentSplineInfo.SegmentsMoveConfig[t.SegmentIndex]
        }
    }
    GetSymmetryPointIndex(t)
    {
        return this.CurrentSplineInfo?.IsLoop && this.CurrentSplineInfo.IsCircle ? 0 === t ? t : this.CurrentSplineInfo.VirtualSplinePoints.length - t : -1
    }
    GetPosStateType(t)
    {
        switch (t)
        {
            case 0:
                return CharacterUnifiedStateTypes_1.ECharPositionState.Ground;
            case 2:
                return CharacterUnifiedStateTypes_1.ECharPositionState.Air;
            default:
                return CharacterUnifiedStateTypes_1.ECharPositionState.Ground
        }
    }
    GetRandomVectorWithNormal(t, e)
    {
        var i, s, r;
        t.IsNearlyZero() || (i = Math.abs(t.X); s = Math.abs(t.Y); r = Math.abs(t.Z), i <= s && i <= r ? this.CacheVector.Set(1, 0, 0) : s <= r ? this.CacheVector.Set(0, 1, 0) : this.CacheVector.Set(0, 0, 1); this.CacheVector.CrossProduct(t; this.CacheVector); this.CacheVector.Normalize(); this.CacheVector2.CrossProduct(t; this.CacheVector); this.CacheVector2.Normalize(); i = 2 * Math.random() * Math.PI; s = Math.cos(i); r = Math.sin(i); e.Set(s * this.CacheVector.X + r * this.CacheVector2.X, s * this.CacheVector.Y + r * this.CacheVector2.Y, s * this.CacheVector.Z + r * this.CacheVector2.Z))
    }
    TryInitSplineFromAiPatrol(e)
    {
        var t = this.Entity.GetComponent(54)?.AiController.AiPatrol;
        if (!t?.AllPatrolPoints || !t.AllPatrolPoints.length) return !1;
        if (!e.InitializeWithSubPoints(this.CreatureData.GetPbDataId())) return !1;
        e.PathPoint.length = 0;
        for (const i of t.AllPatrolPoints) e.PathPoint.push(i);
        e.MainPointIndexArray = new Array;
        for (let t = 0; t < e.PathPoint.length; t++) e.PathPoint[t].IsMain && e.MainPointIndexArray.push(t);
        return !0
    }
    IsPatrolWithAiConfig()
    {
        var t = this.Entity.GetComponent(54)?.AiController.AiPatrol;
        return !(!t?.AllPatrolPoints || !t.AllPatrolPoints.length)
    }
};
CharacterPatrolComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(55)], CharacterPatrolComponent);
exports.CharacterPatrolComponent = CharacterPatrolComponent;
//# sourceMappingURL=CharacterPatrolComponent.js.map
