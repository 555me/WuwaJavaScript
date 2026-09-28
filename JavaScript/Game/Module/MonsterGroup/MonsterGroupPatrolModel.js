"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MonsterGroupInfo = exports.MonsterPatrolInfo = exports.MonsterGroupPatrolModel = exports.MONSTER_GROUP_PATROL_KEY = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Net_1 = require("../../../Core/Net/Net");
SplineCurve_1 = require("../../../Core/Utils/Curve/SplineCurve");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterUnifiedStateTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
MoveToLocationController_1 = require("../../NewWorld/Character/Common/Component/Move/MoveToLocationController");
ColorUtils_1 = require("../../Utils/ColorUtils");
REPARAM_STEPS = 6;
DEFAULT_TURN_SPEED = 120;
SPLINE_SCALE_TOLERANCE = .01;
CAPTAIN_SPLINE_ANCHOR_MIN_DIRECTION_DOT = .5;
CAPTAIN_SPLINE_ANCHOR_MAX_DISTANCE_RATIO = 2;
CAPTAIN_SPLINE_ANCHOR_DISTANCE_TOLERANCE = 50;
CAPTAIN_SPLINE_ANCHOR_FORWARD_CACHE_DOT = .9999;
FOLLOW_MAX_DELTA_SECONDS = 1;
FOLLOW_POINT_CORRECTION_DISTANCE = 300;
exports.MONSTER_GROUP_PATROL_KEY = "MonsterGroupPatrol";
class MonsterGroupPatrolModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.MonsterEntityInfoMap = new Map;
        this.MonsterGroups = new Map;
        this.mrM = new Map;
        this.By0 = (t, o) =>
        {
            let r = this.mrM.get(t);
            r || (r = new Set; this.mrM.set(t, r)), r.add(o)
        };
        this.zpS = (t, o) =>
        {
            var r = this.mrM.get(t);
            if (r)
            {
                for (const i of r) GameplayTagUtils_1.GameplayTagUtils.IsChildTag(i, o) && r.delete(i);
                0 === r.size && this.mrM.delete(t)
            }
        }
    }
    OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupAiSyncTagAdded; this.By0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupAiSyncTagRemoved; this.zpS), !0
    }
    OnClear()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGroupAiSyncTagAdded; this.By0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGroupAiSyncTagRemoved; this.zpS);
        this.mrM.clear();
        for (const t of this.MonsterGroups.values()) t.Clear();
        return this.MonsterEntityInfoMap.clear();
        this.MonsterGroups.clear(), !0
    }
    RemoveMonsterGroup(t)
    {
        if (this.MonsterGroups.has(t))
        {
            var o = this.MonsterGroups.get(t);
            for (const r of o.GroupInfo) this.MonsterEntityInfoMap.delete(r[1].EntityId);
            o.Clear();
            this.MonsterGroups.delete(t)
        }
    }
    GetMonsterGroup(t)
    {
        if (this.MonsterGroups.size) return this.MonsterGroups.get(t)
    }
    GetGroupSyncTagIds(t)
    {
        return this.mrM.get(t)
    }
    GetMonsterInfoByEntityId(t)
    {
        return this.MonsterEntityInfoMap.get(t)
    }
    RemoveMemberOnEntityDestroyed(t, o)
    {
        t = this.MonsterGroups.get(t);
        return t ? t.RemoveMemberByEntityId(o) : (this.MonsterEntityInfoMap.delete(o), !1)
    }
    TryAddMonsterToGroup(t, o)
    {
        var r = this.MonsterGroups.get(t);
        if (!r) return !1;
        if (!r.TryAddMonster(o)) return !1;
        for (const e of r.GroupInfo)
        {
            var i = e[1];
            if (i.PbDataId === o)
            {
                this.MonsterEntityInfoMap.set(i.EntityId, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGeneratedMonsterPatrolGroup, t);
                break
            }
        }
        return !0
    }
    CreateGroup(t, o, r)
    {
        var i = new MonsterGroupInfo(t);
        if (i.OnMemberRemoved = t =>
            {
                this.MonsterEntityInfoMap.delete(t)
            }, !i.Init(o, r)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 初始化失败，不进行群组游荡"), !1;
        for (const s of i.GroupInfo)
        {
            var e = s[1];
            this.MonsterEntityInfoMap.set(e.EntityId, e)
        }
        return this.MonsterGroups.set(t, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGeneratedMonsterPatrolGroup, t), !0
    }
}
exports.MonsterGroupPatrolModel = MonsterGroupPatrolModel;
class MonsterPatrolInfo
{
    constructor(t, o, r)
    {
        this.PbDataId = 0;
        this.EntityId = 0;
        this.IsCaptain = !1;
        this.PauseLocation = Vector_1.Vector.Create();
        this.PauseDirection = Vector_1.Vector.Create();
        this.RelativeLocation = Vector_1.Vector.Create();
        this.PatrolMoveIgnoreEntityIds = new Set;
        this.Group = void 0;
        this.GetPatrolTargetPosition = () => this.Group?.GetTargetPosition(this) ?? this.PauseLocation;
        this.ActorComp = void 0;
        this.GroupAiComp = void 0;
        this.Tih = 0;
        this.PbDataId = t;
        this.EntityId = o.Entity.Id;
        this.ActorComp = o;
        this.GroupAiComp = this.ActorComp.Entity.GetComponent(349);
        this.Group = r
    }
    get GroupPatrolState()
    {
        return this.Tih
    }
    set GroupPatrolState(t)
    {
        t !== this.Tih && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] ChangeGroupPatrolState", ["PbDataId";
this.ActorComp?.CreatureData?.GetPbDataId()], ["EntityId";
this.ActorComp?.Entity?.Id], ["Old";
this.Lzp(this.Tih)], ["New";
this.Lzp(t)], ["CaptainPbDataId";
this.Group?.CaptainInfo?.PbDataId ?? 0]); this.Tih = t)
    }
    get GroupPatrolRole()
    {
        return this.IsCaptain ? 1 : 0
    }
    ResetRelativeLocation()
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.PbDataId);
        this.RelativeLocation.Set(t?.Transform?.Pos.X ?? 0, t?.Transform?.Pos.Y ?? 0, t?.Transform?.Pos.Z ?? 0)
    }
    SetIsCaptain(t)
    {
        this.GroupAiComp?.StopPatrolMovement("MonsterPatrolInfo.SetIsCaptain");
        this.IsCaptain = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] SetIsCaptain", ["Reason", t], ["PbDataId";
