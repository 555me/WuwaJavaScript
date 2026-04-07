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
        this.NeedTurn = !1, this.AddRate = 0, this.TotalTime = 0, this.StartAngle = 0, this.EndAngle = 0, this.PreFrameAngle = 0, this.IsInit = !1, this.IsRootMotionValid = !1, this.TotalTime = t
    }
    CalcTurningRate(t, e, i) {
        var r, n = t.Entity.GetComponent(190),
            n = (this.EndAngle = n.MainAnimInstance.GetMainAnimsCurveValueWithDelta(CharacterNameDefines_1.CharacterNameDefines.ROOT_LOOK, this.TotalTime - e), this.StartAngle = n.MainAnimInstance.GetMainAnimsCurveValueWithDelta(CharacterNameDefines_1.CharacterNameDefines.ROOT_LOOK, 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "TurnAdd 1058338", ["EntityId", t.Entity.Id], ["endAngle", this.EndAngle], ["startTime", e], ["startAngle", this.StartAngle]), this.EndAngle - this.StartAngle);
        MathUtils_1.MathUtils.IsNearlyZero(n) || (e = MathUtils_1.MathUtils.WrapAngle(GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInput(t)), r = this.IsRootMotionValid ? e - n : e, this.AddRate = r / n, this.NeedTurn = !0, this.PreFrameAngle = this.StartAngle, this.IsInit = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "TurnAdd 1058338", ["EntityId", t.Entity.Id], ["needAddAngle", r], ["Current", t.ActorRotationProxy], ["Input", t.InputRotatorProxy], ["Delta", e]))
    }
}
class TsAnimNotifyStateTurnAdd extends UE.KuroAnimNotifyState {
    Constructor() {}
    K2_NotifyBegin(t, e, i) {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var r = t.CharacterActorComponent;
        if (!r?.Valid) return !1;
        if (r.GetSequenceBinding()) return !1;
        if (!r.IsMoveAutonomousProxy) return !1;
        TsAnimNotifyStateTurnAdd.Initialize();
        i = new TurningParams(i), i.IsRootMotionValid = r.NeedFixBornLocation, TsAnimNotifyStateTurnAdd.CachedMap.set(t, i), t = r.Entity.GetComponent(194);
        return t && (t.IsTurning = !0), !0
    }
    K2_NotifyTick(t, e, i) {
        var r, n, s, a, d, t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(r = t.CharacterActorComponent)?.Valid && !(r.GetSequenceBinding() || !r.IsMoveAutonomousProxy || !(s = r.Entity.GetComponent(190))?.Valid || !(n = TsAnimNotifyStateTurnAdd.CachedMap.get(t))) && (n.IsInit ? !!n.NeedTurn && (t = n.AddRate, s = s.MainAnimInstance.GetMainAnimsCurveValueWithDelta(CharacterNameDefines_1.CharacterNameDefines.ROOT_LOOK, 0), a = n.PreFrameAngle, (d = !!r.Entity.GetComponent(245)?.IsOnVehicle) && r.SetForbidSettingLocAndRot(!1, 0), TsAnimNotifyStateTurnAdd.TmpRotator.Yaw = t * (s - a), r.AddActorLocalRotation(TsAnimNotifyStateTurnAdd.TmpRotator, "TsAnimNotifyStateTurnAdd", !1), n.PreFrameAngle = s, d && r.SetForbidSettingLocAndRot(!0, 0), !0) : (n.CalcTurningRate(r, this.CurrentTimeLength, i), n.NeedTurn))
    }
    K2_NotifyEnd(t, e) {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var i = t.CharacterActorComponent;
        if (!i?.Valid) return !1;
        if (i.GetSequenceBinding()) return !1;
        if (!i.IsMoveAutonomousProxy) return !1;
        TsAnimNotifyStateTurnAdd.CachedMap?.delete(t);
        t = i.Entity.GetComponent(194);
        return t && (t.IsTurning = !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "TurnAdd End", ["EntityId", i.Entity.Id], ["Current", i.ActorRotationProxy], ["Input", i.InputRotatorProxy]), !0
    }
    GetNotifyName() {
        return "根据RootLook曲线控制角色转向"
    }
    static Initialize() {
        TsAnimNotifyStateTurnAdd.IsInit || (TsAnimNotifyStateTurnAdd.CachedMap = new Map, TsAnimNotifyStateTurnAdd.TmpRotator = new UE.Rotator(0, 0, 0), TsAnimNotifyStateTurnAdd.IsInit = !0)
    }
}
TsAnimNotifyStateTurnAdd.IsInit = !1, TsAnimNotifyStateTurnAdd.CachedMap = void 0, TsAnimNotifyStateTurnAdd.TmpRotator = void 0, exports.default = TsAnimNotifyStateTurnAdd;
//# sourceMappingURL=TsAnimNotifyStateTurnAdd.js.map