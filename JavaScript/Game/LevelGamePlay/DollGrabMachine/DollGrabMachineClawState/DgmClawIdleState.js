"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DgmClawIdleState = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    DgmClawBaseMoveState_1 = require("./DgmClawBaseMoveState");
class DgmClawIdleState extends DgmClawBaseMoveState_1.DgmClawBaseMoveState {
    constructor(t, s, i, e) {
        super(t, s, i, e), this.jnr = 0, this.Lhp = 0, this.bhp = 0, this.whp = 0, this.Php = 0, this
            .NextStateMap.set(4, () => this.Owner.IsMachineActive), this.NextStateMap.set(5, () => !this.Owner
                .IsMachineActive)
    }
    Enter() {
        var t;
        !this.IsFirstEnter && ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig && (this
            .IsFirstEnter = !0, t = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig,
            this.jnr = t.钩爪移动速度, this.Lhp = 100 * t.钩爪X轴移动距离限制 * .5 + 100 * t.钩爪X轴起始偏移, this.bhp = 100 * t
            .钩爪X轴移动距离限制 * -.5 + 100 * t.钩爪X轴起始偏移, this.whp = 100 * t.钩爪Y轴移动距离限制 * .5 + 100 * t.钩爪Y轴起始偏移,
            this.Php = 100 * t.钩爪Y轴移动距离限制 * -.5 + 100 * t.钩爪Y轴起始偏移)
    }
    Update(t) {
        var s = this.Owner.ClawMoveDirection,
            i = s.X * this.jnr * t / 10,
            s = s.Y * this.jnr * t / 10;
        MathUtils_1.MathUtils.IsNearlyZero(i) && MathUtils_1.MathUtils.IsNearlyZero(s) || (MathUtils_1.MathUtils
            .CommonTempVector.FromUeVector(this.ClawRootActor.D_K2_GetActorLocation()), t = MathUtils_1
            .MathUtils.CommonTempVector2, MathUtils_1.MathUtils.InverseTransformPosition(this.OwnerLocation,
                this.OwnerRotation, this.OwnerScale, MathUtils_1.MathUtils.CommonTempVector, t), t.X += i, t
            .Y += s, t.X = MathUtils_1.MathUtils.Clamp(t.X, this.bhp, this.Lhp), t.Y = MathUtils_1.MathUtils
            .Clamp(t.Y, this.Php, this.whp), this.ClawRootActor.D_K2_SetActorRelativeLocation(t
            .ToUeVector(), !1, void 0, !1))
    }
    Exit() {
        this.Owner.ClawMoveDirection.X = 0, this.Owner.ClawMoveDirection.Y = 0
    }
}
exports.DgmClawIdleState = DgmClawIdleState;
//# sourceMappingURL=DgmClawIdleState.js.map
