"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DgmClawResetState = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    DgmClawBaseMoveState_1 = require("./DgmClawBaseMoveState");
class DgmClawResetState extends DgmClawBaseMoveState_1.DgmClawBaseMoveState {
    constructor(t, s, e, i) {
        super(t, s, e, i), this.Kra = 0, this.M$e = void 0, this._G0 = 0, this.uG0 = 0, this.StateInternal = 5,
            this.NextStateMap.set(0, void 0), this.M$e = this.ClawRootActor?.D_K2_GetActorLocation()
    }
    Enter() {
        var t = this.ClawRootActor.D_K2_GetActorLocation(),
            s = this.M$e.X - t.X,
            t = this.M$e.Y - t.Y;
        this.Kra = 1e3 * ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.钩爪复位时间, this
            ._G0 = s / this.Kra, this.uG0 = t / this.Kra
    }
    Update(t) {
        super.Update(t);
        var s = this._G0 * t,
            e = this.uG0 * t;
        MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.ClawRootActor.D_K2_GetActorLocation()),
            MathUtils_1.MathUtils.CommonTempVector.X += s, MathUtils_1.MathUtils.CommonTempVector.Y += e, this
            .Kra -= t, this.Kra <= 0 || MathUtils_1.MathUtils.IsNearlyZero(s) && MathUtils_1.MathUtils
            .IsNearlyZero(e) ? (this.ClawRootActor.D_K2_SetActorLocation(this.M$e, !1, void 0, !0), this.End(),
                this.Owner.ChangeClawState(0)) : this.ClawRootActor.D_K2_SetActorLocation(MathUtils_1.MathUtils
                .CommonTempVector.ToUeVector(), !1, void 0, !0)
    }
}
exports.DgmClawResetState = DgmClawResetState;
//# sourceMappingURL=DgmClawResetState.js.map
