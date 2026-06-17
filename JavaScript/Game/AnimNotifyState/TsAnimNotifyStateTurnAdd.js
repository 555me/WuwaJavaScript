"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    CharacterNameDefines_1 = require("../NewWorld/Character/Common/CharacterNameDefines"),
    GravityUtils_1 = require("../Utils/GravityUtils");
class TurningParams {
    constructor(t) {
        this.NeedTurn = !1, this.AddRate = 0, this.TotalTime = 0, this.StartAngle = 0, this.EndAngle = 0, this
            .PreFrameAngle = 0, this.IsInit = !1, this.IsRootMotionValid = !1, this.TotalTime = t
    }
    CalcTurningRate(t, i, e = 0) {
        var r, s = t.Entity.GetComponent(191),
            s = (this.EndAngle = s.MainAnimInstance.GetMainAnimsCurveValueWithDelta(CharacterNameDefines_1
                    .CharacterNameDefines.ROOT_LOOK, this.TotalTime - i), this.StartAngle = s.MainAnimInstance
                .GetMainAnimsCurveValueWithDelta(CharacterNameDefines_1.CharacterNameDefines.ROOT_LOOK, 0), Log_1
                .Log.CheckInfo() && Log_1.Log.Info("Test", 6, "TurnAdd 1058338", ["EntityId", t.Entity.Id], [
                    "endAngle", this.EndAngle
                ], ["startTime", i], ["startAngle", this.StartAngle]), this.EndAngle - this.StartAngle);
        MathUtils_1.MathUtils.IsNearlyZero(s) || (i = MathUtils_1.MathUtils.WrapAngle(GravityUtils_1.GravityUtils
                .GetAngleOffsetFromCurrentToInput(t)), r = this.IsRootMotionValid ? i - s : i, this.AddRate =
            r / s, this.NeedTurn = 0 <= e * r, this.PreFrameAngle = this.StartAngle, this.IsInit = !0, Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Test", 6, "TurnAdd 1058338", ["EntityId", t.Entity.Id], [
                "needAddAngle", r
            ], ["Current", t.ActorRotationProxy], ["Input", t.InputRotatorProxy], ["Delta", i]))
    }
}
class TsAnimNotifyStateTurnAdd extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.AffectType = 0
    }
    Constructor() {}
    K2_NotifyBegin(t, i, e) {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var r = t.CharacterActorComponent;
        if (!r?.Valid) return !1;
        if (r.GetSequenceBinding()) return !1;
        if (!r.IsMoveAutonomousProxy) return !1;
        TsAnimNotifyStateTurnAdd.Initialize();
        e = new TurningParams(e), e.IsRootMotionValid = r.NeedFixBornLocation, TsAnimNotifyStateTurnAdd
            .CachedMap.set(t, e), t = r.Entity.GetComponent(195);
        return t && (t.IsTurning = !0), !0
    }
    K2_NotifyTick(t, i, e) {
        var r, s, n, a, o, t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !(!(r = t.CharacterActorComponent)
            ?.Valid || r.GetSequenceBinding() || !r.IsMoveAutonomousProxy || !(s = TsAnimNotifyStateTurnAdd
                .CachedMap.get(t))) && (s.IsInit ? !!s.NeedTurn && !!(t = r.Entity.GetComponent(191))
            ?.Valid && (n = s.AddRate, t = t.MainAnimInstance.GetMainAnimsCurveValueWithDelta(
                    CharacterNameDefines_1.CharacterNameDefines.ROOT_LOOK, 0), a = s.PreFrameAngle, (o = !!r
                    .Entity.GetComponent(246)
                    ?.IsOnVehicle) && r.SetForbidSettingLocAndRot(!1, 0), TsAnimNotifyStateTurnAdd
                .TmpRotator.Yaw = n * (t - a), r.AddActorLocalRotation(TsAnimNotifyStateTurnAdd.TmpRotator,
                    "TsAnimNotifyStateTurnAdd", !1), s.PreFrameAngle = t, o && r.SetForbidSettingLocAndRot(!
                    0, 0), !0) : (s.CalcTurningRate(r, this.CurrentTimeLength, this.AffectType), s.NeedTurn)
            )
    }
    K2_NotifyEnd(t, i) {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var e = t.CharacterActorComponent;
        if (!e?.Valid) return !1;
        if (e.GetSequenceBinding()) return !1;
        if (!e.IsMoveAutonomousProxy) return !1;
        TsAnimNotifyStateTurnAdd.CachedMap?.delete(t);
        t = e.Entity.GetComponent(195);
        return t && (t.IsTurning = !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "TurnAdd End", [
            "EntityId", e.Entity.Id
        ], ["Current", e.ActorRotationProxy], ["Input", e.InputRotatorProxy]), !0
    }
    GetNotifyName() {
        return "根据RootLook曲线控制角色转向"
    }
    static Initialize() {
        TsAnimNotifyStateTurnAdd.IsInit || (TsAnimNotifyStateTurnAdd.CachedMap = new Map,
            TsAnimNotifyStateTurnAdd.TmpRotator = new UE.Rotator(0, 0, 0), TsAnimNotifyStateTurnAdd
            .IsInit = !0)
    }
}
TsAnimNotifyStateTurnAdd.IsInit = !1, TsAnimNotifyStateTurnAdd.CachedMap = void 0, TsAnimNotifyStateTurnAdd.TmpRotator =
    void 0, exports.default = TsAnimNotifyStateTurnAdd;
//# sourceMappingURL=TsAnimNotifyStateTurnAdd.js.map
