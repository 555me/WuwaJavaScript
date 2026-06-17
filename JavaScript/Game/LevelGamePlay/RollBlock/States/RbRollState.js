"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RbRollState = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    RollBlockDefind_1 = require("../RollBlockDefind"),
    RbBaseMoveState_1 = require("./RbBaseMoveState");
class RbRollState extends RbBaseMoveState_1.RbBaseMoveState {
    constructor() {
        super(...arguments), this.Info = void 0, this.fSm = Vector_1.Vector.Create(), this.gSm = 0, this.CSm =
            Vector_1.Vector.Create(), this.pSm = Vector_1.Vector.Create(), this.OHg = 0, this.vSm = void 0, this
            .GameplaySetting = void 0, this.Gtm = t => {
                var i = this.ySm(1);
                this.Owner.SetActorTransform(i), ControllerHolder_1.ControllerHolder.RollBlockController
                    .IsCurrentIncId(this.Owner.IncId) && this.NotifyServerMovementFinish(), this
                    .IsFinishedInternal = !0
            }
    }
    Enter(t) {
        (0, RollBlockDefind_1.isRbBlockRollState)(t) ? (this.StateName = 0, this.Info = t, this.Owner
            .AvailableInputDirs = [], void 0 !== (t = this.Info?.Nfu) && (this.fSm = this.Owner.PbDirToVector(
                t)), this.gSm = 0, this.vSm = this.Owner.Transform, this.GameplaySetting = ControllerHolder_1
            .ControllerHolder.RollBlockController.GameplaySetting, this.pSm = Vector_1.Vector.Create(this.fSm),
            this.pSm.CrossProductEqual(Vector_1.Vector.Create(0, 0, 1)), this.CSm = this.Owner
            .CalculateRotationCenter(RollBlockDefind_1.RB_HALF_HEIGHT, this.fSm), this.IsFinishedInternal = !1,
            this.OHg = this.Owner.IsMainController ? this.GameplaySetting.BlockRollTime : this.GameplaySetting
            .VisionBlockRollTime) : Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
            "RbIdleState Enter without MovingState info")
    }
    Update(t) {
        this.gSm >= this.OHg || this.Info && this.fSm && this.vSm && this.GameplaySetting && this.Owner && (this
                .gSm += t / TimeUtil_1.TimeUtil.InverseMillisecond, t = MathUtils_1.MathUtils.Clamp(this.gSm /
                    this.OHg, 0, 1), t = this.ySm(t), this.Owner.SetActorTransform(t), this.gSm >= this.OHg) &&
            this.Gtm(this.Owner.Entity)
    }
    ySm(t) {
        var i = Vector_1.Vector.Create(this.vSm.GetLocation()),
            e = this.vSm.GetRotation(),
            t = new UE.Quat(this.pSm.ToUeVectorOld(), -90 * MathUtils_1.MathUtils.DegToRad * t),
            s = Vector_1.Vector.Create(),
            i = (i.Subtraction(this.CSm, s), t.RotateVector(s.ToUeVectorOld())
                .op_Addition(this.CSm.ToUeVectorOld())),
            s = t.op_Multiply(e)
            .Rotator();
        return new UE.TransformDouble(s, new UE.VectorDouble(i), this.vSm.GetScale3D())
    }
}
exports.RbRollState = RbRollState;
//# sourceMappingURL=RbRollState.js.map
