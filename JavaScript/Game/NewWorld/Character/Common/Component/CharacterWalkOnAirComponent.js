"use strict";
var CharacterWalkOnAirComponent_1, __decorate = this && this.__decorate || function (t, i, e, s) {
    var r, h = arguments.length,
        n = h < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, e, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(r = t[o]) && (n = (h < 3 ? r(n) : 3 < h ? r(i, e, n) : r(i, e)) ||
            n);
    return 3 < h && n && Object.defineProperty(i, e, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterWalkOnAirComponent = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    Time_1 = require("../../../../../Core/Common/Time"),
    QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    FormationAttributeController_1 = require("../../../../Module/Abilities/FormationAttributeController"),
    CombatLog_1 = require("../../../../Utils/CombatLog"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes"),
    STRENGTH_THREADHOLD = 10,
    FRAME_INTERNAL = 2,
    BOX_LENGTH = 200,
    SWITCH_DISTANCE_SQUARE = 22500;
let CharacterWalkOnAirComponent = CharacterWalkOnAirComponent_1 =
    class CharacterWalkOnAirComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.Hte = void 0, this.Lie = void 0, this.Sz1 = void 0, this.CVu = void 0, this
                .BWc = void 0, this.dce = !1, this.Mz1 = !1, this.Ez1 = [], this.ehu = [], this.thu = 0, this.ihu =
                Vector_1.Vector.Create(0, 0, 0), this.rhu = 0, this.Iz1 = void 0, this.mBe = void 0, this.ohu = 0,
                this.kWc = (t, i) => {
                    i && this.Mz1 && this.Tz1(!1)
                }, this.RKr = (t, i) => {
                    this.dce = i, this.dce || this.Tz1(!1)
                }, this.pVu = (t, i) => {
                    i || this.Tz1(!1)
                }, this.DVr = (t, i) => {
                    i === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && this.Mz1 && this.mBe
                        .SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.WalkOnAir)
                }, this.I3r = t => {
                    t?.Valid && (this.dce = this.Lie.HasTag(1970009389), this.dce || this.Tz1(!1))
                }, this.Ilt = () => {
                    this.dce && this.Mz1 && this.mBe.SetPositionSubState(CharacterUnifiedStateTypes_1
                        .ECharPositionSubState.WalkOnAir)
                }, this.Hqr = (t, i, e, s, r) => {
                    !this.dce || this.ohu >= Time_1.Time.Frame || (this.Lie.HasTag(-1384309247) && 1 === i && 3 ===
                        e && !this.Hte.InputDirectProxy.IsNearlyZero() && !this.Iz1?.IsKuroForceFlying() && !
                        this.Lie.HasTag(-1371021686) && FormationAttributeController_1
                        .FormationAttributeController.GetValue(1) > STRENGTH_THREADHOLD && this.mBe
                        ?.IsWalkMode ? (this.Rz1(), this.Tz1(!0), this.ohu = Time_1.Time.Frame +
                        FRAME_INTERNAL) : 1 !== e && this.Tz1(!1))
                }
        }
        OnStart() {
            this.Hte = this.Entity.GetComponent(3);
            var t = this.Entity.GetComponent(221);
            return !!t?.Valid && (this.Iz1 = this.Hte.Actor, this.Lie = t, !!this.Entity.GetComponent(192)
                ?.Valid) && (this.k_(), this.mBe = this.Entity.GetComponent(189), !0)
        }
        k_() {
            this.Sz1 = this.Lie.ListenForTagAddOrRemove(1970009389, this.RKr), this.CVu = this.Lie
                .ListenForTagAddOrRemove(-1384309247, this.pVu), this.BWc = this.Lie.ListenForTagAddOrRemove(-
                    1371021686, this.kWc), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1
                    .EEventName.CharOnPositionStateChanged, this.DVr), EventSystem_1.EventSystem.AddWithTarget(this
                    .Entity, EventDefine_1.EEventName.CharMovementModeChanged, this.Hqr), EventSystem_1.EventSystem
                .AddWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit, this.I3r), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, this.Ilt)
        }
        BKr() {
            this.Sz1?.EndTask(), this.CVu?.EndTask(), this.BWc?.EndTask(), EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged, this.DVr),
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .CharMovementModeChanged, this.Hqr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.RoleOnStateInherit, this.I3r), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.TeleportComplete, this.Ilt)
        }
        nhu(t) {
            var i, e = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils
                .DefaultTransformDouble);
            e ? ((i = e.AddComponentByClass(UE.BoxComponent.StaticClass(), !1, MathUtils_1.MathUtils
                    .DefaultTransform, !1))
                .D_SetBoxExtent(CharacterWalkOnAirComponent_1.Lz1), i.SetCollisionObjectType(QueryTypeDefine_1
                    .KuroCollisionChannel.WorldStaticIgnoreBullet), i.SetCollisionResponseToAllChannels(0), i
                .SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.PawnPlayer, 2), this.Ez1[
                    t] = e, this.ehu[t] = i) : CombatLog_1.CombatLog.Warn("Move", this.Entity, "空中行走创建地面失败")
        }
        Rz1() {
            0 < this.Ez1.length || (this.thu = 0, this.nhu(0), this.ehu[0]?.SetCollisionEnabled(1), this.nhu(1),
                this.ehu[1]?.SetCollisionEnabled(0))
        }
        Tz1(t) {
            t === this.Mz1 ? t && this.wz1() : (this.Mz1 = t) ? (this.wz1(), this.ehu[this.thu]
                ?.SetCollisionEnabled(1), this.mBe.SetPositionSubState(CharacterUnifiedStateTypes_1
                    .ECharPositionSubState.WalkOnAir)) : (this.ehu[this.thu]?.SetCollisionEnabled(0), this.mBe
                .SetPositionSubState(CharacterUnifiedStateTypes_1.ECharPositionSubState.None))
        }
        wz1(t = !1) {
            var i = this.Hte.FloorLocation,
                e = (GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, i, -CharacterWalkOnAirComponent_1
                    .Lz1.Z), this.ihu.DeepCopy(i), GravityUtils_1.GravityUtils.GetGravityDirectForActor(this
                    .Hte));
            t ? (t = i.DotProduct(e), i.AdditionEqual(e.Multiply(this.rhu - t, MathUtils_1.MathUtils
                    .CommonTempVector))) : this.rhu = i.DotProduct(e), this.Ez1[this.thu]
                ?.D_K2_SetActorLocationAndRotation(i.ToUeVector(), this.Hte.ActorRotation, !1, void 0, !1)
        }
        shu() {
            this.ehu[this.thu]?.SetCollisionEnabled(0), this.thu ^= 1, this.ehu[this.thu]?.SetCollisionEnabled(1)
        }
        OnTick(t) {
            this.Mz1 && (Vector_1.Vector.DistSquared(this.ihu, this.Hte.FloorLocation) > SWITCH_DISTANCE_SQUARE && (
                this.shu(), this.wz1(!0)), this.ohu >= Time_1.Time.Frame || (!this.Lie.HasTag(498191540) ||
                FormationAttributeController_1.FormationAttributeController.GetValue(1) <= 0) && (this.Tz1(!
                1), this.ohu = Time_1.Time.Frame + FRAME_INTERNAL))
        }
        OnEnd() {
            return this.BKr(), !0
        }
        OnClear() {
            for (const t of this.Ez1) ActorSystem_1.ActorSystem.Put("OnClearWalkOnAir", t);
            return this.Ez1.length = 0, !(this.ehu.length = 0)
        }
    };
CharacterWalkOnAirComponent.Lz1 = new UE.VectorDouble(BOX_LENGTH, BOX_LENGTH, 1), CharacterWalkOnAirComponent =
    CharacterWalkOnAirComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(87)],
        CharacterWalkOnAirComponent), exports.CharacterWalkOnAirComponent = CharacterWalkOnAirComponent;
//# sourceMappingURL=CharacterWalkOnAirComponent.js.map
