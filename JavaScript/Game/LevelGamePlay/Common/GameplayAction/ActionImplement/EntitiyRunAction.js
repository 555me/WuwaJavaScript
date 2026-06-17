"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EntityRunAction = void 0;
const Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    CharacterActorComponent_1 = require("../../../../NewWorld/Character/Common/Component/CharacterActorComponent"),
    EntityBaseMoveAction_1 = require("./EntityBaseMoveAction");
class EntityRunAction extends EntityBaseMoveAction_1.EntityMoveAction {
    constructor() {
        super(...arguments), this.xsr = Vector_1.Vector.Create(), this.cz = Vector_1.Vector.Create(), this.cie =
            Rotator_1.Rotator.Create()
    }
    OnExecuteAction() {
        var t = this.GetMoveActorComp();
        t ? (this.TargetLocation.Subtraction(t.ActorLocationProxy, this.xsr), this.xsr.Normalize()) : this
            .FinishExecute()
    }
    OnInterruptAction() {}
    TickAction(t) {
        var i, s, o, e = this.GetMoveActorComp();
        e ? (i = this.Config, s = e.ActorLocationProxy, this.TargetLocation.Subtraction(s, this.cz), this.cz
            .SizeSquared() < (o = i.MoveSpeed * t * MathUtils_1.MathUtils.MillisecondToSecond) * o ? (e
                .SetActorLocationAndRotation(this.TargetLocation.ToUeVector(), this.TargetRotator
                    .ToUeRotator(), "EntityRunAction"), e instanceof CharacterActorComponent_1
                .CharacterActorComponent && e.SetInputRotator(this.cie), this.FinishExecute()) : (this.cz
                .DeepCopy(this.xsr), this.cz.MultiplyEqual(o), this.cz.AdditionEqual(s), (o = e
                    .ActorRotationProxy)
                .Equals2(this.TargetRotator) ? e.SetActorLocation(this.cz.ToUeVector(), "EntityRunAction", !
                    1) : (this.cie.DeepCopy(this.TargetRotator), MathUtils_1.MathUtils
                    .RotatorInterpConstantTo(o, this.cie, t * MathUtils_1.MathUtils.MillisecondToSecond, i
                        .RotateSpeed, this.cie), e.SetActorLocationAndRotation(this.cz.ToUeVector(), this
                        .cie.ToUeRotator(), "EntityRunAction", !1), e instanceof CharacterActorComponent_1
                    .CharacterActorComponent && e.SetInputRotator(this.cie)))) : this.FinishExecute()
    }
}
exports.EntityRunAction = EntityRunAction;
//# sourceMappingURL=EntitiyRunAction.js.map