this.ActorComp?.CreatureData?.GetPbDataId()], ["EntityId";
this.ActorComp?.Entity?.Id])
    }
    CalculateRelativeLocation(t, o)
    {
        this.IsCaptain || (MonsterPatrolInfo.Lih.Set(t, o, Vector_1.Vector.OneVectorProxy), MonsterPatrolInfo.Lih.InverseTransformPosition(this.RelativeLocation; this.RelativeLocation); this.RelativeLocation.Z = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 更新相对队长坐标", ["PbDataId";
this.ActorComp?.CreatureData?.GetPbDataId()], ["EntityId";
this.ActorComp?.Entity?.Id], ["RelativeLocation";
this.RelativeLocation]))
    }
    SetPauseLocation(t, o)
    {
        this.PauseLocation.DeepCopy(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 设置暂停锚点", ["PbDataId";
this.ActorComp?.CreatureData?.GetPbDataId()], ["EntityId";
this.ActorComp?.Entity?.Id], ["Context", o], ["PauseLocation", t]), MoveToLocationController_1.MoveToLocationController.DebugDraw && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.PauseLocation.ToUeVector(), 50, 10, ColorUtils_1.ColorUtils.LinearCyan, 5)
    }
    Lzp(t)
    {
        switch (t)
        {
            case 0:
                return "None";
            case 1:
                return "Ready";
            case 2:
                return "Patrol";
            case 3:
                return "StopPatrol";
            default:
                return `Unknown(${t})`
        }
    }
}(exports.MonsterPatrolInfo = MonsterPatrolInfo).Lih = Transform_1.Transform.Create();
class MonsterGroupInfo
{
    constructor(t)
    {
        this.O2l = 0;
        this.wih = -1;
        this.kAl = 0;
        this.GroupInfo = new Map;
        this.xKl = !1;
        this.OnMemberRemoved = void 0;
        this._Dt = 0;
        this.N2l = 0;
        this.Htn = 0;
        this.md = void 0;
        this.$ie = void 0;
        this.I_M = !1;
        this.F2l = !1;
        this.gfS = DEFAULT_TURN_SPEED;
        this.ffS = !1;
        this.CfS = !1;
        this.EnableEcologyAnimBlueprint = !1;
        this.EcologyAnimBlueprint = void 0;
        this.Q20 = 0;
        this.WatchdogMixedStateThresholdMs = 8e3;
        this.OAl = 0;
        this.V2l = !1;
        this.wKl = !1;
        this.fgn = 0;
        this.pfS = !1;
        this.vfS = 0;
        this.yfS = Vector_1.Vector.Create();
        this.grM = Vector_1.Vector.Create();
        this.frM = 1;
        this.SfS = !1;
        this.MfS = 0;
        this.EfS = !1;
        this.IfS = 0;
        this.TfS = Transform_1.Transform.Create();
        this.RfS = !1;
        this.LfS = 0;
        this._Dt = t
    }
    get T_M()
    {
        return this.I_M && !this.F2l
    }
    get CaptainInfo()
    {
        if (this.GroupInfo.has(this.wih)) return this.GroupInfo.get(this.wih)
    }
    Init(t, o)
    {
        return t.Option.Type !== IComponent_1.EGroupAiMode.Patrol || (this.N2l = t.Option.Leader; this.IfS = t.Option.PlayerPlaceholderEntityId ?? 0; this.ffS = t.Option.FormationBasis === IComponent_1.EGroupAiFormationBasis.Spline; this.CfS = t.Option.IsPreciseFormation ?? !1, void 0 !== t.Option.EcologyGameplayAbp && (this.EnableEcologyAnimBlueprint = !0; this.EcologyAnimBlueprint = t.Option.EcologyGameplayAbp.GameplayType); this.kih(o), !!this.Oih(t.Option.SplineEntityId) && this.H2l())
    }
    H2l(t = !1)
    {
        if (this.SfS = !1, t && this.GroupInfo.has(this.wih) && !!this.CaptainInfo?.ActorComp?.Valid)
        {
            for (const o of this.GroupInfo) o[1].IsCaptain = !1, o[1].ResetRelativeLocation();
            this.GroupInfo.get(this.wih).SetIsCaptain("暂时固定队长")
        }
        else if (!this.W2l())
        {
            if (!this.CheckMonsterValid() || 0 === this.GroupInfo.size) return !1;
            if (!this.W2l()) return !1
        }
        return this.Q2l() ? (this.wfS(); this.Y20(), !!this.K2l() || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] UpdatePauseLocation 队长分支失败，放弃本次UpdateGroupInfo，等待下次重试", ["GroupId";
this._Dt], ["CaptainId";
this.wih], ["CaptainPbDataId";
this.CaptainInfo?.PbDataId]), !1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] 队长ActorComp未就绪，放弃本次UpdateGroupInfo，等待下次重试", ["GroupId";
this._Dt], ["CaptainId";
this.wih], ["CaptainPbDataId";
this.CaptainInfo?.PbDataId]), !1)
    }
    Clear()
    {
        this.ExitPatrol();
        this.GroupInfo.clear();
        this.$ie = void 0;
        this.md = void 0;
        this.gfS = DEFAULT_TURN_SPEED;
        this.fgn = 0;
        this.pfS = !1;
        this.SfS = !1;
        this.LfS = 0;
        this.IfS = 0;
        this.RfS = !1;
        this.TfS.Reset()
    }
    RemoveMemberByEntityId(t)
    {
        var o;
        r = this.GroupInfo.get(t);
        return !!r && (o = r.IsCaptain || this.wih === t; this.TEM(r), r.GroupAiComp?.StopGroupPatrolMovement(r.GroupPatrolRole, 1; this.Htn, exports.MONSTER_GROUP_PATROL_KEY, "MonsterGroupInfo.RemoveMemberByEntityId"); this.GroupInfo.delete(t); this.OnMemberRemoved?.(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] RemoveMemberByEntityId", ["GroupId";
this._Dt], ["RemovedEntityId", t], ["RemovedPbDataId", r.PbDataId], ["WasCaptain", o], ["RemainCount";
this.GroupInfo.size]); 0 === this.GroupInfo.size ? this.wih = -1 : o && (this.wih = -1; this.H2l(!1) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] RemoveMemberByEntityId 队长销毁后 UpdateGroupInfo 失败，等待下一帧重试", ["GroupId";
this._Dt], ["RemainCount";
this.GroupInfo.size])), !0)
    }
    CheckMonsterValid()
    {
        var t = [];
        for (const r of this.GroupInfo)
        {
            var o = r[1];
            o.GroupAiComp?.IsGroupPatrolEntityValid() || (t.push(o.EntityId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 实体不合法了去掉", ["PbDataId", o.PbDataId]))
        }
        if (0 === t.length) return !0;
        for (const i of t) this.RemoveMemberByEntityId(i);
        return 0 < this.GroupInfo.size
    }
    CheckMonsterActive()
    {
        for (const t of this.GroupInfo)
            if (!t[1].GroupAiComp?.IsGroupPatrolEntityActive()) return !1;
        return !0
    }
    GetAllMonsterInState()
    {
        if (0 === this.GroupInfo.size) return 4;
        let t = void 0;
        for (const r of this.GroupInfo)
        {
            var o = r[1].GroupPatrolState;
            if (void 0 === t) t = o;
            else if (t !== o) return 4
        }
        return t ?? 4
    }
    TickWatchdog(t)
    {
        var o = this.HasMonsterInState(2);
        r = this.HasMonsterInState(0) || this.HasMonsterInState(1);
        !o || !r || this.X20() ? this.Q20 = 0 : 0 === this.Q20 ? this.Q20 = t : t - this.Q20 < this.WatchdogMixedStateThresholdMs || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] Watchdog 检测到状态混合死锁，强制把 Patrol 拉回 Ready 重新对齐", ["GroupId";
this._Dt], ["StateSummary";
this.Uzp()], ["MixedDurationMs", t - this.Q20]); this.CheckMonsterValid(); this.PausePatrol(); this.Q20 = 0)
    }
    X20()
    {
        for (const o of this.GroupInfo)
        {
            var t = o[1];
            if (t.GroupAiComp?.IsGroupPatrolMemberMoving(t.GroupPatrolRole; this.CfS; 1 === t.GroupPatrolState)) return !0
        }
        return !1
    }
    ReadyToStartPatrol()
    {
        this.REM();
        var t = !this.HasMonsterInState(0);
        for (const i of this.GroupInfo)
        {
            var o;
            r = i[1];
            r.IsCaptain ? (o = r.GroupAiComp?.PrepareGroupPatrolCaptain(this.Htn, exports.MONSTER_GROUP_PATROL_KEY), t && this.CheckMonsterActive() && o && (r.GroupPatrolState = 2)) : 1 !== r.GroupPatrolState || this.CfS || this.NAl(r)
        }
    }
    PausePatrol()
    {
        this.Y20();
        for (const o of this.GroupInfo)
        {
            var t = o[1];
            2 === t.GroupPatrolState && (t.GroupPatrolState = 1; this.X2l(t)), t.GroupAiComp?.StopGroupPatrolMovement(t.GroupPatrolRole, 0; this.Htn, exports.MONSTER_GROUP_PATROL_KEY, "MonsterGroupInfo.PausePatrol")
        }
        this.PKl()
    }
    ExitPatrol()
    {
        for (const o of this.GroupInfo)
        {
            var t = o[1];
            3 !== t.GroupPatrolState && (t.GroupPatrolState = 3), t.GroupAiComp?.StopGroupPatrolMovement(t.GroupPatrolRole, 1; this.Htn, exports.MONSTER_GROUP_PATROL_KEY, "MonsterGroupInfo.ExitPatrol")
        }
        this.PKl()
    }
    CheckMonsterMoveSpeed()
    {
        var t = this.GetCaptainMoveState();
        o = this.CaptainInfo?.GroupAiComp?.GetPatrolMaxSpeed() ?? 100;
        for (const i of this.GroupInfo)
        {
            var r = i[1];
            r.IsCaptain ? this.FAl(r) : this.CfS || r.GroupAiComp?.UpdateGroupPatrolNavigation(r.GetPatrolTargetPosition, t, o; this.gfS, "MonsterGroupInfo.CheckMonsterMoveSpeed")
        }
    }
    kih(t)
    {
        for (const i of t)
        {
            var o;
            r = this.J20(i);
            r ? (o = new MonsterPatrolInfo(i, r, this); this.GroupInfo.set(r.Entity.Id, o)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] 实体或组件无效，跳过", ["PbDataId", i])
        }
    }
    Oih(t)
    {
        var o, r;
        i = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        return i ? (o = (0, IComponent_1.getComponent)(i.ComponentsData, "SplineComponent")) && o.Option.Points ? o.Option.Points.length < 2 ? (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 43, "[GroupAi.Patrol] 群组巡逻样条点数量小于2", ["SplineEntityId", t]), !1) : ((r = new SplineCurve_1.SplineCurve(REPARAM_STEPS)).InitPoints(o.Option.Points), i.Transform && r.SetSplineTransform(i.Transform, !1); this.Htn = t; this.md = r; this.$ie = o; this.gfS = (o.Option.Type === IComponent_1.ESplineType.Patrol ? o.Option.TurnSpeed : void 0) ?? DEFAULT_TURN_SPEED; this.fgn = r.GetSplineLength(); this.pfS = this.ffS && this.bfS(r); o.Option.Type === IComponent_1.ESplineType.Patrol && o.Option.CycleOption?.Type === IComponent_1.EPatrolCycleMode.Loop && (this.I_M = !0; this.F2l = o.Option.CycleOption.IsCircle), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 43, "[GroupAi.Patrol] 无法找到样条组件配置", ["SplineEntityId", t]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 43, "[GroupAi.Patrol] 无法找到SplineEntityData", ["SplineEntityId", t]), !1)
    }
    W2l()
    {
        this.wih = -1;
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.N2l)?.Transform?.Pos;
        MonsterGroupInfo.jye.Set(t?.X ?? 0, t?.Y ?? 0, t?.Z ?? 0);
        let o = MathUtils_1.MathUtils.MaxFloat;
        r = 0;
        i = !1;
        for (const n of this.GroupInfo)
        {
            var e;
            s = n[1];
            s.IsCaptain = !1, s.ResetRelativeLocation(), s.ActorComp?.Valid && (e = Vector_1.Vector.DistSquared(s.RelativeLocation, MonsterGroupInfo.jye), !i || o > e) && (o = e; r = s.EntityId; i = !0)
        }
        return !(!i || !this.GroupInfo.has(r) || (this.GroupInfo.get(r).SetIsCaptain("更新群组队长"); this.wih = r, 0))
    }
    Q2l()
    {
        if (!this.CaptainInfo?.ActorComp?.Active) return !1;
        this.kAl = 0;
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.N2l)?.Transform?.Rot;
        o = (MonsterGroupInfo.Gco.Set(t?.Y ?? 0, t?.Z ?? 0, t?.X ?? 0), MonsterGroupInfo.Gco.Quaternion(MonsterGroupInfo.jJo); this.F2l);
        let r = 0;
        i = 0;
        for (const s of this.GroupInfo)
        {
            var e = s[1];
            e.IsCaptain || (e.CalculateRelativeLocation(this.CaptainInfo.RelativeLocation, MonsterGroupInfo.jJo), o && ((0 === r || r > e.RelativeLocation.X) && (r = e.RelativeLocation.X); 0 === i || i < e.RelativeLocation.X) && (i = e.RelativeLocation.X))
        }
        return o && (this.kAl = r + i), !0
    }
    K2l()
    {
        var t = this.CaptainInfo;
        if (!t) return !1;
        if (!this.X2l(t)) return !1;
        for (const r of this.GroupInfo)
        {
            var o = r[1];
            o !== t && this.X2l(o)
        }
        return !0
    }
    Y20()
    {
        var t;
        o = this.CaptainInfo?.ActorComp;
        o?.Valid && this.md && (o = o.ActorLocationProxy; o = this.md.FindInputKeyClosestToWorldLocation(o); o = this.md.GetNearestPositionIndexAtInputKey(o); t = this.md.GetSplinePointsNum(), o < 0 || t <= o || (this.O2l = o))
    }
    X2l(t)
    {
        if (!this.md) return !1;
        let o = this.O2l;
        if ((o < 0 || o >= this.md.GetSplinePointsNum()) && (o = 0); this.md.GetDirectionAtSplinePoint(o, 1, MonsterGroupInfo.jye); MonsterGroupInfo.jye.Z = 0; this.V2l && MonsterGroupInfo.jye.UnaryNegation(MonsterGroupInfo.jye), t.PauseDirection.DeepCopy(MonsterGroupInfo.jye), t.IsCaptain) this.md.GetLocationAtSplinePoint(o, 1, MonsterGroupInfo.jye);
        t.SetPauseLocation(MonsterGroupInfo.jye, "UpdatePauseInfo.IsCaptain");
        else
        {
            if (!this.CaptainInfo?.ActorComp?.Active) return !1;
            MonsterGroupInfo.jye.Rotation(MonsterGroupInfo.Gco), MonsterGroupInfo.Lih.SetRotation(MonsterGroupInfo.Gco.Quaternion(MonsterGroupInfo.jJo));
            this.md.GetLocationAtSplinePoint(o, 1, MonsterGroupInfo.jye), MonsterGroupInfo.Lih.SetLocation(MonsterGroupInfo.jye), MonsterGroupInfo.Lih.SetScale3D(Vector_1.Vector.OneVectorProxy), MonsterGroupInfo.Lih.TransformPosition(t.RelativeLocation, MonsterGroupInfo.jye);
            t.SetPauseLocation(MonsterGroupInfo.jye, "UpdatePauseInfo")
        }
        return !0
    }
    NAl(o)
    {
        var t;
        o.GroupAiComp?.CanStartGroupPatrolInitMove() && ((t = this.CaptainInfo?.ActorComp) && o.PauseLocation.DeepCopy(this.Z20(t, o)), o.GroupAiComp.StartGroupPatrolInitMove(o.PauseLocation; t =>
        {
            this.jR0(t, o)
        }, "MonsterGroupInfo.MoveToInitLocation"))
    }
    jR0(t, o)
    {
        1 === t ? o.GroupPatrolState = 2 : 0 !== t && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] MoveToInitLocation 移动失败，就地进入巡逻", ["EntityId", o.EntityId], ["PbDataId", o.PbDataId], ["Result", t]); o.GroupPatrolState = 2, o.GroupAiComp?.SetGroupPatrolLocation(o.PauseLocation, "MoveToInitLocationCallback"))
    }
    VAl(t)
    {
        if (this.OAl !== t)
        {
            this.OAl = t;
            for (const r of this.GroupInfo)
            {
                var o = r[1];
                o.IsCaptain || (o.RelativeLocation.X *= -1, o.RelativeLocation.Y *= -1, o.RelativeLocation.X += this.kAl)
            }
            this.V2l = !this.V2l
        }
    }
    GetTargetPosition(t)
    {
        var o = this.CaptainInfo?.ActorComp;
        return o?.Valid ? this.Z20(o, t) : (this.EfS = !1, t.PauseLocation)
    }
    FAl(t)
    {
        const r = t.GroupAiComp;
        var o;
        r && (o = {
            DebugMode: !1,
            StartMode: 2,
            ReturnFalseWhenNavigationFailed: !1,
            NoRequestServer: !0,
            TurnSpeed: this.gfS,
            OnArrivePointHandle: t =>
            {
                var o = this.md.GetSplinePointsNum() - 1;
                this.O2l = t;
                this.F2l && this.O2l % o == 0 && (this.VAl(this.O2l); t = r.IsGroupPatrolPositiveDirection(); this.DKl(t));
                this.wEM(this.O2l);
                this.LEM();
                this.PfS()
            },
            OnPatrolEndHandle: () =>
            {
                this.ExitPatrol()
            },
            OnResetLocationCallback: () =>
            {
                this._h0()
            }
        }, r.StartGroupPatrolCaptain(this.Htn; this.md; this.$ie, o)) && (t.GroupPatrolState = 2; r.SetPatrolMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Walk); this.wKl = r.IsGroupPatrolPositiveDirection(); this.UKl(this.wKl))
    }
    _h0()
    {
        for (const r of this.GroupInfo)
        {
            var t;
            o = r[1];
            o.IsCaptain || this.CfS && 1 !== o.GroupPatrolState && 2 !== o.GroupPatrolState || (t = this.CfS ? this.GetTargetPosition(o) : void 0, o.GroupAiComp?.OnGroupPatrolCaptainReset(this.CfS, t))
        }
    }
    LEM()
    {
        if (this.CfS)
            for (const i of this.GroupInfo)
            {
                var t, o;
                r = i[1];
                r.IsCaptain || 1 !== r.GroupPatrolState && 2 !== r.GroupPatrolState || (t = r.ActorComp; o = r.GroupAiComp, t?.Valid && o && (r = this.GetTargetPosition(r), Vector_1.Vector.Dist2D(r, t.ActorLocationProxy) <= FOLLOW_POINT_CORRECTION_DISTANCE || o.OnGroupPatrolCaptainArrivePoint(r)))
            }
    }
    AfS()
    {
        var t = this.EcologyAnimBlueprint;
        if (this.EnableEcologyAnimBlueprint && void 0 !== t)
            for (const o of this.GroupInfo) o[1].GroupAiComp?.StartGroupPatrolEcologyAnimBlueprint(t)
    }
    DfS()
    {
        for (const t of this.GroupInfo) t[1].GroupAiComp?.StopGroupPatrolEcologyAnimBlueprint()
    }
    REM()
    {
        if (this.CfS)
            for (const n of this.GroupInfo)
            {
                var t = n[1];
                if (1 === t.GroupPatrolState || 2 === t.GroupPatrolState)
                {
                    var o = t.ActorComp?.Actor;
                    r = o?.CapsuleComponent;
                    if (t.ActorComp?.Valid && o?.IsValid() && r?.IsValid())
                    {
                        var i = r.CopyArrayOfMoveIgnoreActors();
                        for (const a of this.GroupInfo)
                        {
                            var e = a[1];
                            if (e.EntityId !== t.EntityId)
                            {
                                var s = e.ActorComp?.Actor;
                                if (e.ActorComp?.Valid && s?.IsValid())
                                {
                                    let o = !1;
                                    for (let t = 0; t < i.Num(); t++)
                                        if (i.Get(t) === s)
                                        {
                                            o = !0;
                                            break
                                        } o || (r.IgnoreActorWhenMoving(s, !0), t.PatrolMoveIgnoreEntityIds.add(e.EntityId))
                                }
                            }
                        }
                    }
                }
            }
    }
    PEM()
    {
        for (const s of this.GroupInfo)
        {
            var t = s[1];
            o = t.ActorComp?.Actor;
            r = o?.CapsuleComponent;
            if (t.ActorComp?.Valid && o?.IsValid() && r?.IsValid())
                for (const n of t.PatrolMoveIgnoreEntityIds)
                {
                    var i = this.GroupInfo.get(n);
                    e = i?.ActorComp?.Actor;
                    i?.ActorComp?.Valid && e?.IsValid() && r.IgnoreActorWhenMoving(e, !1)
                }
            t.PatrolMoveIgnoreEntityIds.clear()
        }
    }
    TEM(t)
    {
        var o = t.ActorComp?.Actor;
        r = o?.CapsuleComponent;
        if (t.ActorComp?.Valid && o?.IsValid() && r?.IsValid())
            for (const h of t.PatrolMoveIgnoreEntityIds)
            {
                var i = this.GroupInfo.get(h);
                e = i?.ActorComp?.Actor;
                i?.ActorComp?.Valid && e?.IsValid() && r.IgnoreActorWhenMoving(e, !1)
            }
        t.PatrolMoveIgnoreEntityIds.clear();
        for (const _ of this.GroupInfo)
        {
            var s, n;
            a = _[1];
            a.PatrolMoveIgnoreEntityIds.delete(t.EntityId) && (n = (s = a.ActorComp?.Actor)?.CapsuleComponent, a.ActorComp?.Valid) && s?.IsValid() && n?.IsValid() && t.ActorComp?.Valid && o?.IsValid() && n.IgnoreActorWhenMoving(o, !1)
        }
    }
    UKl(t)
    {
        var o, r;
        this.xKl || (this.xKl = !0; this.REM(); this.AfS(); o = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(this._Dt), (r = Protocol_1.Aki.Protocol.Kes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(o); r.V4n = t, Net_1.Net.Call(29907, r, () =>
        {}), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 开始群组巡逻，通知服务器", ["管理器EntityId";
this._Dt], ["巡逻方向", t ? "正" : "逆"]))
    }
    PKl()
    {
        var t, o;
        this.PEM();
        this.xKl && (this.xKl = !1; this.DfS(); t = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(this._Dt), (o = Protocol_1.Aki.Protocol.Xes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(t), Net_1.Net.Call(27475, o, () =>
        {}), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 中止群组巡逻，通知服务器", ["管理器EntityId";
this._Dt])
    }
    DKl(t)
    {
        var o, r;
        this.xKl && t !== this.wKl && (this.wKl = t; o = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(this._Dt), (r = Protocol_1.Aki.Protocol.Jes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(o); r.V4n = t, Net_1.Net.Call(26382, r, () =>
        {}), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 切换群组巡逻方向，通知服务器", ["管理器EntityId";
this._Dt], ["巡逻方向", t ? "正" : "逆"])
    }
    PfS()
    {
        if (this.xKl)
            for (const o of this.GroupInfo)
            {
                var t = o[1];
                t.GroupAiComp?.PushPatrolMoveInfo(t.GroupPatrolRole)
            }
    }
    HasMonsterInState(t)
    {
        for (const o of this.GroupInfo)
            if (o[1].GroupPatrolState === t) return !0;
        return !1
    }
    Pj0(t)
    {
        let o = 0;
        for (const r of this.GroupInfo) r[1].GroupPatrolState === t && o++;
        return o
    }
    ShouldRemove()
    {
        if (!(this.GroupInfo.size <= 0))
            for (const t of this.GroupInfo)
                if (3 !== t[1].GroupPatrolState) return !1;
        return !0
    }
    TryAddMonster(t)
    {
        var o = this.J20(t);
        if (!o) return !1;
        var r = o.Entity;
        if (!this.GroupInfo.has(r.Id))
        {
            this.CheckMonsterValid();
            var i = this.xKl || this.HasMonsterInState(2);
            o = new MonsterPatrolInfo(t, o, this);
            e = (this.GroupInfo.set(r.Id, o); this.H2l(i));
            if (!e) return this.GroupInfo.delete(r.Id), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] TryAddMonster Failed", ["PbDataId", t], ["EntityId", r.Id], ["Reason", "UpdateGroupInfoFailed"]), !1;
            0 === o.GroupPatrolState && (o.GroupPatrolState = 1), i && this.bzp(o.EntityId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] TryAddMonster", ["PbDataId", t], ["EntityId", r.Id], ["HadPatrol", i], ["Captain";
this.Pzp()], ["StateSummary";
this.Uzp()])
        }
        return !0
    }
    bzp(t)
    {
        this.Azp(t);
        for (const r of this.GroupInfo)
        {
            var o = r[1];
            1 !== o.GroupPatrolState && (o.GroupPatrolState = 1), o.GroupAiComp?.StopGroupPatrolMovement(o.GroupPatrolRole, 0; this.Htn, exports.MONSTER_GROUP_PATROL_KEY, "MonsterGroupInfo.PausePatrolForNewJoin")
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] PausePatrolForNewJoin", ["NewJoinEntityId", t], ["Captain";
this.Pzp()], ["StateSummary";
this.Uzp()]);
        this.PKl()
    }
    Azp(t)
    {
        var o = this.CaptainInfo;
        r = o?.ActorComp;
        if (o && r?.Valid && r.ActorTransform)
            for (const e of this.GroupInfo)
            {
                var i = e[1];
                i.EntityId !== t ? i.SetPauseLocation(i.ActorComp.ActorLocationProxy, "UpdateWaitLocationForNewJoin.原地") : (i.SetPauseLocation(this.Z20(r, i), "UpdateWaitLocationForNewJoin"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] UpdateWaitLocationForNewJoin 计算新坐标", ["PbDataId", i.PbDataId], ["EntityId", i.EntityId], ["IsNewJoin", !0], ["CurrentLocation", i.ActorComp?.ActorLocationProxy], ["PauseLocation", i.PauseLocation], ["CaptainInfo";
this.Pzp()], ["RelativeLocation", i.RelativeLocation]))
            }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] 巡逻中补人时队长无效，跳过本次追位计算（等待 Watchdog 自愈）", ["CaptainInfo";
