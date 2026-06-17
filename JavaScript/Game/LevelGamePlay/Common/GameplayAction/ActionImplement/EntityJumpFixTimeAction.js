"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EntityJumpFixTimeAction = void 0;
const MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    CharacterActorComponent_1 = require("../../../../NewWorld/Character/Common/Component/CharacterActorComponent"),
    EntityBaseMoveAction_1 = require("./EntityBaseMoveAction");
class EntityJumpFixTimeAction extends EntityBaseMoveAction_1.EntityMoveAction {
    constructor() {
        super(...arguments), this.V4f = 0, this.BDc = 0, this._ae = Vector_1.Vector.Create(), this.cz = Vector_1
            .Vector.Create(), this.cie = Rotator_1.Rotator.Create()
    }
    OnExecuteAction() {
        var t, i = this.GetMoveActorComp();
        i ? (t = this.Config, this.V4f = 0, this._ae.DeepCopy(i.ActorLocationProxy), i = this.TargetLocation.Z -
            this._ae.Z, this.BDc = 0 <= i ? MathCommon_1.MathCommon.Clamp(i / t.MaxRiseHeightEdge, 0, 1) :
            MathCommon_1.MathCommon.Clamp(i / t.MaxFallHeightEdge, -1, 0)) : this.FinishExecute()
    }
    OnInterruptAction() {}
    TickAction(i) {
        var e = this.GetMoveActorComp();
        if (e) {
            var o = this.Config;
            if (this.V4f += i, this.V4f >= o.JumpTime) e.SetActorLocationAndRotation(this.TargetLocation
                    .ToUeVector(), this.TargetRotator.ToUeRotator(), "EntityJumpFixTimeAction"),
                e instanceof CharacterActorComponent_1.CharacterActorComponent && e.SetInputRotator(this.cie),
                this.FinishExecute();
            else {
                var s = MathCommon_1.MathCommon.Clamp(this.V4f / o.JumpTime, 0, 1),
                    h = (Vector_1.Vector.Lerp(this._ae, this.TargetLocation, s, this.cz), this.FDc(s, 2));
                let t = 0;
                t = (0 < this.BDc ? o.MoveRiseCurve : o.MoveFallCurve)
                    .GetFloatValue(s);
                s = Math.abs(this.BDc), h = (h * (1 - s) + t * s) * o.MoveBaseHeightOffset, s = (this.cz.Z += h,
                    e.ActorRotationProxy);
                s.Equals2(this.TargetRotator) ? e.SetActorLocation(this.cz.ToUeVector(),
                    "EntityJumpFixTimeAction", !1) : (this.cie.DeepCopy(this.TargetRotator), MathUtils_1
                    .MathUtils.RotatorInterpConstantTo(s, this.cie, i * MathUtils_1.MathUtils
                        .MillisecondToSecond, o.RotateSpeed, this.cie), e.SetActorLocationAndRotation(this
                        .cz.ToUeVector(), this.cie.ToUeRotator(), "EntityJumpFixTimeAction", !1),
                    e instanceof CharacterActorComponent_1.CharacterActorComponent && e.SetInputRotator(this
                        .cie))
            }
        } else this.FinishExecute()
    }
    FDc(t, i) {
        return 1 - Math.pow(Math.abs(2 * t - 1), i)
    }
}
exports.EntityJumpFixTimeAction = EntityJumpFixTimeAction;
//# sourceMappingURL=EntityJumpFixTimeAction.js.map
