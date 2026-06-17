"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletLogicAdditiveAccelerateController = void 0;
const Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    BulletPool_1 = require("../Model/BulletPool"),
    BulletLogicController_1 = require("./BulletLogicController");
class BulletLogicAdditiveAccelerateController extends BulletLogicController_1.BulletLogicController {
    constructor(t, l) {
        super(t, l), this.a7o = void 0, this.a7o = l.GetBulletInfo()
    }
    BulletLogicAction() {
        var t, l, e, o = this.LogicController;
        2 !== this.a7o.BulletDataMain.Move.Trajectory && (t = this.a7o.MoveInfo, this.a7o.AttackerMoveComp
            ?.IsStandardGravity ? (t.AdditiveAccelerateCurve = o.AccelerationCurve, t.BaseAdditiveAccelerate
                .FromUeVector(o.Acceleration), t.AdditiveAccelerate.FromUeVector(o.Acceleration)) : (l =
                Quat_1.Quat.Create(), GravityUtils_1.GravityUtils.GetBaseQuatInGravityForActor(this.a7o
                    .AttackerActorComp, l), (e = BulletPool_1.BulletPool.CreateVector())
                .FromUeVector(o.Acceleration), l.RotateVector(e, t.BaseAdditiveAccelerate), BulletPool_1
                .BulletPool.RecycleVector(e), t.AdditiveAccelerate.FromUeVector(t.BaseAdditiveAccelerate)))
    }
}
exports.BulletLogicAdditiveAccelerateController = BulletLogicAdditiveAccelerateController;
//# sourceMappingURL=BulletLogicAdditiveAccelerateController.js.map
