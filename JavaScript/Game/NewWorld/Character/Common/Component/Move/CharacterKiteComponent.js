"use strict";
var CharacterKiteComponent_1, __decorate = this && this.__decorate || function (t, e, i, o) {
    var r, n = arguments.length,
        s = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (s = (n < 3 ? r(s) : 3 < n ? r(e, i, s) : r(e, i)) ||
            s);
    return 3 < n && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterKiteComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    Quat_1 = require("../../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils"),
    CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes"),
    FixHookClientLevelEventExecutor_1 = require("../Explore/FixHookClientLevelEventExecutor"),
    CustomMovementDefine_1 = require("./CustomMovementDefine"),
    KITE_MIN_ACCEL_DIST = 300,
    KITE_MAX_ACCEL_DIST = 900,
    KITE_MIN_ACCEL = 1200,
    KITE_MAX_ACCEL = 18e3,
    KITE_FRICTION = .98,
    KITE_FACING_LERP_SPEED = 240,
    KITE_FACING_LERP_RATE = .9,
    KITE_MAX_BLOCK = 1,
    BLOCK_DIST_THRESHOLD_SQUARED = 4e4,
    KITE_BLOCK_COUNT = 3,
    HOOK_BUFF_EFFECT_CUE = 7000000100,
    hookKeepAttachedTag = 1203619176;
let CharacterKiteComponent = CharacterKiteComponent_1 = class CharacterKiteComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.Gce = void 0, this.M1l = Vector_1.Vector.Create(), this.Die = void 0, this
                .Nul = 0, this.Cgl = 0, this.znr = Vector_1.Vector.Create(), this.G91 = 0, this.Nau = 0, this.S1l =
                (0, puerts_1.$ref)(void 0), this.kL0 = !0, this.qL0 = Vector_1.Vector.Create(), this.GL0 = 0, this
                .OL0 = Vector_1.Vector.Create(), this.FL0 = !1, this.RF0 = void 0, this.OnMoveStateChanged = (t,
                e) => {
                    t === CharacterUnifiedStateTypes_1.ECharMoveState.Kite && (this.iV0 && this.rV0(this.Die), this
                        .Die = void 0)
                }, this.iV0 = !1, this.oV0 = 0
        }
        static get Dependencies() {
            return [192]
        }
        KiteMove(t) {
            if (ModelManager_1.ModelManager.SeamlessTravelModel?.GetIsKeepingCurrentMovementMode() || ModelManager_1
                .ModelManager.TeleportModel?.GetIsKeepingCurrentMovementMode()) this.znr.DeepCopy(this.Gce.ActorComp
                .ActorLocationProxy), this.G91 = 0, this.Nau = 0;
            else if (this.Die?.Valid) {
                if (!this.Die.Entity?.GetComponent(212)
                    ?.HasTag(hookKeepAttachedTag)) {
                    if (this.Nul !== this.Die.SplineMoveEndCount) return this.Cgl !== this.Die
                        .SplineMoveBrokenCount && this.Entity.GetComponent(110)
                        ?.SetIsHookEndByInterrupt(!0), void this.Gce?.ActorComp?.Actor.KuroSetMovementMode({
                            Mode: 3,
                            Context: "[CharacterKiteComponent.KiteMove.End]"
                        });
                    this.Gce?.CharacterMovement?.Kuro_GetBlockActorWhenMove() && Vector_1.Vector.DistSquared(this
                        .znr, this.Gce.ActorComp.ActorLocationProxy) < BLOCK_DIST_THRESHOLD_SQUARED ? (this
                        .G91 > KITE_MAX_BLOCK && ++this.Nau >= KITE_BLOCK_COUNT && (this.Entity.GetComponent(
                                110)
                            ?.SetIsHookEndByInterrupt(!0), this.Gce?.ActorComp?.Actor.KuroSetMovementMode({
                                Mode: 3,
                                Context: "[CharacterKiteComponent.KiteMove.Block]"
                            })), this.G91 += t) : (this.znr.DeepCopy(this.Gce.ActorComp.ActorLocationProxy),
                        this.G91 = 0, this.Nau = 0)
                }
                this.kL0 ? this.NL0(t) : this.VL0(t), this.M1l.DeepCopy(this.Die.HookLocation)
            } else this.Gce?.ActorComp?.Actor.KuroSetMovementMode({
                Mode: 3,
                Context: "[CharacterKiteComponent.KiteMove.End]"
            })
        }
        VL0(t) {
            var e = UE.KismetMathLibrary.WD_WorldToLocal(GlobalData_1.GlobalData.World, this.M1l.ToUeVector()),
                i = UE.KismetMathLibrary.WD_WorldToLocal(GlobalData_1.GlobalData.World, this.Die.HookLocation
                    .ToUeVector());
            UE.KuroMovementBPLibrary.KuroKite(t, this.Gce.CharacterMovement, e, i, KITE_MIN_ACCEL_DIST,
                KITE_MAX_ACCEL_DIST, KITE_MIN_ACCEL, KITE_MAX_ACCEL, KITE_FRICTION, this.S1l,
                KITE_FACING_LERP_SPEED, KITE_FACING_LERP_RATE)
        }
        NL0(t) {
            var e = this.Gce.CharacterMovement,
                i = this.Gce.ActorComp,
                o = CharacterKiteComponent_1.LF0,
                r = (o.DeepCopy(this.Die.HookLocation), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i, o, -i
                    .ScaledHalfHeight), CharacterKiteComponent_1.HL0),
                n = (this.Gce.GravityDirect.Multiply(this.RF0.Gravity * t, r), Math.pow(this.RF0.InertiaDecay, t)),
                n = (this.qL0.MultiplyEqual(n), this.qL0.AdditionEqual(r), CharacterKiteComponent_1.jL0),
                r = (n.DeepCopy(i.ActorLocationProxy), CharacterKiteComponent_1.$L0),
                s = (this.qL0.Multiply(t, r), n.AdditionEqual(r), CharacterKiteComponent_1.WL0),
                h = (o.Subtraction(n, s), s.Size());
            let a = this.GL0 - this.RF0.ShrinkSpeed * t;
            h > (a = a < this.RF0.MinDist ? this.RF0.MinDist : a) && (s.MultiplyEqual(a / h), o.Subtraction(s, n), n
                    .Subtraction(i.ActorLocationProxy, r)), this.KL0(t, o, i), UE.KuroMovementBPLibrary
                .KuroMoveByOffset(t, e, r.ToUeVectorOld()), i.ResetLocationCachedTime(), o.Subtraction(i
                    .ActorLocationProxy, CharacterKiteComponent_1.WL0), GravityUtils_1.GravityUtils
                .AddZnInGravityForActor(i, CharacterKiteComponent_1.WL0, -i.ScaledHalfHeight);
            h = Vector_1.Vector.Dist(o, i.ActorLocationProxy);
            this.GL0 = h
        }
        KL0(t, e, i) {
            var o = CharacterKiteComponent_1.QL0,
                r = (o.DeepCopy(i.ActorForwardProxy), this.FL0 || (this.OL0.DeepCopy(o), this.FL0 = !0),
                    CharacterKiteComponent_1.XL0),
                n = this.Gce.ActorComp.ActorLocationProxy,
                e = (r.FromUeVector(e), r.SubtractionEqual(n), GravityUtils_1.GravityUtils
                    .ConvertToPlanarVectorForActor(this.Gce.ActorComp, r), r.Size()),
                r = (e > MathUtils_1.MathUtils.SmallNumber && (r.MultiplyEqual(1 / e), n = Vector_1.Vector
                        .DotProduct(r, this.OL0), (e = Math.abs(Math.acos(Math.min(Math.max(n, -1), 1)))) >
                        MathUtils_1.MathUtils.SmallNumber) && (e <= (n = MathUtils_1.MathUtils.DegToRad *
                        KITE_FACING_LERP_SPEED * t) ? this.OL0.DeepCopy(r) : (n = n / e, e =
                        CharacterKiteComponent_1.az, Quat_1.Quat.FindBetween(this.OL0, r, e), Quat_1.Quat.Slerp(
                            Quat_1.Quat.IdentityProxy, e, n, e), e.RotateVector(this.OL0, this.OL0))), Vector_1
                    .Vector.DotProduct(o, this.OL0)),
                r = (r < 1 - MathUtils_1.MathUtils.KindaSmallNumber && (n = CharacterKiteComponent_1.KJ, Quat_1.Quat
                    .FindBetween(o, this.OL0, n), e = 1 - Math.pow(1 - KITE_FACING_LERP_RATE, t), Quat_1.Quat
                    .Slerp(Quat_1.Quat.IdentityProxy, n, e, n), n.RotateVector(o, o)), this.Gce.GravityUp),
                t = CharacterKiteComponent_1.Gue;
            MathUtils_1.MathUtils.LookRotationUpFirst(o, r, t), i.SetActorRotation(t.ToUeRotator(),
                "KiteMoveNew.Facing", !1)
        }
        OnInit(t) {
            return !0
        }
        OnStart() {
            return this.Gce = this.Entity.GetComponent(192), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, this.OnMoveStateChanged), !0
        }
        OnEnd() {
            return this.nV0(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                .CharOnUnifiedMoveStateChanged, this.OnMoveStateChanged), !0
        }
        EnterKite(t) {
            var e;
            return !(!t || !this.Gce?.CharacterMovement || ((e = (this.Die = t)
                    .GetHookInteractConfig()
                    ?.HookDataAssetOverride) ? (e = ResourceSystem_1.ResourceSystem.Load(e, UE
                    .BP_KiteConfig_C), this.RF0 = e ? {
                    Gravity: e["重力强度"],
                    InertiaDecay: e["速度衰减系数（每秒保留比例）"],
                    MinDist: e["最短收缩距离"],
                    ShrinkSpeed: e["收缩速度"]
                } : void 0) : this.RF0 = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6,
                    "[CharacterKiteComponent.EnterKite]", ["EntityId", this.Entity.Id], ["KiteConfig",
                        void 0 !== this.RF0
                    ]), this.Nul = t.SplineMoveEndCount, this.Cgl = t.SplineMoveBrokenCount, this.Gce
                ?.ActorComp?.Actor.KuroSetMovementMode({
                    Mode: 6,
                    CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_KITE,
                    Context: "[CharacterKiteComponent.EnterKite]"
                }), this.M1l.DeepCopy(this.Die.HookLocation), this.G91 = 0, this.znr.DeepCopy(this.Gce
                    .ActorComp.ActorLocationProxy), this.kL0 = void 0 !== this.RF0, this.kL0 && (this.qL0
                    .Set(0, 0, 0), (e = CharacterKiteComponent_1.LF0)
                    .DeepCopy(this.Die.HookLocation), t = this.Gce.ActorComp, GravityUtils_1.GravityUtils
                    .AddZnInGravityForActor(t, e, -t.ScaledHalfHeight), t = this.Gce.ActorComp
                    .ActorLocationProxy, this.GL0 = Vector_1.Vector.Dist(e, t), this.FL0 = !1), 0))
        }
        EnterKiteOnlyMonster(t, e, i) {
            var o, r;
            t ? ((o = this.Entity?.GetComponent(59)) && (o.InteractingTarget = t), o = this.Entity?.GetComponent(
                23), this.oV0 && o?.RemoveCueByHandle(this.oV0), this.oV0 = o?.AddCue(HOOK_BUFF_EFFECT_CUE) ??
                0, (o = t?.Entity?.GetComponent(0)
                    ?.GetCreatureDataId()) ? ((r = Protocol_1.Aki.Protocol.dms.create())
                    .F4n = MathUtils_1.MathUtils.NumberToLong(o), this.EnterKite(t), this.iV0 = !0,
                    FixHookClientLevelEventExecutor_1.FixHookClientLevelEventExecutor.ExecuteHookActions(0, t),
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 42,
                        "[CharacterKiteComponent.EnterKiteOnlyMonster]", ["EntityId", this.Entity.Id], [
                            "HookEntityId", t.Entity.Id
                        ], ["HookCreatureDataId", o], ["CueHandle", this.oV0]), Net_1.Net.Call(19182, r, t => {
                        t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (i?.(), Log_1.Log.CheckError() && Log_1
                            .Log.Error("Character", 42,
                                "[CharacterKiteComponent.EnterKiteOnlyMonster] 执行失败", ["ErrorCode", t
                                    ?.Q4n
                                ])) : e?.()
                    })) : (i?.(), Log_1.Log.CheckError() && Log_1.Log.Error("Character", 42,
                    "[CharacterKiteComponent.EnterKiteOnlyMonster] 执行失败，没有creatureDataId"))) : (i?.(), Log_1.Log
                .CheckError() && Log_1.Log.Error("Character", 42,
                    "[CharacterKiteComponent.EnterKiteOnlyMonster] 执行失败，没有HookPoint组件"))
        }
        nV0() {
            this.oV0 && ((this.Entity?.GetComponent(23))
                ?.RemoveCueByHandle(this.oV0), this.oV0 = 0)
        }
        rV0(t) {
            if (t?.Valid && this.Entity?.GetComponent(1)
                ?.IsAutonomousProxy) {
                this.iV0 = !1;
                var e = t.Entity.GetComponent(0)
                    .GetCreatureDataId();
                const i = Protocol_1.Aki.Protocol.DC_.create();
                if (i.F4n = MathUtils_1.MathUtils.NumberToLong(e), i.Zlh = Protocol_1.Aki.Protocol.Zlh
                    .Proto_Endpoint, FixHookClientLevelEventExecutor_1.FixHookClientLevelEventExecutor
                    .ExecuteHookActions(2, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 42,
                        "[CharacterKiteComponent.ExitKiteOnlyMonster]", ["EntityId", this.Entity.Id], [
                            "HookEntityId", t.Entity.Id
                        ], ["HookCreatureDataId", e], ["CueHandle", this.oV0]), this.nV0(), Net_1.Net.Call(29303, i,
                        t => {}), t.WillBeDestroyedAfterHook) {
                    const i = Protocol_1.Aki.Protocol.Wgs.create();
                    i.F4n = MathUtils_1.MathUtils.NumberToLong(e), Net_1.Net.Call(20887, i, t => {})
                } else t.WillBeHideAfterHook && ControllerHolder_1.ControllerHolder.CreatureController
                    .SetEntityEnable(t.Entity, !1, "ExitKiteOnlyMonster.SendHookEndRequest", !0)
            }
        }
    };
CharacterKiteComponent.LF0 = Vector_1.Vector.Create(), CharacterKiteComponent.HL0 = Vector_1.Vector.Create(),
    CharacterKiteComponent.jL0 = Vector_1.Vector.Create(), CharacterKiteComponent.$L0 = Vector_1.Vector.Create(),
    CharacterKiteComponent.WL0 = Vector_1.Vector.Create(), CharacterKiteComponent.XL0 = Vector_1.Vector.Create(),
    CharacterKiteComponent.QL0 = Vector_1.Vector.Create(), CharacterKiteComponent.az = Quat_1.Quat.Create(),
    CharacterKiteComponent.KJ = Quat_1.Quat.Create(), CharacterKiteComponent.Gue = Rotator_1.Rotator.Create(),
    CharacterKiteComponent = CharacterKiteComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(43)],
        CharacterKiteComponent), exports.CharacterKiteComponent = CharacterKiteComponent;
//# sourceMappingURL=CharacterKiteComponent.js.map
