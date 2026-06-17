"use strict";
var CharacterHoldingHandsComponent_1, __decorate = this && this.__decorate || function (t, i, s, e) {
    var n, h = arguments.length,
        o = h < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, s, e);
    else
        for (var r = t.length - 1; 0 <= r; r--)(n = t[r]) && (o = (h < 3 ? n(o) : 3 < h ? n(i, s, o) : n(i, s)) ||
            o);
    return 3 < h && o && Object.defineProperty(i, s, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterHoldingHandsComponent = exports.HoldingHandsParams = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    InputController_1 = require("../../../../Input/InputController"),
    InputEnums_1 = require("../../../../Input/InputEnums"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    HoldingHandsController_1 = require("../../../../Module/HoldHands/HoldingHandsController"),
    HoldingHandsUtils_1 = require("../../../../Module/HoldHands/HoldingHandsUtils"),
    CharacterNameDefines_1 = require("../CharacterNameDefines"),
    CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes"),
    SKILL_ID_INVITATION_START = 401101,
    SKILL_ID_INVITATION_END = 401102,
    listenSkillIds = new Set([SKILL_ID_INVITATION_START, SKILL_ID_INVITATION_END]),
    disableInputTagIds = [-542518289, -541178966, -732810197, 581080458, -1802431900, -469423249, 766688429, -
        1752099043, -1697149502
    ];
class HoldingHandsParams {
    constructor(t) {
        var i;
        this.Debug = !1, this.ReachableTag = 0, this.InvitingTags = [], this.LeadingTags = [], this
            .FollowingTags = [], this.DisableTags = [], this.EndTime = 5, this.LongPressDuration = 1, this
            .IkAlphaDamping = 500, this.BindVecDamping = 100, this.BindVecDampingInvitation = 400, this
            .WalkRotateSpeedMax = 180, this.RunRotateSpeedMax = 180, this.InputScaleRun = 1, this.YawRange = {
                Min: -90,
                Max: 90
            }, this.PitchRange = {
                Min: -90,
                Max: 90
            }, this.ShoulderYawRange = {
                Min: -90,
                Max: 90
            }, this.ShoulderPitchRange = {
                Min: -90,
                Max: 90
            }, this.ReachableExtraAngle = 5, this.BindDistanceUnReachable = 10, this.BindDistanceReachable = 30,
            this.UnReachableDistanceScale = .8, this.ReachableDistanceScale = 1, this
            .ShoulderDeltaHeightUnReachable = 35, this.ShoulderDeltaHeightReachable = 40, this.LeaderHitPriority =
            50, this.FollowerHitPriority = 49, this.LeaderMass = 90, this.FollowerMass = 60, this
            .InvitationDistance = 83, this.InvitationDistanceTolerance = 5, this.InvitationEndDistance = 55, this
            .InvitationEndDistanceTolerance = 0, this.InvitationEndMoveSpeed = 50, this.InvitationTurnSpeed = 200,
            this.HandMinAngle = 45, this.LeaderBindPosScale = 1, this.FollowerBindPosScale = 1, this
            .BindPosDistance = 2, this.KeepFollowingDa = void 0, t && (this.Debug = t.Debug, this.ReachableTag = t
                .牵手范围内.TagId, this.InvitingTags = GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(t.邀请中),
                this.LeadingTags = GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(t.牵手中), this
                .FollowingTags = GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(t.被牵手中), this
                .DisableTags = GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(t.牵手禁止), this.EndTime = t
                .超时终止时长, this.LongPressDuration = t.长按退出时长, this.IkAlphaDamping = t.进出牵手阻尼, this.BindVecDamping = t
                .牵手点阻尼, this.WalkRotateSpeedMax = t.走路最大旋转速度, this.RunRotateSpeedMax = t.跑步最大旋转速度, this
                .InputScaleRun = t.跑步速度缩放, i = t.牵手点偏转角范围, this.YawRange = i ? {
                    Min: i.LowerBound.Value,
                    Max: i.UpperBound.Value
                } : {
                    Min: -90,
                    Max: 90
                }, i = t.牵手点俯仰角范围, this.PitchRange = i ? {
                    Min: i.LowerBound.Value,
                    Max: i.UpperBound.Value
                } : {
                    Min: -90,
                    Max: 90
                }, i = t.肩部偏转角范围, this.ShoulderYawRange = i ? {
                    Min: i.LowerBound.Value,
                    Max: i.UpperBound.Value
                } : {
                    Min: -90,
                    Max: 90
                }, i = t.肩部俯仰角范围, this.ShoulderPitchRange = i ? {
                    Min: i.LowerBound.Value,
                    Max: i.UpperBound.Value
                } : {
                    Min: -90,
                    Max: 90
                }, this.ReachableExtraAngle = t.范围内额外角度, this.BindDistanceUnReachable = t.范围外牵手点最大距离, this
                .BindDistanceReachable = t.范围内牵手点最大距离, this.ReachableDistanceScale = t.范围内可达距离缩放, this
                .UnReachableDistanceScale = t.范围外可达距离缩放, this.ShoulderDeltaHeightReachable = t.范围内肩部最大高度差, this
                .ShoulderDeltaHeightUnReachable = t.范围外肩部最大高度差, this.LeaderHitPriority = t.牵手者碰撞优先级, this
                .FollowerHitPriority = t.被牵手者碰撞优先级, this.LeaderMass = t.牵手者质量, this.FollowerMass = t.被牵手者质量, this
                .InvitationDistance = t.邀请距离, this.InvitationDistanceTolerance = t.邀请距离容差, this
                .InvitationEndDistance = t.邀请结束距离, this.InvitationEndDistanceTolerance = t.邀请结束距离容差, this
                .InvitationEndMoveSpeed = t.邀请结束移动速度, this.InvitationTurnSpeed = t.邀请旋转速度, this
                .BindVecDampingInvitation = t.邀请时牵手点阻尼, this.HandMinAngle = t.手掌最小夹角, this.LeaderBindPosScale = t
                .牵手者牵手点位置缩放, this.FollowerBindPosScale = t.被牵手者牵手点位置缩放, this.BindPosDistance = t.贴合距离, this
                .KeepFollowingDa = t.跟随配置)
    }
}
exports.HoldingHandsParams = HoldingHandsParams;
let CharacterHoldingHandsComponent = CharacterHoldingHandsComponent_1 =
    class CharacterHoldingHandsComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.AnimInstance = void 0, this.SkelMesh = void 0, this.TraceElement = void 0,
                this.ActorComp = void 0, this.Lie = void 0, this.oRe = void 0, this.I5r = void 0, this.MoveComp =
                void 0, this.EIe = void 0, this.cBe = void 0, this.Bhh = void 0, this.IX1 = new Map, this.zKu =
                new Map, this.cz = Vector_1.Vector.Create(), this.fz = Vector_1.Vector.Create(), this.YJo = Vector_1
                .Vector.Create(), this.aO1 = !1, this.E_d = !1, this.nPd = void 0, this.I_d = void 0, this.Hpd =
                void 0, this.$pd = void 0, this.CanSkillInterrupt = !0, this.hzd = !1, this.h4f = !1, this.e6d =
                void 0, this.bJe = (t, i) => {
                    listenSkillIds.has(i) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 82,
                            "[CharacterHoldingHandsComponent.OnSkillEnd]", ["entityId", t], ["skillId", i]),
                        i === SKILL_ID_INVITATION_END) && this.OnInvitationAnimEnd()
                }, this.S7u = (t, i) => {
                    t === this.Entity.Id && listenSkillIds.has(i) && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Character", 82, "[CharacterHoldingHandsComponent.OnSillEndByInterrupt]", [
                            "entityId", t
                        ], ["skillId", i]), this.CanSkillInterrupt) && this.ReleaseAllHands("邀请技能被打断")
                }, this.OnStateInherit = (t, i) => {
                    if (t?.Valid && !i) {
                        var s = t.GetComponent(332);
                        if (s)
                            for (const r of this.zKu) {
                                var e = r[0],
                                    n = r[1],
                                    h = this.Model?.GetRelation(n);
                                if (h) {
                                    var o = h instanceof HoldingHandsUtils_1.Binding;
                                    let t = !1;
                                    h.Follower === this ? (h.Follower = s, o && (h.FollowerRuntime = s
                                            .GetHandRuntime(e), h.FollowerRuntime.IkTarget.Alpha = 1)) : h
                                        .Leader === this && (h.Leader = s, o && (h.LeaderRuntime = s.GetHandRuntime(
                                            e), h.LeaderRuntime.IkTarget.Alpha = 1), t = !0), s.OnAddBinding(e, n, !
                                            1), this.OnDeleteRelation(e, t, !1)
                                }
                            }
                    }
                }, this.xie = () => {
                    this.ReleaseAllHands("换人")
                }, this.bpr = () => {
                    this.ReleaseAllHands("传送开始")
                }
        }
        get Params() {
            return CharacterHoldingHandsComponent_1.k2u || (CharacterHoldingHandsComponent_1.k2u =
                CharacterHoldingHandsComponent_1.LoadCommonParams()), CharacterHoldingHandsComponent_1.k2u
        }
        get KeepFollowingConfig() {
            return !this.e6d && this.Params.KeepFollowingDa && (this.e6d = ResourceSystem_1.ResourceSystem.Load(this
                .Params.KeepFollowingDa.ToAssetPathName(), UE.BP_KeepFollowingConfig_C)), this.e6d
        }
        OnStart() {
            this.EIe = this.Entity.CheckGetComponent(0);
            var t = this.EIe.GetEntityType();
            return t !== Protocol_1.Aki.Protocol.kks.Proto_Monster || this.EIe.IsCharacterMonster() ? (this.aO1 =
                t === Protocol_1.Aki.Protocol.kks.Proto_Player, this.ActorComp = this.Entity.CheckGetComponent(
                    3), this.oRe = this.Entity.CheckGetComponent(191), this.Lie = this.Entity.CheckGetComponent(
                    221), this.I5r = this.Entity.CheckGetComponent(114), this.MoveComp = this.Entity
                .CheckGetComponent(50), this.cBe = this.Entity.GetComponent(44), this.SkelMesh = this.ActorComp
                ?.Actor.Mesh, this.AnimInstance = this.oRe?.MainAnimInstance) : this.Disable(
                "[CharacterHoldingHandsComponent.OnStart]"), !0
        }
        OnActivate() {
            var t, i = this.oRe?.MainAnimInstance;
            UE.KuroStaticLibrary.IsObjectClassByName(i, CharacterNameDefines_1.CharacterNameDefines
                .ABP_BASEROLENPC) || UE.KuroStaticLibrary.IsObjectClassByName(i, CharacterNameDefines_1
                    .CharacterNameDefines.ABP_BASEROLE) ? this.EIe?.HoldHandTargetEntityId && !this.EIe
                ?.HoldHandIsFollow && (i = this.EIe.GetCreatureDataId()
                    .toString() + this.EIe?.HoldHandTargetEntityId.toString(), t = (ModelManager_1.ModelManager
                        .CreatureModel?.GetEntity(this.EIe?.HoldHandTargetEntityId))
                    ?.Entity?.GetComponent(332)) && (HoldingHandsController_1.HoldingHandsController.AddBinding(i,
                        this, t, this.EIe.HoldHandType)
                    .NoLerpNextUpdate = !0) : this.Disable("[CharacterHoldingHandsComponent.OnActivate]")
        }
        OnEnd() {
            return this.ReleaseAllHands("实体销毁", !0, !1), this.TryRemoveEvents(), !0
        }
        OnTick(t) {
            if (0 !== this.IX1.size) {
                var i = this.GetRoleState();
                if (0 === i)
                    for (const s of this.IX1.values()) s.LerpAlphas(this.Params.IkAlphaDamping, t);
                else this.KXu(i) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 82,
                        "[CharacterHoldingHandsComponent] 因DisableTags断开牵手", ["entityId", this.Entity.Id]), this
                    .ReleaseAllHands("DisableTags")) : (this.Wpd(), this.TTu(i, t))
            }
        }
        KXu(t) {
            return this.Lie.HasAnyTag(this.Params.DisableTags)
        }
        TTu(i, s) {
            if (2 === i) {
                let t = this.Params.WalkRotateSpeedMax;
                i = (t = this.I5r?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Run ? this.Params
                    .RunRotateSpeedMax : t) * s / 1e3;
                this.MoveComp.SetInputMaxDegree(i), this.I5r.MoveState === CharacterUnifiedStateTypes_1
                    .ECharMoveState.Run ? this.MoveComp.SetInputScale(this.Params.InputScaleRun) : this.MoveComp
                    .SetInputScale(1)
            } else this.MoveComp.SetInputMaxDegree(0), this.MoveComp.SetInputScale(1)
        }
        get Model() {
            return ModelManager_1.ModelManager.HoldingHandsModel
        }
        GetHandRuntime(t) {
            let i = this.IX1.get(t);
            return i || ((i = new HoldingHandsUtils_1.HandRuntime)
                .HandType = t, this.IX1.set(t, i)), i
        }
        GetRelationByHand(t) {
            t = this.zKu.get(t);
            if (void 0 !== t) return this.Model?.GetRelation(t)
        }
        GetRelationByFollower(t) {
            for (const s of this.zKu.values()) {
                var i = this.Model?.GetRelation(s);
                if (i && (i.Follower === t && i.Leader === this)) return i
            }
        }
        GetHandIkTarget(t) {
            t = this.IX1.get(t);
            if (t) return t.IkTarget
        }
        GetHandIkTargetUe(t) {
            t = this.IX1.get(t);
            if (t && t.IkTarget) return t.IkTargetUe || (t.IkTargetUe = new UE.IKTarget), t.IkTargetUe.Location = t
                .IkTarget.Location.ToUeVectorOld(), t.IkTargetUe.Rotation = t.IkTarget.Rotation.ToUeQuat(), t
                .IkTargetUe.Alpha = t.IkTarget.Alpha, t.IkTargetUe
        }
        GetRoleState() {
            if (this.zKu && 0 !== this.zKu.size)
                for (const i of this.zKu.values()) {
                    var t = this.Model?.GetRelation(i);
                    if (t && t instanceof HoldingHandsUtils_1.Binding) {
                        if (t.Leader === this) return 2;
                        if (t.Follower === this) return 1
                    }
                }
            return 0
        }
        GetIsHoldingHands() {
            return 2 === this.GetRoleState()
        }
        GetIsBeHoldingHands() {
            return 1 === this.GetRoleState()
        }
        GetIsAcceptingInvitation() {
            return this.E_d
        }
        GetLeaderInfo() {
            for (const i of this.zKu) {
                var t = this.Model?.GetRelation(i[1]);
                if (t && t.Follower === this) return [i[0], t.Leader]
            }
        }
        GetFollowerInfo() {
            for (const i of this.zKu) {
                var t = this.Model?.GetRelation(i[1]);
                if (t && t.Leader === this) return [i[0], t.Follower]
            }
        }
        GetHandReachable(t) {
            t = this.GetRelationByHand(t);
            return !!(t && t instanceof HoldingHandsUtils_1.Binding) && t.Reachable
        }
        GetIfHanding() {
            return 0 !== this.GetRoleState()
        }
        static GetMaxReachableDistance(t) {
            return t.LeaderRuntime.MaxBendLength + t.FollowerRuntime.MaxBendLength
        }
        GetFollowingPosition(t) {
            return this.MoveComp?.MoveController.GetFollowingPosition(this.cz, t.ActorComp), this.cz
        }
        SetBindingsNoLerp() {
            for (const i of this.zKu.values()) {
                var t = this.Model?.GetRelation(i);
                t && t instanceof HoldingHandsUtils_1.Binding && (t.NoLerpNextUpdate = !0, Log_1.Log.CheckInfo()) &&
                    Log_1.Log.Info("Character", 82, "[CharacterHoldingHandsComponent.SetAllBindingsNoLerp]", ["key",
                        t.Key
                    ], ["leader", t.Leader?.Entity.Id], ["follower", t.Follower?.Entity.Id])
            }
        }
        static StartInvitation(t, i) {
            const e = t.Leader,
                n = t.Follower;
            e.zKu.set(i, t.Key), n.zKu.set(1 - i, t.Key);
            i = n.ActorComp.ActorLocationProxy, t = e.ActorComp.ActorLocationProxy;
            const h = e.cz;
            t.Subtraction(i, h), h.Normalize(), h.MultiplyEqual(e.Params.InvitationDistance), i.Addition(h, e.YJo);
            t = e.MoveComp?.CurrentMovementSettings?.WalkSpeed ?? 100, i = {
                Points: {
                    Index: 0,
                    Position: e.YJo,
                    MoveState: IComponent_1.EPatrolMoveState.Walk,
                    MoveSpeed: t
                },
                Navigation: !1,
                IsFly: !1,
                DebugMode: !0,
                Loop: !1,
                Callback: t => {
                    var i, s;
                    1 === t ? (e.MoveComp.StopMoveNew("CharacterHoldingHandsComponent.StartInvitation"), t =
                        n.ActorComp.ActorLocationProxy, i = e.ActorComp.ActorLocationProxy, s = e.fz, t
                        .Subtraction(i, s), s.Normalize(), s.Multiply(-1, h), n.X5u(h, 0), e.X5u(s, 10,
                            () => {
                                e.cBe?.BeginSkill(SKILL_ID_INVITATION_START, {
                                    Reason: "开始牵手邀约"
                                })
                            })) : (e.MoveComp.StopMoveNew(
                        "CharacterHoldingHandsComponent.StartInvitation"), e.ReleaseAllHands(
                        "邀请时Leader移动失败"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 82,
                        "[CharacterHoldingHandsComponent] Leader无法走到邀请点，退出牵手", ["leader", e.Entity
                            .Id
                        ]))
                },
                TurnSpeed: e.Params.InvitationTurnSpeed,
                ReturnTimeoutFailed: 2,
                ReturnFalseWhenNavigationFailed: !1,
                Distance: e.Params.InvitationDistanceTolerance
            };
            e.cBe && e.cBe.StopAllSkills("牵手邀请"), e.MoveComp.MoveAlongPath(i,
                "CharacterHoldingHandsComponent.StartInvitation"), e.Qpd(!0, 2)
        }
        FollowerAccept() {
            for (const i of this.zKu.values()) {
                var t = this.Model?.GetRelation(i);
                if (t && t.Follower && t.Leader) {
                    const s = t.Follower;
                    s.E_d = !0, s.I_d && s.I_d.Remove(), s.I_d = TimerSystem_1.FlowTimeTimerSystem.Delay(() => {
                        s && (s.I_d && (s.I_d.Remove(), s.I_d = void 0), s.ReleaseAllHands("邀请时未触发AN"), s
                            .E_d = !1, Log_1.Log.CheckError()) && Log_1.Log.Error("Character", 82,
                            "[CharacterHoldingHandsComponent] Follower邀请接受AN未触发，退出牵手", ["follower", s
                                .Entity.Id
                            ])
                    }, 3e3);
                    break
                }
            }
        }
        InvitationToBinding() {
            for (const n of this.zKu.values()) {
                var t = this.Model?.GetRelation(n);
                if (t && t.Follower && t.Leader) {
                    const h = t.Follower;
                    var i = t.Leader,
                        t = (h.I_d && (h.I_d.Remove(), h.I_d = void 0), h.E_d = !1, HoldingHandsController_1
                            .HoldingHandsController.AddBinding(t.Key, i, h, t.LeaderHandType, !0), i.cBe?.EndSkill(
                                SKILL_ID_INVITATION_START, "牵手邀请结束"), t.Leader.cBe?.BeginSkill(
                                SKILL_ID_INVITATION_END, {
                                    Reason: "牵手邀请结束回到站立"
                                }), h.ActorComp.ActorLocationProxy),
                        s = i.ActorComp.ActorLocationProxy,
                        e = i.cz,
                        t = (t.Subtraction(s, e), e.Normalize(), e.MultiplyEqual(i.Params.InvitationEndDistance), s
                            .Addition(e, h.YJo), h.Entity.GetComponent(114)
                            ?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Walk), {
                                Index: 0,
                                Position: h.YJo,
                                MoveState: IComponent_1.EPatrolMoveState.Walk,
                                MoveSpeed: i.Params.InvitationEndMoveSpeed
                            }),
                        s = {
                            Points: [t],
                            Navigation: !1,
                            IsFly: !1,
                            DebugMode: !0,
                            Loop: !1,
                            Callback: t => {
                                1 !== t && (h.MoveComp.StopMoveNew(
                                    "CharacterHoldingHandsComponent.FollowerAccept"), h.ReleaseAllHands(
                                    "邀请时Follower移动失败"), Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                                    "Character", 82,
                                    "[CharacterHoldingHandsComponent] Follower无法走到结束邀请点，退出牵手", ["follower",
                                        h.Entity.Id
                                    ])
                            },
                            ReturnTimeoutFailed: 2,
                            ReturnFalseWhenNavigationFailed: !1,
                            Distance: i.Params.InvitationEndDistanceTolerance
                        };
                    h.MoveComp.MoveAlongPath(s, "CharacterHoldingHandsComponent.FollowerAccept");
                    break
                }
            }
        }
        OnInvitationAnimEnd() {
            for (const h of this.zKu.values()) {
                const o = this.Model?.GetRelation(h);
                if (o && o instanceof HoldingHandsUtils_1.Binding && o.Follower && o.Leader) {
                    var t = o.Leader,
                        i = o.Follower,
                        s = t.ActorComp.ActorLocationProxy,
                        e = i.ActorComp.ActorLocationProxy,
                        n = this.cz,
                        e = (e.Subtraction(s, n), t.ActorComp.ActorUpProxy),
                        s = this.fz;
                    Vector_1.Vector.CrossProduct(n, e, s), s.Normalize(), 0 === o.LeaderHandType && s.MultiplyEqual(
                        -1), i.X5u(s, 0), t.X5u(s, 0, () => {
                        CharacterHoldingHandsComponent_1.b_d(o)
                    });
                    break
                }
            }
        }
        static b_d(t) {
            var i, s;
            t && t instanceof HoldingHandsUtils_1.Binding && t.Follower && t.Leader && (i = t.Leader, s = t
                    .Follower, i.Hpd && (i.Hpd.Remove(), i.Hpd = void 0), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.ForceReleaseInput, "进入牵手状态"), i.OnEnterHoldingHands(t
                        .LeaderHandType), s.OnEnterHoldingHands(t.FollowerHandType), s.KeepFollowingConfig) && s
                .MoveComp?.MoveController.StartKeepFollowingWithDataAsset(i.ActorComp, s.KeepFollowingConfig, t
                    .FollowerHandType)
        }
        X5u(t, i, s = void 0) {
            var e = t.HeadingAngle() * MathUtils_1.MathUtils.RadToDeg,
                n = this.ActorComp.ActorRotationProxy.Yaw,
                e = 180 < (e = Math.abs(e - n)) ? 360 - e : e;
            e < i ? s?.() : (this.ActorComp.SetInputFacing(t, !0), this.ActorComp.SetOverrideTurnSpeed(this.Params
                .InvitationTurnSpeed), n = () => {
                s?.(), this.ActorComp?.SetActorRotation(this.ActorComp.InputRotatorProxy.ToUeRotator(),
                    "牵手邀请转向目标")
            }, s && (i = 1e3 * (e / this.Params.InvitationTurnSpeed) + (45 < e ? 500 : 0), this.Hpd
            ?.Valid() && this.Hpd.Remove(), this.$pd = n, this.Hpd = TimerSystem_1.FlowTimeTimerSystem
                .Delay(this.$pd, i)))
        }
        Wpd() {
            this.Hpd?.Valid() && this.MoveComp?.HasMoveInput && (this.Hpd.Remove(), this.Hpd = void 0, this.$pd?.(),
                this.$pd = void 0)
        }
        OnAddBinding(t, i, s = !1) {
            this.zKu.set(t, i);
            i = this.GetHandRuntime(t);
            i.InBind = !0, i.IkTarget || (i.IkTarget = new HoldingHandsUtils_1.IkTarget), s || this
                .OnEnterHoldingHands(t)
        }
        OnEnterHoldingHands(t) {
            var i = this.GetRoleState();
            0 !== i && (this.SetDisableInputTags(!1), this.Qpd(!1, i), this.Kpd(!0, i), 2 === i ? (this.MoveComp
                    .CharacterMovement.HitPriority = this.Params.LeaderHitPriority, this.MoveComp
                    .CharacterMovement.Mass = this.Params.LeaderMass) : 1 === i && (this.MoveComp
                    .CharacterMovement.HitPriority = this.Params.FollowerHitPriority, this.MoveComp
                    .CharacterMovement.Mass = this.Params.FollowerMass), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.CharHoldingHandsChanged, this.Entity.Id, !0, i, t), EventSystem_1
                .EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharHoldingHandsChanged, this
                    .Entity.Id, !0, i, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 42,
                    "[CharacterHoldingHandsComponent] 进入牵手状态", ["entityId", this.Entity.Id], ["roleState", i], [
                        "handType", t
                    ]), this.aO1 && this.yWu(), this.TryAddEvents())
        }
        ReleaseAllHands(t = "", i = !1, s = !0) {
            for (const e of this.zKu.values()) HoldingHandsController_1.HoldingHandsController.RequestReleaseHands(
                e, t, i, s);
            this.SetDisableInputTags(!1), this.nPd && (this.nPd.Follower?.SetDisableInputTags(!1), this.nPd.Leader
                ?.SetDisableInputTags(!1))
        }
        OnDeleteRelation(t, i, s = !0) {
            var e, n = this.GetRelationByHand(t),
                n = (this.zKu.delete(t), n instanceof HoldingHandsUtils_1.Binding);
            n && ((e = this.GetHandRuntime(t))
                .InBind = !1, e.TargetAlpha = 0, s || (e.IkTarget.Alpha = 0)), this.F2u(i, t, n)
        }
        F2u(t, i, s) {
            var e = t ? 2 : 1;
            this.SetDisableInputTags(!1), this.Kpd(!1, e), this.Qpd(!1, e), this.I_d && (this.I_d.Remove(), this
                    .I_d = void 0), this.Hpd?.Valid() && (this.Hpd.Remove(), this.Hpd = void 0), this.E_d = !1, t ?
                this.cBe?.EndSkill(SKILL_ID_INVITATION_START, "退出牵手") : this.MoveComp?.MoveController
                .StopKeepHoldingHands(), s && (this.OnReachable(!1, i), this.MoveComp.SetInputMaxDegree(0), this
                    .MoveComp.SetInputScale(1), this.MoveComp.ResetHitPriorityAndGoThrough(), this.MoveComp
                    .ResetMass(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CharHoldingHandsChanged,
                        this.Entity.Id, !1, e, i), EventSystem_1.EventSystem.EmitWithTarget(this.Entity,
                        EventDefine_1.EEventName.CharHoldingHandsChanged, this.Entity.Id, !1, e, i), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("Character", 42, "[CharacterHoldingHandsComponent] 退出牵手状态", [
                        "entityId", this.Entity.Id
                    ], ["roleState", e], ["handType", i]), this.aO1) && this.Eol(), this.TryRemoveEvents()
        }
        Qpd(t, i) {
            if (2 === i)
                if (t)
                    for (const s of this.Params.InvitingTags) this.Lie?.AddTag(s);
                else
                    for (const e of this.Params.InvitingTags) this.Lie?.RemoveTag(e)
        }
        Kpd(t, i) {
            let s = void 0;
            if (2 === i ? s = this.Params.LeadingTags : 1 === i && (s = this.Params.FollowingTags), s)
                if (t)
                    for (const e of s) this.Lie?.AddTag(e);
                else
                    for (const n of s) this.Lie?.RemoveTag(n)
        }
        OnReachable(t, i) {
            var s = this.Params.ReachableTag;
            t ? (this.Lie?.AddTag(s), this.N2u(!0, i)) : (this.Lie?.RemoveTag(s), this.N2u(!1, i))
        }
        N2u(t, i) {
            var s = 1 === i ? 135688342 : 205425647;
            t ? this.Lie?.AddTag(s) : this.Lie?.RemoveTag(s), this.oRe && (1 === i ? this.oRe.EnableRightArmBlend =
                t : this.oRe.EnableLeftArmBlend = t)
        }
        OnlyStopAiMove() {
            this.MoveComp?.MoveController.StopKeepHoldingHands()
        }
        OnlyStartAiMove() {
            var t = this.GetLeaderInfo();
            t && !(t.length < 2) && t[1] && t[1].ActorComp && this.KeepFollowingConfig && (this.MoveComp
                ?.MoveController.StartKeepFollowingWithDataAsset(t[1].ActorComp, this.KeepFollowingConfig, t[
                0]), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Character", 45,
                "[CharacterHoldingHandsComponent]OnlyStartAiMove成功", ["entityId", this.Entity.Id])
        }
        TryAddEvents() {
            this.hzd || (EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd,
                this.bJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharInterruptSkill, this
                .S7u), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .TeleportStart, this.bpr), this.aO1 && EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnChangeRole, this.xie), this.hzd = !0)
        }
        TryRemoveEvents() {
            this.hzd && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSkillEnd, this.bJe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .CharInterruptSkill, this.S7u), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.TeleportStart, this.bpr), this.aO1 && EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), this.hzd = !1)
        }
        CheckObstacle(t) {
            return !(!this.ActorComp || !t.ActorComp) && (this.TraceElement || this.CreateTraceElement(), this.cz
                .DeepCopy(this.ActorComp.ActorLocationProxy), this.fz.DeepCopy(this.ActorComp.ActorUpProxy),
                this.fz.MultiplyEqual(this.ActorComp.HalfHeight), this.cz.AdditionEqual(this.fz),
                TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.TraceElement, this.cz), this.cz
                .DeepCopy(t.ActorComp.ActorLocationProxy), this.fz.DeepCopy(t.ActorComp.ActorUpProxy), this.fz
                .MultiplyEqual(t.ActorComp.HalfHeight), this.cz.AdditionEqual(this.fz), TraceElementCommon_1
                .TraceElementCommon.SetEndLocation(this.TraceElement, this.cz), TraceElementCommon_1
                .TraceElementCommon.SphereTrace(this.TraceElement,
                    "CharacterHoldingHandsComponent.CheckBindingObstacle"))
        }
        CreateTraceElement() {
            this.TraceElement = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.TraceElement.bIsSingle = !0,
                this.TraceElement.bIgnoreSelf = !0, this.TraceElement.WorldContextObject = this.ActorComp.Owner,
                this.TraceElement.Radius = 10, this.TraceElement.AddObjectTypeQuery(QueryTypeDefine_1
                    .KuroObjectTypeQuery.WorldStatic), this.TraceElement.AddObjectTypeQuery(QueryTypeDefine_1
                    .KuroObjectTypeQuery.WorldStaticIgnoreBullet)
        }
        static LoadCommonParams() {
            var t = "/Game/Aki/Character/Role/Common/Data/DA/DA_HoldingHandsCommon.DA_HoldingHandsCommon",
                i = ResourceSystem_1.ResourceSystem.Load(t, UE.BP_HoldingHandsConfig_C);
            return i?.IsValid() ? (i = new HoldingHandsParams(i), CharacterHoldingHandsComponent_1.k2u = i) : (Log_1
                .Log.CheckError() && Log_1.Log.Error("Character", 82,
                    "[CharacterHoldingHandsComponent.LoadCommonParams] 获取牵手参数DA失败", ["DaPath", t]),
                new HoldingHandsParams)
        }
        yWu() {
            this.Bhh && this.Eol(), this.Bhh = InputController_1.InputController.CreateInputLayer(9), this.Bhh.Init(
                this), InputController_1.InputController.AddInputLayer(this.Entity.Id, this.Bhh)
        }
        Eol() {
            this.Bhh && (InputController_1.InputController.RemoveInputLayer(this.Bhh), this.Bhh.Clear(), this.Bhh =
                void 0)
        }
        GetLongPressDuration(t) {
            return t !== InputEnums_1.EInputAction.技能1 ? 0 : this.Params.LongPressDuration
        }
        IsHoldingAction(t) {
            return !!this.Bhh?.IsHoldingAction(t)
        }
        OnLeaderSitDown() {
            if (this.nPd) return this.nPd;
            for (const t of this.zKu.values()) {
                const i = this.Model?.GetRelation(t);
                if (i && i instanceof HoldingHandsUtils_1.Binding && i.Follower) {
                    (this.nPd = i)
                    .Follower.nPd = i;
                    const s = this.Entity.GetComponent(31);
                    return s && (s.OnLeaveSitDown = () => {
                            s.OnLeaveSitDown = void 0, i && (i.Leader?.SetDisableInputTags(!1), i.Follower
                                ?.SetDisableInputTags(!1), i.IsValid() ? i.Follower.IsSitDown() || i.Leader
                                .OnLeaderAndFollowerStandUp() : (i.Leader?.ClearSavedRelation(), i.Follower
                                    ?.ClearSavedRelation()))
                        }), HoldingHandsController_1.HoldingHandsController.RequestReleaseHands(t, "坐下临时断开", !1, !
                        1), this.SetDisableInputTags(!0), i.Follower.SetDisableInputTags(!0), i
                }
            }
        }
        ClearSavedRelation() {
            this.nPd = void 0
        }
        OnLeaderAndFollowerStandUp() {
            this.nPd && (this.nPd.IsValid() && HoldingHandsController_1.HoldingHandsController.AddBinding(this.nPd
                    .Key, this.nPd.Leader, this.nPd.Follower, this.nPd.LeaderHandType), this.nPd.Follower &&
                this.nPd.Follower.ClearSavedRelation(), this.ClearSavedRelation())
        }
        IsSitDown() {
            var t = this.Entity?.GetComponent(31);
            return t ? t.IsSitDown : !!(t = this.Entity?.GetComponent(100)) && 0 !== t.Phase
        }
        IsSitDownWithHoldingHands() {
            return !!this.nPd && this.IsSitDown()
        }
        GetHoldingHandsOtherEntity() {
            var t, i;
            if (this.IsSitDownWithHoldingHands()) return t = this.nPd.Leader.Entity, i = this.nPd.Follower.Entity,
                this.Entity === t ? i : t;
            switch (this.GetRoleState()) {
                case 1:
                    return this.GetLeaderInfo()[1].Entity;
                case 2:
                    return this.GetFollowerInfo()[1].Entity
            }
        }
        SetDisableInputTags(t = !0) {
            if (this.Lie) {
                if (t && !this.h4f)
                    for (const i of disableInputTagIds) this.Lie?.AddTag(i), this.h4f = !0;
                if (!t && this.h4f)
                    for (const s of disableInputTagIds) this.Lie?.RemoveTag(s), this.h4f = !1
            }
        }
    };
CharacterHoldingHandsComponent.k2u = void 0, CharacterHoldingHandsComponent = CharacterHoldingHandsComponent_1 =
    __decorate([(0, RegisterComponent_1.RegisterComponent)(332)], CharacterHoldingHandsComponent), exports
    .CharacterHoldingHandsComponent = CharacterHoldingHandsComponent;
//# sourceMappingURL=CharacterHoldingHandsComponent.js.map