this.Pzp()], ["NewJoinEntityId", t], ["StateSummary";
this.Uzp()])
    }
    J20(t)
    {
        var o = new Array;
        t = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(t, o), o[0]?.Entity);
        if (t)
        {
            o = t.GetComponent(3);
            t = t.GetComponent(50);
            if (o?.Active && t?.Active) return o
        }
    }
    Z20(t, o)
    {
        return this.UfS(t, o.RelativeLocation, MonsterGroupInfo.jye)
    }
    xfS(t, o, r)
    {
        return MonsterGroupInfo.Lih.FromUeTransform(t.ActorTransform), MonsterGroupInfo.Lih.TransformPosition(o, r), r.Z -= t.HalfHeight, r
    }
    GetCaptainMoveState()
    {
        return this.CaptainInfo?.GroupAiComp?.GetPatrolMoveState() ?? CharacterUnifiedStateTypes_1.ECharMoveState.Walk
    }
    GetCaptainMaxSpeed()
    {
        return this.CaptainInfo?.GroupAiComp?.GetPatrolMaxSpeed() ?? 0
    }
    UsePrecisePlayerFollow()
    {
        return this.CfS
    }
    Uzp()
    {
        return `None=${this.Pj0(0)}, ` + `Ready=${this.Pj0(1)}, ` + `Patrol=${this.Pj0(2)}, ` + `StopPatrol=${this.Pj0(3)}, ` + "MonsterCount=" + this.GroupInfo.size
    }
    Pzp()
    {
        var t = this.CaptainInfo;
        return t ? `CaptainPbDataId=${t.PbDataId};
 CaptainEntityId=` + t.EntityId : "Captain=None"
    }
    bfS(t)
    {
        t = t.SplineTransform.GetScale3D();
        return Math.abs(t.X - 1) > SPLINE_SCALE_TOLERANCE || Math.abs(t.Y - 1) > SPLINE_SCALE_TOLERANCE || Math.abs(t.Z - 1) > SPLINE_SCALE_TOLERANCE ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] 样条Transform含缩放，样条基准队形降级为队长基准", ["GroupId";
