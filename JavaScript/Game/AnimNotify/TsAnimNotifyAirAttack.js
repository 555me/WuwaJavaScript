"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    GameplayTagUtils_1 = require("../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    GlobalData_1 = require("../GlobalData"),
    CharacterActorComponent_1 = require("../NewWorld/Character/Common/Component/CharacterActorComponent"),
    SkillUtils_1 = require("../NewWorld/Character/Common/Component/Skill/SkillUtils"),
    CombatLog_1 = require("../Utils/CombatLog"),
    GravityUtils_1 = require("../Utils/GravityUtils"),
    verticalAttackTag = 1699273796,
    slopeAttackTag = 1911100074;
class TsAnimNotifyAirAttack extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.Speed = 1e3, this.Offset = 100, this.MaxDistance = 1200, this.MinTan = 5, this
            .MaxTan = 75, this.MaxTime = 1, this.DrawDebug = !1, this.TempVector1 = Vector_1.Vector.Create(),
            this.TempVector2 = Vector_1.Vector.Create(), this.TempVector3 = Vector_1.Vector.Create()
    }
    Constructor() {
        super.Constructor(), this.TempVector1 = Vector_1.Vector.Create(), this.TempVector2 = Vector_1.Vector
            .Create(), this.TempVector3 = Vector_1.Vector.Create()
    }
    K2_Notify(t, i) {
        var s, e, a, r, h, o, t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (s = (t = t.CharacterActorComponent)
            ?.Entity.GetComponent(50), e = t?.Entity.GetComponent(19), !(!(t && s && e) || (this.Speed <=
                0 ? (CombatLog_1.CombatLog.Error("Skill", t.Entity, "下落攻击速度配置必须大于0", ["速度", this
                    .Speed]), 1) : this.MaxDistance < 0 ? (CombatLog_1.CombatLog.Error("Skill", t
                    .Entity, "下落攻击最大距离配置必须大于0", ["最大距离", this.MaxDistance]), 1) : ((a = t.Entity
                        .GetComponent(44)
                        ?.SkillTarget)
                    ?.Valid && (r = (a = a.Entity.GetComponent(1))
                        .ActorLocationProxy, a instanceof CharacterActorComponent_1
                        .CharacterActorComponent ? (s.GravityUp.Multiply(a.ScaledHalfHeight, this
                            .TempVector1), r.Subtraction(this.TempVector1, this.TempVector1)) : this
                        .TempVector1.DeepCopy(r), a = t.ActorLocationProxy, s.GravityUp.Multiply(t
                            .ScaledHalfHeight, this.TempVector2), a.Subtraction(this.TempVector2, this
                            .TempVector2), r = GravityUtils_1.GravityUtils.GetDistSquared2dForActor(t,
                            this.TempVector1, this.TempVector2), this.TempVector1.SubtractionEqual(this
                            .TempVector2), a = this.TempVector1.SizeSquared(), a = Math.sqrt(a - r), r =
                        Math.sqrt(r), r -= this.Offset, r = MathUtils_1.MathUtils.Clamp(r, 0, this
                            .MaxDistance), r = Math.atan2(r, a), o = MathUtils_1.MathUtils.Clamp(this
                            .MinTan, 0, 90) * MathUtils_1.MathUtils.DegToRad, h = MathUtils_1.MathUtils
                        .Clamp(this.MaxTan, 0, 90) * MathUtils_1.MathUtils.DegToRad, r = MathUtils_1
                        .MathUtils.Clamp(r, o, h), o = t.ActorForwardProxy, h = a * Math.tan(r), o
                        .Multiply(h, this.TempVector1), s.GravityDirect.Multiply(a, this.TempVector3),
                        this.TempVector3.AdditionEqual(this.TempVector1), this.TempVector3
                        .AdditionEqual(this.TempVector2), this.Draw(this.TempVector2, this.TempVector3),
                        t = this.Speed * Math.tan(r), o.Multiply(t, this.TempVector1), o = this.Speed, s
                        .GravityDirect.Multiply(o, this.TempVector3), this.TempVector3.Addition(this
                            .TempVector1, this.TempVector1), this.TempVector1.Multiply(this.MaxTime,
                            this.TempVector3), this.TempVector2.Addition(this.TempVector3, this
                            .TempVector3), this.IsHit(this.TempVector2, this.TempVector3)) ? this
                    .SetSlopeSpeed(s, e, r, h, a, this.TempVector1) : this.SetVerticalSpeed(s, e), 0))))
    }
    GetNotifyName() {
        return "空中攻击位移"
    }
    Draw(t, i) {
        this.DrawDebug && UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t.ToUeVector(),
            i.ToUeVector(), 15, new UE.LinearColor(1, 0, 0, 1), 5, 5)
    }
    IsHit(t, i) {
        var s = SkillUtils_1.SkillUtils.GetStaticLineTrace(),
            t = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, t), TraceElementCommon_1
                .TraceElementCommon.SetEndLocation(s, i), TraceElementCommon_1.TraceElementCommon.LineTrace(s,
                    "TsAnimNotifyAirAttack.IsHit"));
        return t && s.HitResult.bBlockingHit
    }
    SetVerticalSpeed(t, i) {
        t.GravityDirect.Multiply(this.Speed, this.TempVector1), CombatLog_1.CombatLog.Info("Skill", t.Entity,
                "空中攻击（垂直）", ["速度", this.TempVector1]), t.SetForceSpeed(this.TempVector1), i
            .SendGameplayEventToActor(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(verticalAttackTag))
    }
    SetSlopeSpeed(t, i, s, e, a, r) {
        CombatLog_1.CombatLog.Info("Skill", t.Entity, "空中攻击（斜向）", ["夹角", s * MathUtils_1.MathUtils.RadToDeg], [
            "水平距离", e
        ], ["高度差", a], ["速度向量", r]), t.SetForceSpeed(r), i.SendGameplayEventToActor(GameplayTagUtils_1
            .GameplayTagUtils.GetGameplayTagById(slopeAttackTag))
    }
}
exports.default = TsAnimNotifyAirAttack;
//# sourceMappingURL=TsAnimNotifyAirAttack.js.map
