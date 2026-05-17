"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterGroupInfo = exports.MonsterPatrolInfo = exports.MonsterGroupPatrolModel = exports.MONSTER_GROUP_PATROL_KEY = void 0;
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
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterUnifiedStateTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    CombatDebugController_1 = require("../../Utils/CombatDebugController"),
    REPARAM_STEPS = 6,
    END_DISTANCE = 30,
    DEFAULT_TURN_SPEED = 120,
    IS_WITH_EDITOR = cpp_1.KuroApplication.IsWithEditor() ? 1 : void 0;
exports.MONSTER_GROUP_PATROL_KEY = "MonsterGroupPatrol";
class MonsterGroupPatrolModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.MonsterPbDataIdList = new Set, this.MonsterEntityInfoMap = new Map, this.MonsterGroups = new Map
    }
    OnInit() {
        return !0
    }
    OnClear() {
        return this.MonsterPbDataIdList.clear(), this.MonsterEntityInfoMap.clear(), this.MonsterGroups.clear(), !0
    }
    RecordMonsterPbDataId(t) {
        this.MonsterPbDataIdList.has(t) || this.MonsterPbDataIdList.add(t)
    }
    IsMonsterInGroup(t) {
        return this.MonsterPbDataIdList.has(t)
    }
    RemoveMonsterGroup(t) {
        if (this.MonsterGroups.has(t)) {
            var o = this.MonsterGroups.get(t);
            for (const r of o.GroupInfo) this.MonsterPbDataIdList.delete(r[1].PbDataId), this.MonsterEntityInfoMap.delete(r[1].EntityId);
            o.Clear(), this.MonsterGroups.delete(t)
        }
    }
    GetMonsterGroup(t) {
        if (this.MonsterGroups.size) return this.MonsterGroups.get(t)
    }
    GetMonsterInfoByEntityId(t) {
        return this.MonsterEntityInfoMap.get(t)
    }
    TryAddMonsterToGroup(t, o) {
        t = this.MonsterGroups.get(t);
        if (!t) return !1;
        if (!t.TryAddMonster(o)) return !1;
        for (const e of t.GroupInfo) {
            var r = e[1];
            if (r.PbDataId === o) {
                this.MonsterEntityInfoMap.set(r.EntityId, r);
                break
            }
        }
        return !0
    }
    GenerateAddMonsterGroup(t, o, r) {
        o = this.k2l(t, o, r);
        return o ? (this.MonsterGroups.set(t, o), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 42, "[GroupAi.Patrol] 等实体加载完后没有GroupInfo"), !1)
    }
    k2l(t, o, r) {
        var e = new MonsterGroupInfo(t);
        if (e.Init(o, r)) {
            for (const s of e.GroupInfo) {
                var i = s[1];
                0 === i.GroupPatrolState && (i.GroupPatrolState = 1), this.MonsterEntityInfoMap.set(i.EntityId, i)
            }
            return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGeneratedMonsterPatrolGroup, t), e
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 初始化失败，不进行群组游荡")
    }
}
exports.MonsterGroupPatrolModel = MonsterGroupPatrolModel;
class MonsterPatrolInfo {
    constructor(t, o, r) {
        this.PbDataId = 0, this.EntityId = 0, this.IsCaptain = !1, this.EntityType = Protocol_1.Aki.Protocol.kks.Proto_Monster, this.PauseLocation = Vector_1.Vector.Create(), this.PauseDirection = Vector_1.Vector.Create(), this.RelativeLocation = Vector_1.Vector.Create(), this.Group = void 0, this.ActorComp = void 0, this.MoveComp = void 0, this.PatrolComp = void 0, this.StateComp = void 0, this.Tih = 0, this.PbDataId = t, this.EntityId = o.Entity.Id, this.EntityType = o.CreatureData.GetEntityType(), this.ActorComp = o, this.MoveComp = this.ActorComp.Entity.GetComponent(50), this.Group = r
    }
    get GroupPatrolState() {
        return this.Tih
    }
    set GroupPatrolState(t) {
        t !== this.Tih && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] ChangeGroupPatrolState", ["PbDataId", this.ActorComp?.CreatureData?.GetPbDataId()], ["EntityId", this.ActorComp?.Entity?.Id], ["Old", this.YHp(this.Tih)], ["New", this.YHp(t)], ["CaptainPbDataId", this.Group?.CaptainInfo?.PbDataId ?? 0]), this.Group.ChangeInfoPatrolStateInternal(this.Tih, t), this.Tih = t)
    }
    IsMonster() {
        return this.EntityType === Protocol_1.Aki.Protocol.kks.Proto_Monster
    }
    ResetRelativeLocation() {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.PbDataId);
        this.RelativeLocation.Set(t?.Transform?.Pos.X ?? 0, t?.Transform?.Pos.Y ?? 0, t?.Transform?.Pos.Z ?? 0)
    }
    SetIsCaptain(t) {
        this.IsCaptain = !0, this.PatrolComp = this.ActorComp.Entity.GetComponent(53), this.StateComp = this.ActorComp.Entity.GetComponent(113), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] SetIsCaptain", ["Reason", t], ["PbDataId", this.ActorComp?.CreatureData?.GetPbDataId()], ["EntityId", this.ActorComp?.Entity?.Id])
    }
    CalculateRelativeLocation(t, o) {
        this.IsCaptain || (MonsterPatrolInfo.Lih.Set(t, o, Vector_1.Vector.OneVectorProxy), MonsterPatrolInfo.Lih.InverseTransformPosition(this.RelativeLocation, this.RelativeLocation), this.RelativeLocation.Z = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 更新相对队长坐标", ["PbDataId", this.ActorComp?.CreatureData?.GetPbDataId()], ["EntityId", this.ActorComp?.Entity?.Id], ["RelativeLocation", this.RelativeLocation]))
    }
    YHp(t) {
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
}(exports.MonsterPatrolInfo = MonsterPatrolInfo).Lih = Transform_1.Transform.Create();
class MonsterGroupInfo {
    constructor(t) {
        this.O2l = 0, this.wih = -1, this.GAl = 0, this.kAl = 0, this.Aih = [], this.GroupInfo = new Map, this.xKl = !1, this.zHp = !1, this._Dt = 0, this.N2l = 0, this.Htn = 0, this.md = void 0, this.$ie = void 0, this.F2l = !1, this.OAl = 0, this.V2l = !1, this.wKl = !1, this._Dt = t
    }
    get CaptainInfo() {
        if (this.GroupInfo.has(this.wih)) return this.GroupInfo.get(this.wih)
    }
    Init(t, o) {
        return this.N2l = t.Option.Leader, this.kih(o), !!this.Oih(t.Option.SplineEntityId) && this.H2l()
    }
    H2l(t = !1) {
        if (this.j2l(), t && this.GroupInfo.has(this.wih)) {
            for (const o of this.GroupInfo) o[1].IsCaptain = !1, o[1].ResetRelativeLocation();
            this.GroupInfo.get(this.wih).SetIsCaptain("暂时固定队长")
        } else if (!this.W2l()) return !1;
        return this.Q2l(), this.K2l(), !0
    }
    Clear() {
        this.ExitPatrol(), this.GroupInfo.clear(), this.$ie = void 0, this.md = void 0
    }
    CheckMonsterValid() {
        MonsterGroupInfo.$2l.length = 0;
        for (const o of this.GroupInfo) {
            var t = o[1];
            t.ActorComp?.Valid && t.MoveComp?.Valid || (MonsterGroupInfo.$2l.push(t.EntityId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 实体不合法了去掉", ["PbDataId", t.PbDataId]))
        }
        if (0 < MonsterGroupInfo.$2l.length) {
            for (const r of MonsterGroupInfo.$2l) this.GroupInfo.delete(r);
            if (0 === this.GroupInfo.size) return !1;
            this.H2l()
        }
        return !0
    }
    GetAllMonsterInState() {
        for (let t = 0; t < 4; t++)
            if (this.Aih[t] === this.GAl) return t;
        return 4
    }
    ChangeInfoPatrolStateInternal(t, o) {
        this.Aih[t]--, this.Aih[o]++
    }
    ReadyToStartPatrol() {
        for (const o of this.GroupInfo) {
            var t = o[1];
            1 === t.GroupPatrolState && this.NAl(t)
        }
    }
    PausePatrol() {
        for (const o of this.GroupInfo) {
            var t = o[1];
            2 === t.GroupPatrolState && (t.GroupPatrolState = 1, this.X2l(t), t.IsCaptain ? t.PatrolComp?.PausePatrol(this.Htn, exports.MONSTER_GROUP_PATROL_KEY) : t.MoveComp?.MoveController.StopMove())
        }
        this.PKl()
    }
    ExitPatrol() {
        for (const o of this.GroupInfo) {
            var t = o[1];
            2 === t.GroupPatrolState && (t.GroupPatrolState = 3, t.IsCaptain ? t.PatrolComp?.StopPatrol(this.Htn) : t.MoveComp?.MoveController.StopMove())
        }
        this.PKl()
    }
    CheckMonsterMoveSpeed() {
        let t = CharacterUnifiedStateTypes_1.ECharMoveState.Walk;
        this.CaptainInfo?.StateComp && (t = this.CaptainInfo?.StateComp?.MoveState);
        for (const s of this.GroupInfo) {
            const n = s[1];
            var o, r, e, i;
            n.IsCaptain ? this.FAl(n) : (r = n.MoveComp?.MoveController) && (o = Math.min(END_DISTANCE, .5 * n.ActorComp.Radius), i = r.GetMoveToLocationLogic()?.GetCurrentDistance() ?? -1, e = (this.$ie?.Option.Type === IComponent_1.ESplineType.Patrol ? this.$ie.Option.TurnSpeed : DEFAULT_TURN_SPEED) ?? DEFAULT_TURN_SPEED, i < 0 ? (e = {
                Position: this.STl(n),
                ReferencePosition: () => this.STl(n),
                Distance: END_DISTANCE + o,
                MoveState: t,
                ReturnTimeoutFailed: 3,
                TurnSpeed: e
            }, r.NavigateMoveToLocation(e)) : (r = .02 * MathUtils_1.MathUtils.Clamp(i - 50 - o, -50, 300) * .125 + .875, n.IsMonster() ? (e = n.ActorComp?.Owner) instanceof UE.Character && e.SetAnimRootMotionTranslationScale(r) : (i = n.Group?.CaptainInfo?.MoveComp?.CharacterMovement?.GetMaxSpeed() ?? 100, n.MoveComp?.SetMaxSpeed(i * r))))
        }
    }
    kih(t) {
        var o = new Array;
        for (const s of t) {
            ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(s, o);
            var r = o[0]?.Entity,
                e = r?.GetComponent(3),
                i = r?.GetComponent(50);
            r && e ? i ? (i = new MonsterPatrolInfo(s, e, this), this.GroupInfo.set(r.Id, i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42, "[GroupAi.Patrol] 实体没有移动组件", ["PbDataId", s]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42, "[GroupAi.Patrol] 没有实体", ["PbDataId", s])
        }
    }
    Oih(t) {
        var o, r, e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        return e ? (o = (0, IComponent_1.getComponent)(e.ComponentsData, "SplineComponent")) && o.Option.Points ? o.Option.Points.length < 2 ? (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[GroupAi.Patrol] 群组巡逻样条点数量小于2", ["SplineEntityId", t]), !1) : ((r = new SplineCurve_1.SplineCurve(REPARAM_STEPS)).InitPoints(o.Option.Points), e.Transform && r.SetSplineTransform(e.Transform, !1), this.Htn = t, this.md = r, (this.$ie = o).Option.Type === IComponent_1.ESplineType.Patrol && o.Option.CycleOption?.Type === IComponent_1.EPatrolCycleMode.Loop && (this.F2l = o.Option.CycleOption.IsCircle), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[GroupAi.Patrol] 无法找到样条组件配置", ["SplineEntityId", t]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[GroupAi.Patrol] 无法找到SplineEntityData", ["SplineEntityId", t]), !1)
    }
    j2l() {
        for (let t = this.Aih.length = 0; t < 4; t++) this.Aih.push(0);
        for (const o of this.GroupInfo) {
            var t = o[1];
            this.Aih[t.GroupPatrolState] = this.Aih[t.GroupPatrolState] + 1
        }
        this.GAl = this.GroupInfo.size
    }
    W2l() {
        this.wih = -1;
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.N2l)?.Transform?.Pos;
        MonsterGroupInfo.jye.Set(t?.X ?? 0, t?.Y ?? 0, t?.Z ?? 0);
        let o = MathUtils_1.MathUtils.MaxFloat,
            r = 0;
        for (const s of this.GroupInfo) {
            var e = s[1],
                i = (e.IsCaptain = !1, e.ResetRelativeLocation(), Vector_1.Vector.DistSquared(e.RelativeLocation, MonsterGroupInfo.jye));
            o > i && (o = i, r = e.EntityId)
        }
        return !!this.GroupInfo.has(r) && (this.GroupInfo.get(r).SetIsCaptain("更新群组队长"), this.wih = r, !0)
    }
    Q2l() {
        if (this.CaptainInfo?.ActorComp) {
            let t = 0,
                o = 0;
            this.kAl = 0;
            var r = ModelManager_1.ModelManager.CreatureModel.GetEntityData(this.N2l)?.Transform?.Rot;
            MonsterGroupInfo.Gco.Set(r?.Y ?? 0, r?.Z ?? 0, r?.X ?? 0), MonsterGroupInfo.Gco.Quaternion(MonsterGroupInfo.jJo);
            for (const i of this.GroupInfo) {
                var e = i[1];
                !e.IsCaptain && (e.CalculateRelativeLocation(this.CaptainInfo.RelativeLocation, MonsterGroupInfo.jJo), (0 === t || t > e.RelativeLocation.X) && (t = e.RelativeLocation.X), 0 === o || o < e.RelativeLocation.X) && (o = e.RelativeLocation.X)
            }
            this.kAl = t + o
        }
    }
    K2l() {
        for (const o of this.GroupInfo) {
            var t = o[1];
            this.X2l(t)
        }
    }
    X2l(t) {
        let o = this.O2l;
        (o < 0 || o >= this.md.GetSplinePointsNum()) && (o = 0), this.md.GetDirectionAtSplinePoint(o, 1, MonsterGroupInfo.jye), MonsterGroupInfo.jye.Z = 0, this.V2l && MonsterGroupInfo.jye.UnaryNegation(MonsterGroupInfo.jye), t.PauseDirection.DeepCopy(MonsterGroupInfo.jye), t.IsCaptain ? this.md.GetLocationAtSplinePoint(o, 1, MonsterGroupInfo.jye) : (MonsterGroupInfo.jye.Rotation(MonsterGroupInfo.Gco), MonsterGroupInfo.Lih.SetRotation(MonsterGroupInfo.Gco.Quaternion(MonsterGroupInfo.jJo)), this.md.GetLocationAtSplinePoint(o, 1, MonsterGroupInfo.jye), MonsterGroupInfo.Lih.SetLocation(MonsterGroupInfo.jye), MonsterGroupInfo.Lih.SetScale3D(Vector_1.Vector.OneVectorProxy), MonsterGroupInfo.Lih.TransformPosition(t.RelativeLocation, MonsterGroupInfo.jye)), t.PauseLocation.DeepCopy(MonsterGroupInfo.jye)
    }
    NAl(t) {
        t.MoveComp && !t.MoveComp.MoveController.IsMoving() && t.MoveComp.MoveController.MoveToLocation({
            Position: t.PauseLocation,
            CallbackList: [() => {
                t.GroupPatrolState = 2
            }],
            Distance: END_DISTANCE,
            MoveState: CharacterUnifiedStateTypes_1.ECharMoveState.Walk,
            ReturnTimeoutFailed: 3
        })
    }
    VAl(t) {
        if (this.OAl !== t) {
            this.OAl = t;
            for (const r of this.GroupInfo) {
                var o = r[1];
                o.IsCaptain || (o.RelativeLocation.X *= -1, o.RelativeLocation.Y *= -1, o.RelativeLocation.X += this.kAl)
            }
            this.V2l = !this.V2l
        }
    }
    STl(t) {
        return MonsterGroupInfo.Lih.FromUeTransform(this.CaptainInfo.ActorComp.ActorTransform), MonsterGroupInfo.Lih.TransformPosition(t.RelativeLocation, MonsterGroupInfo.jye), MonsterGroupInfo.jye.Z -= this.CaptainInfo.ActorComp.HalfHeight, MonsterGroupInfo.jye
    }
    FAl(o) {
        const r = o.PatrolComp;
        var t;
        r && !r.IsInPatrol() && (!r || r.GetIsPauseState(this.Htn) ? (o.GroupPatrolState = 2, r.ResumePatrol(this.Htn, exports.MONSTER_GROUP_PATROL_KEY), t = r.IsPositiveDirection(), this.UKl(t)) : (t = {
            DebugMode: !1,
            UseNearestPoint: !0,
            IgnorePointDirection: !0,
            ReturnFalseWhenNavigationFailed: !1,
            NoRequestServer: !0,
            OnArrivePointHandle: () => {
                var t = this.md.GetSplinePointsNum() - 1;
                this.O2l = o.PatrolComp.GetLastPointRawIndex(), this.F2l && this.O2l % t == 0 && (this.VAl(this.O2l), t = r.IsPositiveDirection(), this.DKl(t)), this.BJo()
            },
            OnPatrolEndHandle: () => {
                this.ExitPatrol()
            }
        }, o.GroupPatrolState = 2, r.StartSplineCurvePatrol(this.Htn, this.md, this.$ie, t), this.wKl = r.IsPositiveDirection(), this.UKl(this.wKl)))
    }
    UKl(t) {
        var o, r;
        this.xKl || (this.xKl = !0, o = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(this._Dt), (r = Protocol_1.Aki.Protocol.Kes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(o), r.V4n = t, Net_1.Net.Call(22211, r, () => {}), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 开始群组巡逻，通知服务器", ["管理器EntityId", this._Dt], ["巡逻方向", t ? "正" : "逆"]))
    }
    PKl() {
        var t, o;
        this.xKl && (this.xKl = !1, t = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(this._Dt), (o = Protocol_1.Aki.Protocol.Xes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(t), Net_1.Net.Call(21531, o, () => {}), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 中止群组巡逻，通知服务器", ["管理器EntityId", this._Dt])
    }
    DKl(t) {
        var o, r;
        this.xKl && t !== this.wKl && (this.wKl = t, o = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(this._Dt), (r = Protocol_1.Aki.Protocol.Jes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(o), r.V4n = t, Net_1.Net.Call(23106, r, () => {}), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 切换群组巡逻方向，通知服务器", ["管理器EntityId", this._Dt], ["巡逻方向", t ? "正" : "逆"])
    }
    BJo() {
        if (this.xKl)
            for (const i of this.GroupInfo) {
                var t, o, r, e = i[1];
                e.IsCaptain || e.MoveComp?.MoveController && e.IsMonster() && ((t = (o = e.ActorComp.Entity.GetComponent(75)).GetCurrentMoveSample()).P5n = e.ActorComp.ActorLocationProxy, o.PendingMoveInfos.push(t), (r = Protocol_1.Aki.Protocol.Yus.create()).uhh = ModelManager_1.ModelManager.GameModeModel.IsMulti ? ModelManager_1.ModelManager.OnlineModel.OwnerId : ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), r.WRs.push(o.CollectPendingMoveInfos()), Net_1.Net.Send(18891, r), Info_1.Info.IsBuildDevelopmentOrDebug && (o = {
                    scene_id: ModelManager_1.ModelManager.CreatureModel.GetSceneId(),
                    instance_id: ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
                    msg_id: 18891,
                    immediately: !0,
                    sub_count: r.WRs.length,
                    is_multi: ModelManager_1.ModelManager.GameModeModel.IsMulti,
                    ed: IS_WITH_EDITOR,
                    br: LogAnalyzer_1.LogAnalyzer.GetBranch()
                }, r = JSON.stringify(o), CombatDebugController_1.CombatDebugController.DataReport("COMBAT_MESSAGE_COUNT", r)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 向服务器同步怪物位置", ["EntityId", e.EntityId], ["PbDataId", e.PbDataId], ["X", t.P5n.X], ["Y", t.P5n.Y], ["Z", t.P5n.Z])
            }
    }
    HasMonsterInState(t) {
        return 0 < this.Aih[t]
    }
    ShouldRemove() {
        return this.GroupInfo.size <= 0 || this.Aih[3] === this.GAl
    }
    TryAddMonster(t) {
        var o = new Array,
            o = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(t, o), o[0]),
            o = o?.Entity,
            r = o?.GetComponent(3),
            e = o?.GetComponent(50);
        if (!o || !r || !e) return !1;
        if (!this.GroupInfo.has(o.Id)) {
            var e = this.xKl || this.HasMonsterInState(2),
                r = new MonsterPatrolInfo(t, r, this),
                i = (r.GroupPatrolState = 1, this.GroupInfo.set(o.Id, r), this.H2l(e));
            if (!i) return this.GroupInfo.delete(o.Id), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] TryAddMonster Failed", ["PbDataId", t], ["EntityId", o.Id], ["Reason", "UpdateGroupInfoFailed"]), !1;
            e && (this.zHp = !0, this.JHp(r.EntityId)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] TryAddMonster", ["PbDataId", t], ["EntityId", o.Id], ["HadPatrol", e], ["NeedRefresh", this.zHp], ["CaptainBeforePbDataId", this.CaptainInfo?.PbDataId], ["CaptainBeforeEntityId", this.CaptainInfo?.EntityId]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] DebugSummary", ["CaptainAfterInfo", this.ZHp()], ["StateSummary", this.ejp()])
        }
        return !0
    }
    JHp(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] PausePatrolForNewJoin Begin", ["NewJoinEntityId", t], ["NewJoinPbDataId", this.GroupInfo.get(t)?.PbDataId ?? 0], ["CaptainBefore", this.ZHp()], ["StateSummaryBefore", this.ejp()]), this.tjp(t);
        for (const r of this.GroupInfo) {
            var o = r[1];
            1 !== o.GroupPatrolState && (o.GroupPatrolState = 1), o.IsCaptain ? o.PatrolComp?.PausePatrol(this.Htn, exports.MONSTER_GROUP_PATROL_KEY) : o.MoveComp?.MoveController.StopMove()
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] PausePatrolForNewJoin End", ["NewJoinEntityId", t], ["StateSummaryAfter", this.ejp()]), this.PKl()
    }
    tjp(t) {
        var o = this.CaptainInfo,
            r = o?.ActorComp;
        if (o && r) {
            MonsterGroupInfo.Lih.FromUeTransform(r.ActorTransform);
            for (const i of this.GroupInfo) {
                var e = i[1];
                e.EntityId !== t ? e.PauseLocation.DeepCopy(e.ActorComp.ActorLocationProxy) : (MonsterGroupInfo.Lih.TransformPosition(e.RelativeLocation, MonsterGroupInfo.jye), MonsterGroupInfo.jye.Z -= r.HalfHeight, e.PauseLocation.DeepCopy(MonsterGroupInfo.jye), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] UpdateWaitLocationForNewJoin 计算新坐标", ["PbDataId", e.PbDataId], ["EntityId", e.EntityId], ["IsNewJoin", !0], ["CurrentLocation", e.ActorComp?.ActorLocationProxy], ["PauseLocation", e.PauseLocation], ["CaptainInfo", this.ZHp()], ["RelativeLocation", e.RelativeLocation]))
            }
        }
    }
    RefreshCaptainAfterRegroup() {
        this.zHp && !this.HasMonsterInState(1) && this.H2l(!1) && (this.zHp = !1)
    }
    ejp() {
        return `None=${this.Aih[0]??0}, ` + `Ready=${this.Aih[1]??0}, ` + `Patrol=${this.Aih[2]??0}, ` + `StopPatrol=${this.Aih[3]??0}, ` + "MonsterCount=" + this.GAl
    }
    ZHp() {
        var t = this.CaptainInfo;
        return t ? `CaptainPbDataId=${t.PbDataId}, CaptainEntityId=` + t.EntityId : "Captain=None"
    }
}(exports.MonsterGroupInfo = MonsterGroupInfo).$2l = [], MonsterGroupInfo.jye = Vector_1.Vector.Create(), MonsterGroupInfo.Lih = Transform_1.Transform.Create(), MonsterGroupInfo.Gco = Rotator_1.Rotator.Create(), MonsterGroupInfo.jJo = Quat_1.Quat.Create();
//# sourceMappingURL=MonsterGroupPatrolModel.js.map