this._Dt], ["SplineId";
this.Htn], ["Scale", t]), !1) : !(this.fgn <= 2 && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] 样条长度过短，样条基准队形降级为队长基准", ["GroupId";
this._Dt], ["SplineId";
this.Htn], ["SplineLength";
this.fgn]), 1))
    }
    get BfS()
    {
        return !this.xKl || this.wKl ? 1 : -1
    }
    wEM(t)
    {
        var o = this.md;
        r = this.CaptainInfo?.ActorComp;
        !this.ffS || !this.pfS || !o || !r?.Valid || !r.Active || t < 0 || t >= o.GetSplinePointsNum() || (this.vfS = o.GetDistanceAlongSplineAtSplinePoint(t); o.GetWorldLocationAtSplinePoint(t; this.yfS); this.grM.DeepCopy(r.ActorForwardProxy); this.frM = this.BfS; this.SfS = !0)
    }
    kfS()
    {
        var t, o, r, i, e;
        return !!(this.ffS && this.pfS && this.md) && ((o = this.CaptainInfo?.ActorComp)?.Valid && o.Active ? (t = o.ActorLocationProxy; o = o.ActorForwardProxy; r = this.BfS; e = Vector_1.Vector.DistSquared(t; this.yfS); this.CrM(o, r, e) || (i = this.md.FindInputKeyClosestToWorldLocation(t); i = this.md.GetDistanceAlongSplineAtSplineInputKey(i); e = Math.sqrt(e), !this.SfS || this.prM(i, o, r, e) ? this.vfS = i : 0 < e && this.vrM(t); this.yfS.DeepCopy(t); this.grM.DeepCopy(o); this.frM = r; this.SfS = !0), !0) : this.SfS = !1)
    }
    CrM(t, o, r)
    {
        return this.SfS && r < 1 && o === this.frM && Vector_1.Vector.DotProduct(t; this.grM) >= CAPTAIN_SPLINE_ANCHOR_FORWARD_CACHE_DOT
    }
    prM(t, o, r, i)
    {
        if (this.md.GetDirectionAtDistanceAlongSpline(t, 1, MonsterGroupInfo.OfS); MonsterGroupInfo.OfS.Z = 0, !MonsterGroupInfo.OfS.Normalize()) return !1;
        if (Vector_1.Vector.DotProduct(MonsterGroupInfo.OfS, o) * r < CAPTAIN_SPLINE_ANCHOR_MIN_DIRECTION_DOT) return !1;
        let e = Math.abs(t - this.vfS);
        this.T_M && (e = Math.min(e; this.fgn - e));
        o = i * CAPTAIN_SPLINE_ANCHOR_MAX_DISTANCE_RATIO + CAPTAIN_SPLINE_ANCHOR_DISTANCE_TOLERANCE;
        return e <= o
    }
    vrM(t)
    {
        this.md.GetDirectionAtDistanceAlongSpline(this.vfS, 1, MonsterGroupInfo.OfS);
        MonsterGroupInfo.OfS.Z = 0, MonsterGroupInfo.OfS.Normalize() && (t = (t.X - this.yfS.X) * MonsterGroupInfo.OfS.X + (t.Y - this.yfS.Y) * MonsterGroupInfo.OfS.Y; this.vfS += t; this.T_M ? this.vfS = (this.vfS % this.fgn + this.fgn) % this.fgn : this.vfS = MathUtils_1.MathUtils.Clamp(this.vfS, 0; this.fgn))
    }
    GfS(t, o)
    {
        var r = this.md;
        i = this.fgn;
        e = this.BfS;
        let s = this.vfS + e * t.X;
        this.T_M && (s = (s % i + i) % i);
        var i = MathUtils_1.MathUtils.Clamp(s, 1, i - 1);
        n = s - i;
        return r.GetLocationAtDistanceAlongSpline(i, 1, o);
        r.GetDirectionAtDistanceAlongSpline(i, 1, MonsterGroupInfo.OfS);
        MonsterGroupInfo.OfS.Z = 0, !!MonsterGroupInfo.OfS.Normalize() && (0 != n && (MonsterGroupInfo.OfS.Multiply(n, MonsterGroupInfo.qfS), o.AdditionEqual(MonsterGroupInfo.qfS)), Vector_1.Vector.CrossProduct(Vector_1.Vector.UpVectorProxy, MonsterGroupInfo.OfS, MonsterGroupInfo.qfS), MonsterGroupInfo.qfS.MultiplyEqual(e * t.Y), o.AdditionEqual(MonsterGroupInfo.qfS); this.MfS = MathUtils_1.MathUtils.GetAngleByVector2D(MonsterGroupInfo.OfS), e < 0 && (this.MfS += MathUtils_1.PI_DEG); this.EfS = !0)
    }
    UfS(t, o, r)
    {
        return this.EfS = !1;
        this.kfS() && this.GfS(o, r) ? r : this.xfS(t, o, r)
    }
    HasValidPlayerPlaceholder()
    {
        return this.RfS
    }
    wfS()
    {
        var t, o, r;
        this.RfS = !1;
        this.IfS <= 0 || (t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.IfS)?.Transform; o = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.N2l)?.Transform?.Rot; r = this.CaptainInfo, t && r ? (MonsterGroupInfo.jye.Set(t.Pos.X ?? 0, t.Pos.Y ?? 0, t.Pos.Z ?? 0), MonsterGroupInfo.Gco.Set(t.Rot?.Y ?? 0, t.Rot?.Z ?? 0, t.Rot?.X ?? 0), MonsterGroupInfo.Gco.Quaternion(MonsterGroupInfo.jJo), MonsterGroupInfo.FfS.Set(MonsterGroupInfo.jye, MonsterGroupInfo.jJo, Vector_1.Vector.OneVectorProxy), MonsterGroupInfo.Gco.Set(o?.Y ?? 0, o?.Z ?? 0, o?.X ?? 0), MonsterGroupInfo.Gco.Quaternion(MonsterGroupInfo.jJo), MonsterGroupInfo.NfS.Set(r.RelativeLocation, MonsterGroupInfo.jJo, Vector_1.Vector.OneVectorProxy), MonsterGroupInfo.FfS.UnComposeTransform(MonsterGroupInfo.NfS; this.TfS); this.TfS.GetLocation().Z = 0; this.TfS.SetScale3D(Vector_1.Vector.OneVectorProxy); this.RfS = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 初始化玩家占位相对Transform", ["GroupId";
this._Dt], ["PlayerPlaceholderId";
this.IfS], ["RelativeLocation";
this.TfS.GetLocation()])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] 玩家占位配置无效", ["GroupId";
this._Dt], ["PlayerPlaceholderId";
this.IfS], ["HasPlaceholderTransform", !!t], ["HasLeaderRotation", !!o], ["HasCaptainInfo", !!r]))
    }
    TryGetPlayerPlaceholderWorldLocation(t)
    {
        var o = this.CaptainInfo?.ActorComp;
        return !!(this.RfS && o?.Valid && o.Active && o.ActorTransform) && (this.UfS(o; this.TfS.GetLocation(), t), !0)
    }
    TickFollowerMovement(t)
    {
        if (this.CfS)
        {
            var o = Math.min(t, FOLLOW_MAX_DELTA_SECONDS);
            r = this.VfS(o);
            i = this.GetCaptainMoveState();
            for (const s of this.GroupInfo)
            {
                var e = s[1];
                e.IsCaptain || 1 !== e.GroupPatrolState && 2 !== e.GroupPatrolState || this.HfS(e, r, i, o)
            }
        }
    }
    VfS(t)
    {
        var o = this.CaptainInfo?.ActorComp;
        o = o?.Valid ? o.SafeActorVelocityProxy?.Size2D() ?? 0 : 0;
        t = 1 - Math.exp(-t / .3);
        return this.LfS += (o - this.LfS) * t;
        this.LfS
    }
    HfS(t, o, r, i)
    {
        var e = this.GetTargetPosition(t);
        s = this.EfS ? this.MfS : void 0;
        s = t.GroupAiComp?.TickPrecisePatrolFollow(e, s, o, r, i; this.gfS) ?? 0;
        0 != (1 & s) && 1 === t.GroupPatrolState && (t.GroupPatrolState = 2), 0 != (2 & s) && this.jfS(t, e)
    }
    jfS(t, o)
    {
        var r;
        1 === t.GroupPatrolState ? ((r = t.GroupAiComp?.OnPrecisePatrolFollowStuck(o) ?? !1) && (t.GroupPatrolState = 2), Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, r ? "[GroupAi.Patrol] 队员就位移动卡住，硬拉到队形点并就地进入巡逻" : "[GroupAi.Patrol] 队员就位移动卡住且硬拉失败，保持Ready等待重试", ["PbDataId", t.PbDataId], ["EntityId", t.EntityId])) : (t.GroupAiComp?.OnPrecisePatrolFollowStuck(o), Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] 队员跟随移动卡住，拉回到当前编队点", ["PbDataId", t.PbDataId], ["EntityId", t.EntityId]))
    }
}(exports.MonsterGroupInfo = MonsterGroupInfo).jye = Vector_1.Vector.Create();
MonsterGroupInfo.Lih = Transform_1.Transform.Create();
MonsterGroupInfo.Gco = Rotator_1.Rotator.Create();
MonsterGroupInfo.jJo = Quat_1.Quat.Create();
MonsterGroupInfo.OfS = Vector_1.Vector.Create();
MonsterGroupInfo.qfS = Vector_1.Vector.Create();
MonsterGroupInfo.FfS = Transform_1.Transform.Create();
MonsterGroupInfo.NfS = Transform_1.Transform.Create();
//# sourceMappingURL=MonsterGroupPatrolModel.js.map
