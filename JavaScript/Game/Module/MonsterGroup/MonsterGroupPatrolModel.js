"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.MonsterGroupInfo = exports.MonsterPatrolInfo = exports.MonsterGroupPatrolModel = exports
    .MONSTER_GROUP_PATROL_KEY = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    LogAnalyzer_1 = require("../../../Core/Common/LogAnalyzer"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    Net_1 = require("../../../Core/Net/Net"),
    SplineCurve_1 = require("../../../Core/Utils/Curve/SplineCurve"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterUnifiedStateTypes_1 = require(
        "../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    MoveToLocationController_1 = require("../../NewWorld/Character/Common/Component/Move/MoveToLocationController"),
    ColorUtils_1 = require("../../Utils/ColorUtils"),
    CombatDebugController_1 = require("../../Utils/CombatDebugController"),
    REPARAM_STEPS = 6,
    END_DISTANCE = 30,
    DEFAULT_TURN_SPEED = 120,
    IS_WITH_EDITOR = cpp_1.KuroApplication.IsWithEditor() ? 1 : void 0;
exports.MONSTER_GROUP_PATROL_KEY = "MonsterGroupPatrol";
class MonsterGroupPatrolModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.MonsterEntityInfoMap = new Map, this.MonsterGroups = new Map
    }
    OnInit() {
        return !0
    }
    OnClear() {
        for (const t of this.MonsterGroups.values()) t.Clear();
        return this.MonsterEntityInfoMap.clear(), this.MonsterGroups.clear(), !0
    }
    RemoveMonsterGroup(t) {
        if (this.MonsterGroups.has(t)) {
            var o = this.MonsterGroups.get(t);
            for (const e of o.GroupInfo) this.MonsterEntityInfoMap.delete(e[1].EntityId);
            o.Clear(), this.MonsterGroups.delete(t)
        }
    }
    GetMonsterGroup(t) {
        if (this.MonsterGroups.size) return this.MonsterGroups.get(t)
    }
    GetMonsterInfoByEntityId(t) {
        return this.MonsterEntityInfoMap.get(t)
    }
    RemoveMemberOnEntityDestroyed(t, o) {
        t = this.MonsterGroups.get(t);
        return t ? t.RemoveMemberByEntityId(o) : (this.MonsterEntityInfoMap.delete(o), !1)
    }
    TryAddMonsterToGroup(t, o) {
        var e = this.MonsterGroups.get(t);
        if (!e) return !1;
        if (!e.TryAddMonster(o)) return !1;
        for (const i of e.GroupInfo) {
            var r = i[1];
            if (r.PbDataId === o) {
                this.MonsterEntityInfoMap.set(r.EntityId, r), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnGeneratedMonsterPatrolGroup, t);
                break
            }
        }
        return !0
    }
    CreateGroup(t, o, e) {
        var r = new MonsterGroupInfo(t);
        if (r.OnMemberRemoved = t => {
                this.MonsterEntityInfoMap.delete(t)
            }, !r.Init(o, e)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
            "[GroupAi.Patrol] 初始化失败，不进行群组游荡"), !1;
        for (const s of r.GroupInfo) {
            var i = s[1];
            this.MonsterEntityInfoMap.set(i.EntityId, i)
        }
        return this.MonsterGroups.set(t, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnGeneratedMonsterPatrolGroup, t), !0
    }
}
exports.MonsterGroupPatrolModel = MonsterGroupPatrolModel;
class MonsterPatrolInfo {
    constructor(t, o, e) {
        this.PbDataId = 0, this.EntityId = 0, this.IsCaptain = !1, this.EntityType = Protocol_1.Aki.Protocol.kks
            .Proto_Monster, this.PauseLocation = Vector_1.Vector.Create(), this.PauseDirection = Vector_1.Vector
            .Create(), this.RelativeLocation = Vector_1.Vector.Create(), this.Group = void 0, this.ActorComp =
            void 0, this.MoveComp = void 0, this.PatrolComp = void 0, this.StateComp = void 0, this.Tih = 0, this
            .PbDataId = t, this.EntityId = o.Entity.Id, this.EntityType = o.CreatureData.GetEntityType(), this
            .ActorComp = o, this.MoveComp = this.ActorComp.Entity.GetComponent(50), this.Group = e
    }
    get GroupPatrolState() {
        return this.Tih
    }
    set GroupPatrolState(t) {
        t !== this.Tih && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
            "[GroupAi.Patrol] ChangeGroupPatrolState", ["PbDataId", this.ActorComp?.CreatureData
                ?.GetPbDataId()
            ], ["EntityId", this.ActorComp?.Entity?.Id], ["Old", this.yzp(this.Tih)], ["New", this.yzp(t)],
            ["CaptainPbDataId", this.Group?.CaptainInfo?.PbDataId ?? 0]), this.Tih = t)
    }
    IsMonster() {
        return this.EntityType === Protocol_1.Aki.Protocol.kks.Proto_Monster
    }
    ResetRelativeLocation() {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.PbDataId);
        this.RelativeLocation.Set(t?.Transform?.Pos.X ?? 0, t?.Transform?.Pos.Y ?? 0, t?.Transform?.Pos.Z ?? 0)
    }
    SetIsCaptain(t) {
        this.IsCaptain = !0, this.PatrolComp = this.ActorComp.Entity.GetComponent(53), this.StateComp = this
            .ActorComp.Entity.GetComponent(114), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                "[GroupAi.Patrol] SetIsCaptain", ["Reason", t], ["PbDataId", this.ActorComp?.CreatureData
                    ?.GetPbDataId()
                ], ["EntityId", this.ActorComp?.Entity?.Id])
    }
    CalculateRelativeLocation(t, o) {
        this.IsCaptain || (MonsterPatrolInfo.Lih.Set(t, o, Vector_1.Vector.OneVectorProxy), MonsterPatrolInfo.Lih
            .InverseTransformPosition(this.RelativeLocation, this.RelativeLocation), this.RelativeLocation.Z =
            0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 更新相对队长坐标", ["PbDataId",
                this.ActorComp?.CreatureData?.GetPbDataId()
            ], ["EntityId", this.ActorComp?.Entity?.Id], ["RelativeLocation", this.RelativeLocation]))
    }
    SetPauseLocation(t, o) {
        this.PauseLocation.DeepCopy(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                "[GroupAi.Patrol] 设置暂停锚点", ["PbDataId", this.ActorComp?.CreatureData?.GetPbDataId()], ["EntityId",
                    this.ActorComp?.Entity?.Id
                ], ["Context", o], ["PauseLocation", t]), MoveToLocationController_1.MoveToLocationController
            .DebugDraw && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, this.PauseLocation
                .ToUeVector(), 50, 10, ColorUtils_1.ColorUtils.LinearCyan, 5)
    }
    yzp(t) {
        switch (t) {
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
}(exports.MonsterPatrolInfo = MonsterPatrolInfo)
.Lih = Transform_1.Transform.Create();
class MonsterGroupInfo {
    constructor(t) {
        this.O2l = 0, this.wih = -1, this.kAl = 0, this.GroupInfo = new Map, this.xKl = !1, this.OnMemberRemoved =
            void 0, this._Dt = 0, this.N2l = 0, this.Htn = 0, this.md = void 0, this.$ie = void 0, this.F2l = !1,
            this.d20 = 0, this.WatchdogMixedStateThresholdMs = 8e3, this.OAl = 0, this.V2l = !1, this.wKl = !1, this
            ._Dt = t
    }
    get CaptainInfo() {
        if (this.GroupInfo.has(this.wih)) return this.GroupInfo.get(this.wih)
    }
    Init(t, o) {
        return t.Option.Type !== IComponent_1.EGroupAiMode.Patrol || (this.N2l = t.Option.Leader, this.kih(o), !!
            this.Oih(t.Option.SplineEntityId) && this.H2l())
    }
    H2l(t = !1) {
        if (t && this.GroupInfo.has(this.wih) && !!this.CaptainInfo?.ActorComp?.Valid) {
            for (const o of this.GroupInfo) o[1].IsCaptain = !1, o[1].ResetRelativeLocation();
            this.GroupInfo.get(this.wih)
                .SetIsCaptain("暂时固定队长")
        } else if (!this.W2l()) {
            if (!this.CheckMonsterValid() || 0 === this.GroupInfo.size) return !1;
            if (!this.W2l()) return !1
        }
        return this.Q2l() ? (this.g20(), !!this.K2l() || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42,
            "[GroupAi.Patrol] UpdatePauseLocation 队长分支失败，放弃本次UpdateGroupInfo，等待下次重试", ["GroupId", this
                ._Dt
            ], ["CaptainId", this.wih], ["CaptainPbDataId", this.CaptainInfo?.PbDataId]), !1)) : (Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("AI", 42,
                "[GroupAi.Patrol] 队长ActorComp未就绪，放弃本次UpdateGroupInfo，等待下次重试", ["GroupId", this._Dt], [
                    "CaptainId", this.wih
                ], ["CaptainPbDataId", this.CaptainInfo?.PbDataId]), !1)
    }
    Clear() {
        this.ExitPatrol(), this.GroupInfo.clear(), this.$ie = void 0, this.md = void 0
    }
    RemoveMemberByEntityId(t) {
        var o, e = this.GroupInfo.get(t);
        return !!e && (o = e.IsCaptain || this.wih === t, this.f20(e, !0,
            "MonsterGroupInfo.RemoveMemberByEntityId"), this.GroupInfo.delete(t), this.OnMemberRemoved?.(t),
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] RemoveMemberByEntityId", [
                "GroupId", this._Dt
            ], ["RemovedEntityId", t], ["RemovedPbDataId", e.PbDataId], ["WasCaptain", o], ["RemainCount",
                this.GroupInfo.size
            ]), 0 === this.GroupInfo.size ? this.wih = -1 : o && (this.wih = -1, this.H2l(!1) || Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("AI", 42,
                    "[GroupAi.Patrol] RemoveMemberByEntityId 队长销毁后 UpdateGroupInfo 失败，等待下一帧重试", ["GroupId", this
                        ._Dt
                    ], ["RemainCount", this.GroupInfo.size])), !0)
    }
    CheckMonsterValid() {
        var t = [];
        for (const e of this.GroupInfo) {
            var o = e[1];
            o.ActorComp?.Valid && o.MoveComp?.Valid || (t.push(o.EntityId), Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("AI", 42, "[GroupAi.Patrol] 实体不合法了去掉", ["PbDataId", o.PbDataId]))
        }
        if (0 === t.length) return !0;
        for (const r of t) this.RemoveMemberByEntityId(r);
        return 0 < this.GroupInfo.size
    }
    CheckMonsterActive() {
        for (const o of this.GroupInfo) {
            var t = o[1];
            if (!t.ActorComp?.Active || !t.ActorComp?.Entity?.Active || !t.MoveComp?.Active || 0 == (8 & t.ActorComp
                    .Entity.Flag)) return !1
        }
        return !0
    }
    GetAllMonsterInState() {
        if (0 === this.GroupInfo.size) return 4;
        let t = void 0;
        for (const e of this.GroupInfo) {
            var o = e[1].GroupPatrolState;
            if (void 0 === t) t = o;
            else if (t !== o) return 4
        }
        return t ?? 4
    }
    TickWatchdog(t) {
        var o = this.HasMonsterInState(2),
            e = this.HasMonsterInState(0) || this.HasMonsterInState(1);
        !o || !e || this.m20() ? this.d20 = 0 : 0 === this.d20 ? this.d20 = t : t - this.d20 < this
            .WatchdogMixedStateThresholdMs || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42,
                    "[GroupAi.Patrol] Watchdog 检测到状态混合死锁，强制把 Patrol 拉回 Ready 重新对齐", ["GroupId", this._Dt], [
                        "StateSummary", this.Izp()
                    ], ["MixedDurationMs", t - this.d20]), this.CheckMonsterValid(), this.PausePatrol(), this.d20 =
                0)
    }
    m20() {
        for (const o of this.GroupInfo) {
            var t = o[1];
            if (!t.IsCaptain && t.MoveComp?.MoveController.IsMoving()) return !0
        }
        return !1
    }
    ReadyToStartPatrol() {
        var t = !this.HasMonsterInState(0);
        for (const e of this.GroupInfo) {
            var o = e[1];
            o.IsCaptain ? (o.PatrolComp?.IsInPatrol() && o.PatrolComp.PausePatrol(this.Htn, exports
                .MONSTER_GROUP_PATROL_KEY), t && this.CheckMonsterActive() && o.PatrolComp?.Active && (o
                .GroupPatrolState = 2)) : 1 === o.GroupPatrolState && this.NAl(o)
        }
    }
    PausePatrol() {
        this.g20();
        for (const o of this.GroupInfo) {
            var t = o[1];
            2 === t.GroupPatrolState && (t.GroupPatrolState = 1, this.X2l(t)), this.f20(t, !1,
                "MonsterGroupInfo.PausePatrol")
        }
        this.PKl()
    }
    ExitPatrol() {
        for (const o of this.GroupInfo) {
            var t = o[1];
            3 !== t.GroupPatrolState && (t.GroupPatrolState = 3), this.f20(t, !0, "MonsterGroupInfo.ExitPatrol")
        }
        this.PKl()
    }
    CheckMonsterMoveSpeed() {
        let t = CharacterUnifiedStateTypes_1.ECharMoveState.Walk;
        this.CaptainInfo?.StateComp && (t = this.CaptainInfo?.StateComp?.MoveState === CharacterUnifiedStateTypes_1
            .ECharMoveState.Run ? CharacterUnifiedStateTypes_1.ECharMoveState.Run : CharacterUnifiedStateTypes_1
            .ECharMoveState.Walk);
        for (const s of this.GroupInfo) {
            const n = s[1];
            var o, e, r, i;
            n.IsCaptain ? this.FAl(n) : (r = n.MoveComp?.MoveController) && (o = Math.max(END_DISTANCE, n.ActorComp
                    .Radius), i = r.GetMoveToLocationLogic()
                ?.GetCurrentDistance() ?? -1, e = (this.$ie?.Option.Type === IComponent_1.ESplineType.Patrol ?
                    this.$ie.Option.TurnSpeed : DEFAULT_TURN_SPEED) ?? DEFAULT_TURN_SPEED, i < 0 ? (e = {
                    Position: this.STl(n),
                    ReferencePosition: () => this.STl(n),
                    Distance: END_DISTANCE + o,
                    MoveState: t,
                    ReturnTimeoutFailed: 3,
                    TurnSpeed: e,
                    ForceResetOnLargeDelta: !n.IsMonster(),
                    LargeDeltaResetMinMove: 500
                }, r.NavigateMoveToLocation(e, void 0, void 0, "MonsterGroupInfo.CheckMonsterMoveSpeed")) : (r
                    .GetMoveToLocationLogic()
                    ?.UpdateConfigMoveState(t), e = .02 * MathUtils_1.MathUtils.Clamp(i - 50 - o, -50, 300) *
                    .125 + .875, n.IsMonster() ? (r = n.ActorComp?.Owner) instanceof UE.Character && r
                    .SetAnimRootMotionTranslationScale(e) : (i = n.Group?.CaptainInfo?.MoveComp
                        ?.CharacterMovement?.GetMaxSpeed() ?? 100, n.MoveComp?.SetMaxSpeed(i * e))))
        }
    }
    kih(t) {
        for (const r of t) {
            var o, e = this.C20(r);
            e ? (o = new MonsterPatrolInfo(r, e, this), this.GroupInfo.set(e.Entity.Id, o)) : Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("AI", 42, "[GroupAi.Patrol] 实体或组件无效，跳过", ["PbDataId", r])
        }
    }
    Oih(t) {
        var o, e, r = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        return r ? (o = (0, IComponent_1.getComponent)(r.ComponentsData, "SplineComponent")) && o.Option.Points ? o
            .Option.Points.length < 2 ? (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42,
                "[GroupAi.Patrol] 群组巡逻样条点数量小于2", ["SplineEntityId", t]), !1) : ((e = new SplineCurve_1.SplineCurve(
                    REPARAM_STEPS))
                .InitPoints(o.Option.Points), r.Transform && e.SetSplineTransform(r.Transform, !1), this.Htn = t,
                this.md = e, (this.$ie = o)
                .Option.Type === IComponent_1.ESplineType.Patrol && o.Option.CycleOption?.Type === IComponent_1
                .EPatrolCycleMode.Loop && (this.F2l = o.Option.CycleOption.IsCircle), !0) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("AI", 42, "[GroupAi.Patrol] 无法找到样条组件配置", ["SplineEntityId", t]), !1) :
            (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[GroupAi.Patrol] 无法找到SplineEntityData", [
                "SplineEntityId", t
            ]), !1)
    }
    W2l() {
        this.wih = -1;
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.N2l)
            ?.Transform?.Pos;
        MonsterGroupInfo.jye.Set(t?.X ?? 0, t?.Y ?? 0, t?.Z ?? 0);
        let o = MathUtils_1.MathUtils.MaxFloat,
            e = 0,
            r = !1;
        for (const n of this.GroupInfo) {
            var i, s = n[1];
            s.IsCaptain = !1, s.ResetRelativeLocation(), s.ActorComp?.Valid && (i = Vector_1.Vector.DistSquared(s
                .RelativeLocation, MonsterGroupInfo.jye), !r || o > i) && (o = i, e = s.EntityId, r = !0)
        }
        return !(!r || !this.GroupInfo.has(e) || (this.GroupInfo.get(e)
            .SetIsCaptain("更新群组队长"), this.wih = e, 0))
    }
    Q2l() {
        if (!this.CaptainInfo?.ActorComp?.Active) return !1;
        this.kAl = 0;
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.N2l)
            ?.Transform?.Rot,
            o = (MonsterGroupInfo.Gco.Set(t?.Y ?? 0, t?.Z ?? 0, t?.X ?? 0), MonsterGroupInfo.Gco.Quaternion(
                MonsterGroupInfo.jJo), this.F2l);
        let e = 0,
            r = 0;
        for (const s of this.GroupInfo) {
            var i = s[1];
            i.IsCaptain || (i.CalculateRelativeLocation(this.CaptainInfo.RelativeLocation, MonsterGroupInfo.jJo),
                o && ((0 === e || e > i.RelativeLocation.X) && (e = i.RelativeLocation.X), 0 === r || r < i
                    .RelativeLocation.X) && (r = i.RelativeLocation.X))
        }
        return o && (this.kAl = e + r), !0
    }
    K2l() {
        var t = this.CaptainInfo;
        if (!t) return !1;
        if (!this.X2l(t)) return !1;
        for (const e of this.GroupInfo) {
            var o = e[1];
            o !== t && this.X2l(o)
        }
        return !0
    }
    g20() {
        var t, o = this.CaptainInfo?.ActorComp;
        o?.Valid && this.md && (o = o.ActorLocationProxy, o = this.md.FindInputKeyClosestToWorldLocation(o), o =
            this.md.GetNearestPositionIndexAtInputKey(o), t = this.md.GetSplinePointsNum(), o < 0 || t <= o || (
                this.O2l = o))
    }
    X2l(t) {
        if (!this.md) return !1;
        let o = this.O2l;
        if ((o < 0 || o >= this.md.GetSplinePointsNum()) && (o = 0), this.md.GetDirectionAtSplinePoint(o, 1,
                MonsterGroupInfo.jye), MonsterGroupInfo.jye.Z = 0, this.V2l && MonsterGroupInfo.jye.UnaryNegation(
                MonsterGroupInfo.jye), t.PauseDirection.DeepCopy(MonsterGroupInfo.jye), t.IsCaptain) this.md
            .GetLocationAtSplinePoint(o, 1, MonsterGroupInfo.jye), t.SetPauseLocation(MonsterGroupInfo.jye,
                "UpdatePauseInfo.IsCaptain");
        else {
            if (!this.CaptainInfo?.ActorComp?.Active) return !1;
            MonsterGroupInfo.jye.Rotation(MonsterGroupInfo.Gco), MonsterGroupInfo.Lih.SetRotation(MonsterGroupInfo
                .Gco.Quaternion(MonsterGroupInfo.jJo)), this.md.GetLocationAtSplinePoint(o, 1, MonsterGroupInfo
                .jye), MonsterGroupInfo.Lih.SetLocation(MonsterGroupInfo.jye), MonsterGroupInfo.Lih.SetScale3D(
                Vector_1.Vector.OneVectorProxy), MonsterGroupInfo.Lih.TransformPosition(t.RelativeLocation,
                MonsterGroupInfo.jye), t.SetPauseLocation(MonsterGroupInfo.jye, "UpdatePauseInfo")
        }
        return !0
    }
    NAl(o) {
        var t;
        o.MoveComp && o.MoveComp.Active && !o.MoveComp.MoveController.IsMoving() && ((t = this.CaptainInfo
            ?.ActorComp) && o.PauseLocation.DeepCopy(this.p20(t, o)), t = Math.max(END_DISTANCE, o.ActorComp
            .Radius), t = {
            Position: o.PauseLocation,
            CallbackList: [t => {
                this.cR0(t, o)
            }],
            Distance: END_DISTANCE + t,
            MoveState: CharacterUnifiedStateTypes_1.ECharMoveState.Walk,
            ReturnTimeoutFailed: 3
        }, o.MoveComp.MoveController.MoveToLocation(t, void 0, "MonsterGroupInfo.MoveToInitLocation"))
    }
    cR0(t, o) {
        1 === t ? o.GroupPatrolState = 2 : 0 !== t && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42,
            "[GroupAi.Patrol] MoveToInitLocation 移动失败，就地进入巡逻", ["EntityId", o.EntityId], ["PbDataId", o
                .PbDataId
            ], ["Result", t]), o.GroupPatrolState = 2, o.ActorComp?.SetActorLocation(o.PauseLocation
            .ToUeVector(), "MoveToInitLocationCallback", !1))
    }
    VAl(t) {
        if (this.OAl !== t) {
            this.OAl = t;
            for (const e of this.GroupInfo) {
                var o = e[1];
                o.IsCaptain || (o.RelativeLocation.X *= -1, o.RelativeLocation.Y *= -1, o.RelativeLocation.X += this
                    .kAl)
            }
            this.V2l = !this.V2l
        }
    }
    STl(t) {
        return this.p20(this.CaptainInfo.ActorComp, t)
    }
    FAl(o) {
        const e = o.PatrolComp;
        e && e.Active && !e.IsInPatrol() && (e.GetIsPauseState(this.Htn) && e.StopPatrol(this.Htn, !0), e
            .StartSplineCurvePatrol(this.Htn, this.md, this.$ie, {
                DebugMode: !1,
                UseNearestPoint: !0,
                IgnorePointDirection: !0,
                ReturnFalseWhenNavigationFailed: !1,
                NoRequestServer: !0,
                OnArrivePointHandle: () => {
                    var t = this.md.GetSplinePointsNum() - 1;
                    this.O2l = o.PatrolComp.GetLastPointRawIndex(), this.F2l && this.O2l % t == 0 && (
                        this.VAl(this.O2l), t = e.IsPositiveDirection(), this.DKl(t)), this.BJo()
                },
                OnPatrolEndHandle: () => {
                    this.ExitPatrol()
                },
                OnResetLocationCallback: () => {
                    this.rh0()
                }
            }), e.IsInPatrol()) && (o.GroupPatrolState = 2, o.StateComp?.SetMoveState(
            CharacterUnifiedStateTypes_1.ECharMoveState.Walk), this.wKl = e.IsPositiveDirection(), this.UKl(
            this.wKl))
    }
    rh0() {
        for (const o of this.GroupInfo) {
            var t = o[1];
            t.IsCaptain || t.MoveComp?.MoveController.PullbackMoveToLocation()
        }
    }
    UKl(t) {
        var o, e;
        this.xKl || (this.xKl = !0, o = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(this._Dt), (e =
                Protocol_1.Aki.Protocol.Kes.create())
            .F4n = MathUtils_1.MathUtils.NumberToLong(o), e.V4n = t, Net_1.Net.Call(22211, e, () => {}), Log_1
            .Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 开始群组巡逻，通知服务器", ["管理器EntityId", this
                ._Dt
            ], ["巡逻方向", t ? "正" : "逆"]))
    }
    PKl() {
        var t, o;
        this.xKl && (this.xKl = !1, t = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(this._Dt), (o =
                Protocol_1.Aki.Protocol.Xes.create())
            .F4n = MathUtils_1.MathUtils.NumberToLong(t), Net_1.Net.Call(21531, o, () => {}), Log_1.Log
            .CheckDebug()) && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 中止群组巡逻，通知服务器", ["管理器EntityId", this
            ._Dt
        ])
    }
    DKl(t) {
        var o, e;
        this.xKl && t !== this.wKl && (this.wKl = t, o = ModelManager_1.ModelManager.CreatureModel
            .GetCreatureDataId(this._Dt), (e = Protocol_1.Aki.Protocol.Jes.create())
            .F4n = MathUtils_1.MathUtils.NumberToLong(o), e.V4n = t, Net_1.Net.Call(23106, e, () => {}), Log_1
            .Log.CheckDebug()) && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 切换群组巡逻方向，通知服务器", ["管理器EntityId",
            this._Dt
        ], ["巡逻方向", t ? "正" : "逆"])
    }
    BJo() {
        if (this.xKl)
            for (const i of this.GroupInfo) {
                var t, o, e, r = i[1];
                r.IsCaptain || r.MoveComp?.MoveController && r.IsMonster() && ((t = (o = r.ActorComp.Entity
                            .GetComponent(75))
                        .GetCurrentMoveSample())
                    .P5n = r.ActorComp.ActorLocationProxy, o.PendingMoveInfos.push(t), (e = Protocol_1.Aki
                        .Protocol.Yus.create())
                    .uhh = ModelManager_1.ModelManager.GameModeModel.IsMulti ? ModelManager_1.ModelManager
                    .OnlineModel.OwnerId : ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), e.WRs.push(o
                        .CollectPendingMoveInfos()), Net_1.Net.Send(18891, e), Info_1.Info
                    .IsBuildDevelopmentOrDebug && (o = {
                        scene_id: ModelManager_1.ModelManager.CreatureModel.GetSceneId(),
                        instance_id: ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
                        msg_id: 18891,
                        immediately: !0,
                        sub_count: e.WRs.length,
                        is_multi: ModelManager_1.ModelManager.GameModeModel.IsMulti,
                        ed: IS_WITH_EDITOR,
                        br: LogAnalyzer_1.LogAnalyzer.GetBranch()
                    }, e = JSON.stringify(o), CombatDebugController_1.CombatDebugController.DataReport(
                        "COMBAT_MESSAGE_COUNT", e)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42,
                    "[GroupAi.Patrol] 向服务器同步怪物位置", ["EntityId", r.EntityId], ["PbDataId", r.PbDataId], ["X", t
                        .P5n.X
                    ], ["Y", t.P5n.Y], ["Z", t.P5n.Z])
            }
    }
    HasMonsterInState(t) {
        for (const o of this.GroupInfo)
            if (o[1].GroupPatrolState === t) return !0;
        return !1
    }
    yH0(t) {
        let o = 0;
        for (const e of this.GroupInfo) e[1].GroupPatrolState === t && o++;
        return o
    }
    ShouldRemove() {
        if (!(this.GroupInfo.size <= 0))
            for (const t of this.GroupInfo)
                if (3 !== t[1].GroupPatrolState) return !1;
        return !0
    }
    TryAddMonster(t) {
        var o = this.C20(t);
        if (!o) return !1;
        var e = o.Entity;
        if (!this.GroupInfo.has(e.Id)) {
            this.CheckMonsterValid();
            var r = this.xKl || this.HasMonsterInState(2),
                o = new MonsterPatrolInfo(t, o, this),
                i = (this.GroupInfo.set(e.Id, o), this.H2l(r));
            if (!i) return this.GroupInfo.delete(e.Id), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                "[GroupAi.Patrol] TryAddMonster Failed", ["PbDataId", t], ["EntityId", e.Id], ["Reason",
                    "UpdateGroupInfoFailed"
                ]), !1;
            0 === o.GroupPatrolState && (o.GroupPatrolState = 1), r && this.Mzp(o.EntityId), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] TryAddMonster", ["PbDataId", t], [
                    "EntityId", e.Id
                ], ["HadPatrol", r], ["Captain", this.Ezp()], ["StateSummary", this.Izp()])
        }
        return !0
    }
    Mzp(t) {
        this.Tzp(t);
        for (const e of this.GroupInfo) {
            var o = e[1];
            1 !== o.GroupPatrolState && (o.GroupPatrolState = 1), this.f20(o, !1,
                "MonsterGroupInfo.PausePatrolForNewJoin")
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] PausePatrolForNewJoin", [
            "NewJoinEntityId", t
        ], ["Captain", this.Ezp()], ["StateSummary", this.Izp()]), this.PKl()
    }
    Tzp(t) {
        var o = this.CaptainInfo,
            e = o?.ActorComp;
        if (o && e?.Valid && e.ActorTransform)
            for (const i of this.GroupInfo) {
                var r = i[1];
                r.EntityId !== t ? r.SetPauseLocation(r.ActorComp.ActorLocationProxy,
                    "UpdateWaitLocationForNewJoin.原地") : (r.SetPauseLocation(this.p20(e, r),
                    "UpdateWaitLocationForNewJoin"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                    "[GroupAi.Patrol] UpdateWaitLocationForNewJoin 计算新坐标", ["PbDataId", r.PbDataId], [
                        "EntityId", r.EntityId
                    ], ["IsNewJoin", !0], ["CurrentLocation", r.ActorComp?.ActorLocationProxy], [
                        "PauseLocation", r.PauseLocation
                    ], ["CaptainInfo", this.Ezp()], ["RelativeLocation", r.RelativeLocation]))
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42,
                "[GroupAi.Patrol] 巡逻中补人时队长无效，跳过本次追位计算（等待 Watchdog 自愈）", ["CaptainInfo", this.Ezp()], [
                    "NewJoinEntityId", t
                ], ["StateSummary", this.Izp()])
    }
    C20(t) {
        var o = new Array,
            t = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(t, o), o[0]?.Entity);
        if (t) {
            o = t.GetComponent(3), t = t.GetComponent(50);
            if (o?.Active && t?.Active) return o
        }
    }
    f20(t, o, e) {
        t.IsCaptain ? t.PatrolComp?.Active && t.PatrolComp.IsInPatrol() && (o ? t.PatrolComp.StopPatrol(this.Htn) :
                t.PatrolComp.PausePatrol(this.Htn, exports.MONSTER_GROUP_PATROL_KEY)) : t.MoveComp?.Active && t
            .MoveComp.MoveController.IsMoving() && t.MoveComp.MoveController.StopMove(e)
    }
    p20(t, o) {
        return MonsterGroupInfo.Lih.FromUeTransform(t.ActorTransform), MonsterGroupInfo.Lih.TransformPosition(o
                .RelativeLocation, MonsterGroupInfo.jye), MonsterGroupInfo.jye.Z -= t.HalfHeight, MonsterGroupInfo
            .jye
    }
    Izp() {
        return `None=${this.yH0(0)}, ` + `Ready=${this.yH0(1)}, ` + `Patrol=${this.yH0(2)}, ` +
            `StopPatrol=${this.yH0(3)}, ` + "MonsterCount=" + this.GroupInfo.size
    }
    Ezp() {
        var t = this.CaptainInfo;
        return t ? `CaptainPbDataId=${t.PbDataId}, CaptainEntityId=` + t.EntityId : "Captain=None"
    }
}(exports.MonsterGroupInfo = MonsterGroupInfo)
.jye = Vector_1.Vector.Create(), MonsterGroupInfo.Lih = Transform_1.Transform.Create(), MonsterGroupInfo.Gco = Rotator_1
    .Rotator.Create(), MonsterGroupInfo.jJo = Quat_1.Quat.Create();
//# sourceMappingURL=MonsterGroupPatrolModel.js.map
