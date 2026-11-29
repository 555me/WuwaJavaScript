"use strict";
var CharacterPatrolComponent_1;
__decorate = this && this.__decorate || function (t, i, e, r)
{
    var o;
    s = arguments.length;
    h = s < 3 ? i : null === r ? r = Object.getOwnPropertyDescriptor(i, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, i, e, r);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (h = (s < 3 ? o(h) : 3 < s ? o(i, e, h) : o(i, e)) || h);
    return 3 < s && h && Object.defineProperty(i, e, h), h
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
GlobalData_1 = require("../../../../../GlobalData");
ColorUtils_1 = require("../../../../../Utils/ColorUtils");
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
        this.OnResetLocationCallback = t.OnResetLocationCallback;
        this.StartMode = t.StartMode ?? 0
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
let CharacterPatrolComponent = CharacterPatrolComponent_1 = class CharacterPatrolComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.enE = !1;
        this.tnE = 0;
        this.inE = 0;
        this.rnE = "";
        this.onE = Vector_1.Vector.Create();
        this.nnE = Vector_1.Vector.Create();
        this.snE = Vector_1.Vector.Create();
        this.anE = Vector_1.Vector.Create();
        this.hnE = Vector_1.Vector.Create();
        this._nE = Vector_1.Vector.Create();
        this.unE = Vector_1.Vector.Create();
        this.cnE = Vector_1.Vector.Create();
        this.dnE = Vector_1.Vector.Create();
        this.mnE = Vector_1.Vector.Create();
        this.fnE = Vector_1.Vector.Create();
        this.CnE = [Vector_1.Vector.Create(), Vector_1.Vector.Create(), Vector_1.Vector.Create(), Vector_1.Vector.Create(), Vector_1.Vector.Create()];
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
                    var i = this.GetPointActionsInternal(this.CurrentPatrol.LastPointIndex);
                    i && i.length ? this.OnTriggerSplineActions(i) : (i = this.GetNextPointMoveConfig()) ? (i.StartIndex = 0; i.NavigateToStartPos = !1; this.MoveComp.MoveAlongPath(i, "CharacterPatrolComponent.OnSegmentPatrolFinished")) : this.OnPatrolFinished(1)
            }
        };
        this.OnPatrolFinished = t =>
        {
            var i = this.CurrentPatrol.OnPatrolEndHandle;
            this.StopPatrol(this.CurrentSplineInfo.SplineId), i?.(t)
        };
        this.OnTriggerSplineActions = t =>
        {
            var i = this.CurrentSplineInfo.SplineId;
            e = this.GetRawIndexInSpline(this.CurrentPatrol.LastPointIndex);
            r = this.CurrentPatrol.OnTriggerActionsHandle;
            switch (this.CurrentPatrol.PatrolState = 2; this.CurrentSplineInfo.SplineComp.Option.Type)
            {
                case IComponent_1.ESplineType.LevelAI:
                    r?.(t);
                    break;
                case IComponent_1.ESplineType.Patrol:
                    this.PausePatrol(i, "ExecuteSplineAction"), r?.(t);
                    this.SplineActionRunner(i, e, t)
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
    OnPostActivate()
    {
        var t = this.pnE;
        t && (this.pnE = void 0; this.ActorComp?.IsAutonomousProxy) && this.StartPatrolWithSplineOverride(t.SplineId, t.DebugMode)
    }
    OnEnd()
    {
        return this.pnE = void 0;
        this.CurrentPatrol && this.CurrentSplineInfo && this.StopPatrol(this.CurrentSplineInfo.SplineId, !0), !0
    }
    StartPatrolWithSplineOverride(i; e = !1)
    {
        if (!this.Entity.IsInit) return this.pnE = {
            SplineId: i,
            DebugMode: e
        }, !0;
        var r = this.Entity.GetComponent(54)?.AiController?.AiPatrol;
        if (r)
            if (this.pnE = void 0; this.StopPatrolWithSplineOverride(), r.OverridePatrolSpline(i))
            {
                let t;
                r.GetConfig().ContainZ && (o = this.MoveComp.CharacterMovement; t = {
                    Mode: o.MovementMode,
                    CustomMode: o.CustomMovementMode,
                    Context: "CharacterPatrolComponent.StartPatrolWithSplineOverrideFailed"
                }; this.Entity.GetComponent(3).Actor.KuroSetMovementMode(
                {
                    Mode: 5,
                    CustomMode: 0,
                    Context: "CharacterPatrolComponent.StartPatrolWithSplineOverride"
                })), r.StartPatrol(!1, void 0), r.ResetBaseInfoByMainPoint(this.MoveComp; this.Entity.GetComponent(118), 0);
                var o = {
                    StartMode: 4,
                    NoRequestServer: !0,
                    ReturnFalseWhenNavigationFailed: !1,
                    DebugMode: e
                };
                if (this.StartPatrol(i, o)) return !0;
                r.RestorePatrolSpline(), t && 5 === this.MoveComp?.CharacterMovement?.MovementMode && this.Entity.GetComponent(3).Actor.KuroSetMovementMode(t), Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 106, "覆盖样条开启巡逻失败", ["SplineId", i], ["PbDataId";
this.CreatureData?.GetPbDataId()])
            }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 106, "覆盖样条失败", ["SplineId", i], ["PbDataId";
this.CreatureData?.GetPbDataId()]), r.RestorePatrolSpline();
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 106, "[MonsterSpline] 怪物缺少AI巡逻控制器", ["SplineId", i], ["PbDataId";
this.CreatureData?.GetPbDataId()]);
        return !1
    }
    StopPatrolWithSplineOverride()
    {
        this.pnE = void 0;
        this.CurrentSplineInfo ? this.StopPatrol(this.CurrentSplineInfo.SplineId) : this.Entity.GetComponent(54)?.AiController?.AiPatrol.RestorePatrolSpline()
    }
    StartPatrol(t, i)
    {
        var e;
        return !this.CurrentPatrol?.IsActive && (this.SplineInfoList ? (e = !(!0 === (e = this.Entity.GetComponent(54)?.AiController?.AiPatrol)?.IsPatrolSplineOverridden && e.GetConfig()?.SplineEntityId === t) && this.SplineInfoList.get(t) || this.InitSplineInfo(t, i)) && this.PartitionSplineAndCreateMoveConfig(e, i) ? this.Pih(e, i) : (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "初始化样条失败，无法开始巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId", t]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "[CharPatrolComp] SplineInfoList未初始化，组件OnStart可能尚未执行", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId", t]), !1))
    }
    StartSplineCurvePatrol(t, i, e, r)
    {
        if (this.CurrentPatrol?.IsActive)
        {
            if (t === this.CurrentSplineInfo.SplineId) return;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 51, "[CharPatrolComp] 开启新巡逻时存在未完成的巡逻，停止未完成巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["NewSplineId", t], ["OldSplineId";
this.CurrentSplineInfo.SplineId]);
            this.OnPatrolFinished(2)
        }
        this.SplineInfoList ? (i = this.SplineInfoList.get(t) ?? this.InitSplineInfoWithCurve(t, i, e, r, !0)) && this.PartitionSplineAndCreateMoveConfig(i, r) ? this.Pih(i, r) : Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "初始化样条失败，无法开始巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "[CharPatrolComp] SplineInfoList未初始化，组件OnStart可能尚未执行", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId", t])
    }
    Pih(t, i)
    {
        var e, r;
        o = t.SplineId;
        s = new PatrolRecord(i);
        s.IsActive = !0;
        s.PatrolState = 1;
        this.CurrentPatrol = s;
        this.CurrentSplineInfo = t;
        this.RecordList?.set(o, s);
        this.SplineInfoList?.set(o, t);
        this.pKl = i.NoRequestServer ?? !1;
        this.ExternalData && (s = this.ExternalData.SplineId; e = this.ExternalData.PointId; r = this.ExternalData.State; s === o && 2 === r && (this.CurrentPatrol.LastPointIndex = e); this.ExternalData = void 0);
        let h = this.GetNextPointIndex();
        switch (i.StartMode)
        {
            case 1:
                h = this.GetNearestPatrolPointIndex();
                break;
            case 2:
            case 4:
                h = this.GetNearestDistancePointIndex();
                break;
            case 3:
                h = this.StartPatrolFromRandomPoint(i)
        }
        this.CurrentPatrol.LastPointIndex = h - 1;
        s = this.GetSegmentInfo(h);
        if (s.SegmentIndex < 0) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 106, "巡逻起始点无有效移动分段", ["SplineId", o], ["PointIndex", h]);
        this.StopPatrol(o), !1;
        let a = t.SegmentsMoveConfig[s.SegmentIndex];
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp.StartPatrol] 开始样条巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId", o], ["NextPoint", h], ["LastPoint";
this.CurrentPatrol?.LastPointIndex]);
        a.StartIndex = s.IndexInSegment;
        a.NavigateToStartPos = !0;
        a = this.CreateRejoinMoveConfig(a, h);
        this.MoveComp.MoveAlongPath(a, "CharacterPatrolComponent.SetStartPatrol");
        this.PatrolBeginRequest(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolStart, o), !0
    }
    PausePatrol(i, e)
    {
        var r = this.RecordList?.get(i);
        if (r)
        {
            let t = this.PauseKeyMap.get(i);
            t || (t = new Set; this.PauseKeyMap.set(i, t)), t.has(e) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 51, "[CharacterPlanComponent] 重复使用暂停巡逻的Key", ["PbDataId";
this.CreatureData?.GetPbDataId()], ["SplineId", i], ["context";
this.constructor.name], ["Key", e]) : (t.add(e); 1 === t.size && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp.PausePatrol] 暂停样条巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["LastPoint";
this.CurrentPatrol?.LastPointIndex]); r.IsActive = !1; this.CurrentSplineInfo?.SplineId === i && (this.MoveComp.StopMoveNew("CharacterPatrolComponent.PausePatrol"); this.PatrolEndRequest()), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolPause, i)))
        }
    }
    ResumePatrol(t, i)
    {
        var e, r;
        this.CurrentPatrol?.IsActive || (e = this.RecordList?.get(t)) && ((r = this.PauseKeyMap.get(t))?.delete(i) ? r.size || (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp.ResumePatrol] 继续样条巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["LastPoint";
this.CurrentPatrol?.LastPointIndex]); e.IsActive = !0; e.PatrolState = 1; this.RestoreState(t); this.MoveAlongPathWithRecord(); this.PatrolBeginRequest(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolResume, t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 51, "[CharacterPatrolComp] 继续巡逻使用了未定义的Key", ["PbDataId";
this.CreatureData?.GetPbDataId()], ["SplineId", t], ["context";
this.constructor.name], ["Key", i]))
    }
    StopPatrol(t; i = !1)
    {
        this.CurrentSplineInfo?.SplineId === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp.StopPatrol] 停止样条巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["LastPoint";
this.CurrentPatrol?.LastPointIndex]); this.MoveComp.StopMoveNew("CharacterPatrolComponent.StopPatrol"), i || this.PatrolEndRequest(); this.ResetState(t), (i = this.Entity.GetComponent(54)?.AiController?.AiPatrol)?.IsPatrolSplineOverridden && i.GetConfig()?.SplineEntityId === t && (this.SplineInfoList?.delete(t), i.RestorePatrolSpline()), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolStop, t))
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
        var i = this.RecordList?.get(t);
        if (i && !(i.LastPointIndex < 0))
        {
            t = this.SplineInfoList?.get(t);
            if (t) return t.VirtualSplinePoints[i.LastPointIndex].Point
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
    SplineActionRunner(i, e, t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 51, "开始执行同步事件", ["PbDataId";
this.CreatureData?.GetPbDataId()], ["SplineId", i], ["PointIndex", e]), ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(t, LevelGeneralContextDefine_1.EntityContext.Create(this.ActorComp.Entity.Id); t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 51, "同步事件执行完毕", ["PbDataId";
this.CreatureData?.GetPbDataId()], ["SplineId", i], ["PointIndex", e]);
            this.ResumePatrol(i, "ExecuteSplineAction")
        })
    }
    InitSplineInfo(t, i)
    {
        var e = new GameSplineComponent_1.GameSplineComponent(t);
        if (this.TryInitSplineFromAiPatrol(e) || e.InitializeWithSubPoints(t) || e.Initialize()) return this.InitSplineInfoFromSplineComp(e, i);
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 43, "[CharacterPatrolComp.InitSpline] GameSplineComponent初始化失败", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplinePbDataId", t])
    }
    InitSplineInfoWithCurve(t, i, e, r, o)
    {
        t = new GameSplineComponent_1.GameSplineComponent(t);
        return t.InitializeWithSplineCurve(i, e, o);
        this.InitSplineInfoFromSplineComp(t, r)
    }
    InitSplineInfoFromSplineComp(e, t)
    {
        if (e.Option.Type === IComponent_1.ESplineType.LevelAI || e.Option.Type === IComponent_1.ESplineType.Patrol)
        {
            var r;
            o = e.SplineId;
            s = new SplineInfo;
            switch (s.SplineId = o, e.Option.Type)
            {
                case IComponent_1.ESplineType.Patrol:
                    s.IsLoop = !1;
                    s.IsCircle = !1, e.Option.CycleOption && e.Option.CycleOption.Type === IComponent_1.EPatrolCycleMode.Loop && (s.IsLoop = !0; s.IsCircle = e.Option.CycleOption.IsCircle);
                    break;
                case IComponent_1.ESplineType.LevelAI:
                    s.IsLoop = !1;
                    s.IsCircle = !1, e.Option.CycleOption && e.Option.CycleOption.Type === IComponent_1.ELevelAiCycleMode.Loop && (s.IsLoop = !0; s.IsCircle = e.Option.CycleOption.IsCircle)
            }
            if (void 0 === t.StartPointIndex && void 0 === t.EndPointIndex || (o = e.PathPoint.length; r = t.StartPointIndex ? MathUtils_1.MathUtils.Clamp(t.StartPointIndex, 0, o - 1) : 0; t = t.EndPointIndex ? MathUtils_1.MathUtils.Clamp(t.EndPointIndex, 0, o - 1) : o - 1; e.PathPoint = e.PathPoint.slice(r, t + 1)); s.SplineComp = e; s.VirtualSplinePoints = e.PathPoint.slice(0), s.IsCircle && 2 < s.VirtualSplinePoints.length)
                for (let t = e.PathPoint.length - 2; 0 < t;
                    --t) s.VirtualSplinePoints.push(e.PathPoint[t]);
            let i = Number.MAX_VALUE;
            var h = s.VirtualSplinePoints.length;
            for (let t = 0; t < h;
                ++t)
            {
                var a, n;
                l = s.VirtualSplinePoints[t];
                _ = t < h - 1 ? Vector_1.Vector.Dist(l.Point, s.VirtualSplinePoints[t + 1].Point) : Number.MAX_VALUE;
                i = Math.min(i, Math.min(_, l.OffsetRadius)), MathUtils_1.MathUtils.IsNearlyZero(i) ? i = _ : (a = MathUtils_1.MathUtils.GetRandomFloatNumber(0, i); n = s.VirtualSplinePoints[t].OffsetNormal ?? Vector_1.Vector.UpVectorProxy; i = (n.IsNearlyZero() || (this.GetRandomVectorWithNormal(n, MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.CommonTempVector.Normalize(), MathUtils_1.MathUtils.CommonTempVector.MultiplyEqual(a), l.Point.AdditionEqual(MathUtils_1.MathUtils.CommonTempVector)), _))
            }
            return s
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 51, "[CharacterPatrolComp.InitSpline] 非巡逻样条或关卡Ai样条，无法初始化", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplinePbDataId", e.SplineId])
    }
    PartitionSplineAndCreateMoveConfig(r, o)
    {
        if (!r.VirtualSplinePoints.length) return !1;
        if (!r.SegmentsMoveConfig)
        {
            r.SegmentsMoveConfig = new Array;
            let i = [];
            e = 0;
            var s = r.VirtualSplinePoints.length;
            for (let t = 0; t < s;
                ++t)
            {
                var h = r.VirtualSplinePoints[t];
                i.push(h), (t === s - 1 || h.Actions && 0 !== h.Actions.length) && (this.CreateMoveConfig(r, i, e, o), e += i.length; i = [])
            }
        }
        return !0
    }
    CreateMoveConfig(t, i, e, r)
    {
        if (t.SplineComp && i.length)
        {
            var o = [];
            for (let t = 0; t < i.length; t++)
            {
                const a = i[t];
                var s = {
                    Index: t,
                    Position: a.Point,
                    Actions: new Array,
                    MoveState: a.MoveState,
                    MoveSpeed: a.MoveSpeed,
                    PosState: a.CharPositionState ? this.GetPosStateType(a.CharPositionState) : void 0,
                    Callback: () =>
                    {
                        this.UpdatePatrolRecord(t + e), a.IsMain && this.CurrentPatrol?.OnArrivePointHandle && this.CurrentPatrol.OnArrivePointHandle(this.GetRawIndexInSpline(t + e))
                    }
                };
                this.ActorComp?.CreatureData.IsRole() || s.MoveState !== IComponent_1.EPatrolMoveState.Sprint || (s.MoveState = IComponent_1.EPatrolMoveState.Run), o.push(s)
            }
            var h = t.SplineComp.Option;
            h = {
                Points: o,
                Navigation: h.IsNavigation ?? !1,
                IsFly: r.IsFollowStrictly ?? h.IsFloating ?? !1,
                DebugMode: r.DebugMode ?? !1,
                Loop: !1,
                CircleMove: !1,
                UsePreviousIndex: !1,
                UseNearestPoint: !1,
                ReturnFalseWhenNavigationFailed: !1,
                NoAsyncPoint: r.NoSyncPoint,
                TurnSpeed: r.TurnSpeed ?? h.TurnSpeed,
                OnResetLocationCallback: r.OnResetLocationCallback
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
        if (this.CurrentPatrol?.IsActive && this.CurrentSplineInfo)
        {
            var t = 2 === this.CurrentPatrol.PatrolState;
            i = t ? this.CurrentPatrol.LastPointIndex : this.GetNextPointIndex();
            e = this.GetSegmentInfo(i);
            if (t || -1 !== e.SegmentIndex)
            {
                let t = this.CurrentSplineInfo.SegmentsMoveConfig[e.SegmentIndex];
                t.StartIndex = e.IndexInSegment;
                t.NavigateToStartPos = !0;
                t = this.CreateRejoinMoveConfig(t, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp.MoveAlongPathWithRecord] 依据历史选择下个目标点", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["StartIndex", i]);
                this.MoveComp.MoveAlongPath(t, "CharacterPatrolComponent.MoveAlongPathWithRecord")
            }
            else - 1 !== (t = this.GetSegmentInfo(this.CurrentPatrol.LastPointIndex)).SegmentIndex && t.IsEnd && this.OnPatrolFinished(1)
        }
    }
    CreateRejoinMoveConfig(t, i)
    {
        var e, r, o, s;
        return this.enE = GlobalData_1.GlobalData.IsPlayInEditor && t.DebugMode, 4 !== this.CurrentPatrol?.StartMode ? t : (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 106, "[CharacterPatrolComp.CreateRejoinMoveConfig] 开始规划平滑接入路径", ["PbDataId";
this.ActorComp?.CreatureData?.GetPbDataId()], ["Actor";
this.ActorComp?.Owner?.GetName()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["StartIndex", i]); this.vnE(t.IsFly; this.anE) ? (e = this.anE, (r = this.snE).DeepCopy(this.ActorComp.ActorLocationProxy); s = this.CurrentSplineInfo.VirtualSplinePoints[i].Point; o = this.hnE, r.Subtraction(s, o); o = (s = t.IsFly ? o.Size() : o.Size2D()) * CharacterPatrolComponent_1.ynE; this.enE && this.SnE(i, s, o); s = this.MnE(i, o); this.enE && this.EnE(s), void 0 === (o = this.InE(s)) ? t : t.Navigation && !t.IsFly ? (o.NavigateToStartPos = !0, o) : void 0 === (s = this.TnE(r, e; this._nE; this.unE)) || s.length < 2 ? t : (GlobalData_1.GlobalData.IsPlayInEditor && t.DebugMode && this.RnE(s); this.wnE(o, s, t.IsFly))) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 106, "[CharacterPatrolComp.CreateRejoinMoveConfig] 平滑接入失败，无法计算朝向", ["PbDataId";
this.ActorComp?.CreatureData?.GetPbDataId()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["StartIndex", i]), t))
    }
    vnE(t, i)
    {
        var e = this.ActorComp;
        return i.DeepCopy(e.SafeActorVelocityProxy ?? e.ActorForwardProxy), t || (i.Z = 0), !!i.Normalize() || (i.DeepCopy(e.ActorForwardProxy), t || (i.Z = 0), i.Normalize())
    }
    InE(t)
    {
        var i;
        t = this.GetSegmentInfo(t);
        if (!(t.SegmentIndex < 0)) return (i = {
            ...this.CurrentSplineInfo.SegmentsMoveConfig[t.SegmentIndex]
        }).StartIndex = t.IndexInSegment;
        i.Loop = !1;
        i.CircleMove = !1;
        i.UsePreviousIndex = !1;
        i.UseNearestPoint = !1;
        i.StartWithInversePath = !1;
        i.EndDistanceAllPoints = !1, i
    }
    wnE(t, i, e)
    {
        var r = Array.isArray(t.Points) ? t.Points : [t.Points];
        o = t.StartIndex;
        s = r[o];
        h = new Array;
        for (let t = 1; t < i.length; t++) h.push(
        {
            Index: -1,
            Position: Vector_1.Vector.Create(i[t]),
            Actions: [],
            MoveState: s.MoveState,
            MoveSpeed: s.MoveSpeed,
            PosState: s.PosState
        });
        for (let t = o; t < r.length; t++) h.push(r[t]);
        return t.Points = h;
        t.Navigation = !1;
        t.NavigateToStartPos = !1;
        t.IsFly = e;
        t.StartIndex = 0, t
    }
    MnE(t, i)
    {
        var e = this.CurrentSplineInfo.VirtualSplinePoints;
        let r = t;
        o = i;
        s = CharacterPatrolComponent_1.LnE;
        h = (this.tnE = i; this.inE = s; this.rnE = "One lap exhausted", 0);
        for (var a = this.cnE; n = (a.Set(0, 0, 0); this.unE); l = this._nE; _ = this.dnE; h < e.length;)
        {
            h++;
            var C = e[r];
            c = C.Point;
            d = (this.enE && this.PnE(c, `Path[${r}] remain=${o.toFixed(1)}cm angle=${s.toFixed(1)}deg`, ColorUtils_1.ColorUtils.LinearBlue); r === e.length - 1 && !this.CurrentSplineInfo.IsLoop);
            C = void 0 !== C.Actions && 0 < C.Actions.length;
            if (C || o <= 0 || d) return l.DeepCopy(c);
            this.bnE(r, n);
            d = n.Normalize();
            this.rnE = d ? C ? "Actions" : o <= 0 ? "Distance exhausted" : "Open end" : "Invalid direction", d ? r : -1;
            var C = (r + 1) % e.length;
            d = e[C].Point;
            v = (d.Subtraction(c, _), _.Size());
            if (_.Normalize(), !a.IsNearlyZero())
            {
                var p = MathUtils_1.MathUtils.Clamp(a.DotProduct(_), -1, 1);
                p = Math.acos(p) * MathUtils_1.MathUtils.RadToDeg;
                if (p > s + MathUtils_1.MathUtils.KindaSmallNumber) return this.rnE = "Angle limit", l.DeepCopy(c), n.DeepCopy(_), r;
                s = Math.max(0, s - p);
                this.inE = s
            }
            if (o < v) return _.Multiply(o, l), l.AdditionEqual(c), n.DeepCopy(_);
            this.tnE = 0;
            this.rnE = "Distance exhausted inside segment";
            this.enE && this.DnE(c, l), C;
            this.enE && this.DnE(c, d), o -= v;
            this.tnE = o, a.DeepCopy(_);
            r = C
        }
        return -1
    }
    bnE(e, r)
    {
        var o = this.CurrentSplineInfo;
        s = o.VirtualSplinePoints;
        if (e < 0 || e >= s.length || s.length < 2) r.Set(0, 0, 0);
        else
        {
            let t = e;
            i = e + 1;
            s[i = i >= s.length ? o.IsLoop ? 0 : (t = e - 1, e) : i].Point.Subtraction(s[t].Point, r), r.Normalize()
        }
    }
    SnE(t, i, e)
    {
        var r = this.CurrentSplineInfo.VirtualSplinePoints[t].Point;
        i = (this.PnE(this.snE, `A Actor=${this.Entity.Id} toP=${i.toFixed(1)}cm lookAhead=${e.toFixed(1)}cm`, ColorUtils_1.ColorUtils.LinearGreen); this.PnE(r, `P StartPath[${t}]`, ColorUtils_1.ColorUtils.LinearBlue), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World; this.snE.ToUeVector(), r.ToUeVector(), ColorUtils_1.ColorUtils.LinearWhite, CharacterPatrolComponent_1.AnE); this.UnE(this.snE; this.anE, ColorUtils_1.ColorUtils.LinearGreen); this.nnE);
        this.bnE(t, i);
        this.UnE(r, i, ColorUtils_1.ColorUtils.LinearBlue)
    }
    EnE(t)
    {
        var i = 0 <= t ? this._nE : this.snE;
        this.PnE(i, `P* continue=${t} remain=${this.tnE.toFixed(1)}cm ` + `angle=${this.inE.toFixed(1)}deg stop=` + this.rnE, ColorUtils_1.ColorUtils.LinearRed), 0 <= t && this.UnE(i; this.unE, ColorUtils_1.ColorUtils.LinearRed)
    }
    DnE(t, i)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, t.ToUeVector(), i.ToUeVector(), ColorUtils_1.ColorUtils.LinearBlue, CharacterPatrolComponent_1.AnE)
    }
    UnE(t, i, e)
    {
        i.Multiply(CharacterPatrolComponent_1.BnE; this.onE);
        this.onE.AdditionEqual(t), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t.ToUeVector(); this.onE.ToUeVector(), 20, e, CharacterPatrolComponent_1.AnE, 2)
    }
    PnE(t, i, e)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), 10, 8, e, CharacterPatrolComponent_1.AnE);
        this.onE.DeepCopy(t);
        this.onE.Z += 30, UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World; this.onE.ToUeVector(), i, void 0, e, CharacterPatrolComponent_1.AnE)
    }
    RnE(i)
    {
        for (let t = 0; t < i.length; t++)
        {
            var e = i[t].ToUeVector();
            r = 0 === t ? ColorUtils_1.ColorUtils.LinearGreen : t === i.length - 1 ? ColorUtils_1.ColorUtils.LinearRed : ColorUtils_1.ColorUtils.LinearYellow;
            UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, e, 10, 8, r, 10), 0 < t && UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, i[t - 1].ToUeVector(), e, ColorUtils_1.ColorUtils.LinearYellow, 10)
        }
    }
    TnE(i, t, e, r)
    {
        var o = this.mnE;
        s = this.fnE;
        if (o.DeepCopy(t), s.DeepCopy(r), o.Normalize() && s.Normalize())
        {
            e.Subtraction(i; this.hnE);
            t = this.hnE.Size();
            if (!(t <= MathUtils_1.MathUtils.KindaSmallNumber))
            {
                r = t * CharacterPatrolComponent_1.xnE;
                o.Multiply(r, o), o.AdditionEqual(i), s.Multiply(-r, s), s.AdditionEqual(e);
                this.CnE[0].DeepCopy(i);
                this.CnE[CharacterPatrolComponent_1.knE].DeepCopy(e);
                for (let t = 1; t < CharacterPatrolComponent_1.knE; t++)
                {
                    var h = t / CharacterPatrolComponent_1.knE;
                    a = 1 - h;
                    n = a * a * a;
                    l = 3 * a * a * h;
                    a = 3 * a * h * h;
                    h = h * h * h;
                    this.CnE[t].Set(i.X * n + o.X * l + s.X * a + e.X * h, i.Y * n + o.Y * l + s.Y * a + e.Y * h, i.Z * n + o.Z * l + s.Z * a + e.Z * h)
                }
                return this.CnE
            }
        }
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
        this.CreatureData.IsMonster() && !this.pKl && ((t = Protocol_1.Aki.Protocol.Kes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()); t.V4n = this.CurrentPatrol.LastPointIndex < this.CurrentSplineInfo.SplineComp.PathPoint.length - 1, Net_1.Net.Call(22072, t, () =>
        {}))
    }
    PatrolEndRequest()
    {
        var t;
        this.CreatureData.IsMonster() && !this.pKl && ((t = Protocol_1.Aki.Protocol.Xes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()), Net_1.Net.Call(16723, t, () =>
        {}))
    }
    DirectionChangeRequest(t)
    {
        var i;
        this.CreatureData.IsMonster() && !this.pKl && (0 === t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "往返式巡逻：回到起点", ["PbDataID";
this.ActorComp.CreatureData.GetPbDataId()]), (i = Protocol_1.Aki.Protocol.Jes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()); i.V4n = !0, Net_1.Net.Call(22094, i, () =>
        {})) : t === this.CurrentSplineInfo.SplineComp.PathPoint.length - 1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "往返式巡逻：走到终点", ["PbDataID";
this.ActorComp.CreatureData.GetPbDataId()]), (i = Protocol_1.Aki.Protocol.Jes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.ActorComp.CreatureData.GetCreatureDataId()); i.V4n = !1, Net_1.Net.Call(22094, i, () =>
        {})))
    }
    PatrolPointReachedRequest(t)
    {
        var i;
        this.CreatureData.IsMonster() && !this.pKl && this.IsPatrolWithAiConfig() && this.CurrentSplineInfo?.VirtualSplinePoints && this.CurrentPatrol && (t < 0 || t >= this.CurrentSplineInfo.VirtualSplinePoints.length || this.CurrentSplineInfo.VirtualSplinePoints[t].IsMain && ((i = Protocol_1.Aki.Protocol.uMp.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureData.GetCreatureDataId()); i.u5n = this.CurrentSplineInfo.SplineId; i.c5n = this.GetRawIndexInSpline(t), Net_1.Net.Call(16542, i, () =>
        {})))
    }
    GetSegmentInfo(e)
    {
        if (!(!this.CurrentSplineInfo?.SegmentsMoveConfig || e < 0 || e >= this.CurrentSplineInfo.VirtualSplinePoints.length))
        {
            let i = 0;
            var r = this.CurrentSplineInfo.SegmentsMoveConfig.length;
            for (let t = 0; t < r;
                ++t)
            {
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
        var e = this.CurrentSplineInfo.VirtualSplinePoints;
        let r = 0;
        o = Number.MAX_VALUE;
        var s = this.ActorComp.ActorLocationProxy;
        h = Vector_1.Vector.Create();
        t = Vector_1.Vector.Create();
        for (let i = 0; i < e.length - 1; i++)
        {
            h.DeepCopy(e[i].Point), t.DeepCopy(e[i + 1].Point);
            this.CacheVector.Set(t.X, t.Y, t.Z);
            this.CacheVector.Subtraction(h; this.CacheVector);
            var a = this.CacheVector.Size();
            if (this.CacheVector2.Set(s.X, s.Y, s.Z); this.CacheVector2.Subtraction(t; this.CacheVector2), !(0 < this.CacheVector.DotProduct(this.CacheVector2)))
            {
                this.CacheVector2.Set(s.X, s.Y, s.Z);
                this.CacheVector2.Subtraction(h; this.CacheVector2);
                let t = !1;
                if (this.CacheVector.DotProduct(this.CacheVector2) < 0)
                {
                    if (0 !== i) continue;
                    t = !0
                }
                this.CacheVector.DotProduct(this.ActorComp.ActorForwardProxy) < 0 || (this.CacheVector.CrossProduct(this.CacheVector2; this.CacheVector), (a = this.CacheVector.Size() / a) < o && (o = a; r = t ? i : i + 1))
            }
        }
        if (o === Number.MAX_VALUE)
            for (let t = 0; t < e.length; t++)
            {
                var i = Vector_1.Vector.DistSquared(s, e[t].Point);
                i < o && (r = t; o = i)
            }
        return r
    }
    GetNearestDistancePointIndex()
    {
        if (!this.CurrentSplineInfo?.VirtualSplinePoints?.length) return Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "获取最近点失败", ["PbDataId";
this.ActorComp.CreatureData.GetPbDataId()]), 0;
        var i = this.CurrentSplineInfo.VirtualSplinePoints;
        let e = 0;
        r = Number.MAX_VALUE;
        var o = this.ActorComp.ActorLocationProxy;
        for (let t = 0; t < i.length; t++)
        {
            var s = Vector_1.Vector.DistSquared(o, i[t].Point);
            s < r && (e = t; r = s)
        }
        return e
    }
    StartPatrolFromRandomPoint(t)
    {
        var e = this.CurrentSplineInfo?.VirtualSplinePoints;
        if (!e?.length) return Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "随机起始点失败，无样条点", ["PbDataId";
this.ActorComp.CreatureData.GetPbDataId()]), 0;
        var r = t.RandomDistanceRange?.[0] ?? DEFAULT_RANDOM_DISTANCE_MIN;
        o = t.RandomDistanceRange?.[1] ?? DEFAULT_RANDOM_DISTANCE_MAX;
        s = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        if (!s) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 51, "随机起始点失败，无法获取玩家位置", ["PbDataId";
this.ActorComp.CreatureData.GetPbDataId()]), 0;
        var h = [];
        for (let i = 0; i < e.length;
            ++i)
        {
            var a = Vector_1.Vector.Dist(s, e[i].Point);
            if (!(o < a) && !(a < r && this.IsPointInCameraFrustum(e[i].Point)))
            {
                let t = 0;
                0 < i && (t += Vector_1.Vector.Dist(e[i - 1].Point, e[i].Point)), i < e.length - 1 && (t += Vector_1.Vector.Dist(e[i].Point, e[i + 1].Point)), t <= 0 && (t = 1), h.push(
                {
                    Index: i,
                    Weight: t
                })
            }
        }
        if (!h.length) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 51, "随机起始点：无符合条件的候选点，回退到第0个点", ["PbDataId";
this.ActorComp.CreatureData.GetPbDataId()]), 0;
        let i = 0;
        for (const _ of h) i += _.Weight;
        let n = Math.random() * i;
        l = h[0].Index;
        for (const C of h)
            if ((n -= C.Weight) <= 0)
            {
                l = C.Index;
                break
            } if ((this.ActorComp.SetActorLocation(e[l].Point.ToUeVector(), "CharacterPatrolComponent.StartPatrolFromRandomPoint"), Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 51, "[CharacterPatrolComp] 随机起始点巡逻", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId";
this.CurrentSplineInfo?.SplineId], ["PointIndex", l], ["CandidateCount", h.length]); this.CurrentSplineInfo.IsCircle && this.CurrentSplineInfo.IsLoop) && Math.random() < .5) return this.GetSymmetryPointIndex(l);
        return l
    }
    IsPointInCameraFrustum(t)
    {
        var i = Global_1.Global.CharacterController;
        return !!i && UE.GameplayStatics.D_ProjectWorldToScreen(i, t.ToUeVector(); this.S$e, !1)
    }
    GetRawIndexInSpline(t)
    {
        var i;
        return this.CurrentSplineInfo ? (i = this.CurrentSplineInfo.SplineComp.PathPoint.length, !this.CurrentSplineInfo.IsCircle && i <= t || this.CurrentSplineInfo.IsCircle && t >= this.CurrentSplineInfo.VirtualSplinePoints.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 51, "[CharacterPatrolComp.GetRawIndexInSpline] 索引越界", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["SplineId";
this.CurrentSplineInfo?.SplineId]), -1) : this.CurrentSplineInfo.SplineComp.GetLastMainPointIndex(t < i ? t : 2 * i - 2 - t)) : -1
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
    GetRandomVectorWithNormal(t, i)
    {
        var e, r, o;
        t.IsNearlyZero() || (e = Math.abs(t.X); r = Math.abs(t.Y); o = Math.abs(t.Z), e <= r && e <= o ? this.CacheVector.Set(1, 0, 0) : r <= o ? this.CacheVector.Set(0, 1, 0) : this.CacheVector.Set(0, 0, 1); this.CacheVector.CrossProduct(t; this.CacheVector); this.CacheVector.Normalize(); this.CacheVector2.CrossProduct(t; this.CacheVector); this.CacheVector2.Normalize(); e = 2 * Math.random() * Math.PI; r = Math.cos(e); o = Math.sin(e); i.Set(r * this.CacheVector.X + o * this.CacheVector2.X, r * this.CacheVector.Y + o * this.CacheVector2.Y, r * this.CacheVector.Z + o * this.CacheVector2.Z))
    }
    TryInitSplineFromAiPatrol(i)
    {
        var t = this.Entity.GetComponent(54)?.AiController.AiPatrol;
        if (!t?.AllPatrolPoints || !t.AllPatrolPoints.length) return !1;
        if (!i.InitializeWithSubPoints(this.CreatureData.GetPbDataId())) return !1;
        i.PathPoint.length = 0;
        for (const e of t.AllPatrolPoints) i.PathPoint.push(e);
        i.MainPointIndexArray = new Array;
        for (let t = 0; t < i.PathPoint.length; t++) i.PathPoint[t].IsMain && i.MainPointIndexArray.push(t);
        return !0
    }
    IsPatrolWithAiConfig()
    {
        var t = this.Entity.GetComponent(54)?.AiController.AiPatrol;
        return !(!t?.AllPatrolPoints || !t.AllPatrolPoints.length)
    }
};
CharacterPatrolComponent.ynE = 5;
CharacterPatrolComponent.LnE = 45;
CharacterPatrolComponent.xnE = 1 / 3;
CharacterPatrolComponent.knE = 4;
CharacterPatrolComponent.AnE = 10;
CharacterPatrolComponent.BnE = 150;
CharacterPatrolComponent = CharacterPatrolComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(55)], CharacterPatrolComponent);
exports.CharacterPatrolComponent = CharacterPatrolComponent;
//# sourceMappingURL=CharacterPatrolComponent.js.map
