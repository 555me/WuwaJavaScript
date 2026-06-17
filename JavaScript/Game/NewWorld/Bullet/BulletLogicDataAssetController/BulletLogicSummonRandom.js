"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletLogicSummonRandom = void 0;
const UE = require("ue"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    BulletLogicController_1 = require("./BulletLogicController");
class BulletLogicSummonRandom extends BulletLogicController_1.BulletLogicController {
    constructor(e, o) {
        super(e, o)
    }
    BulletLogicAction() {
        var e = this.Bullet.GetBulletInfo(),
            o = e.Attacker,
            e = new UE.TransformDouble(e.GetActorRotation()
                .ToUeRotator(), e.GetActorLocation()
                .ToUeVector(), Vector_1.Vector.OneVectorDouble);
        ControllerHolder_1.ControllerHolder.CreatureController.SummonRandomRequest(o.Id, this.LogicController
            .SummonIndex, e, this.LogicController.SkillId, this.LogicController.IsVisible)
    }
    OnBulletDestroy() {
        var e, o;
        this.LogicController.DestroySummonOnDestroy && (o = (e = this.Bullet.GetBulletInfo()
                    .Attacker)
                .GetComponent(0)
                .GetSummonRandomEntityId(this.LogicController.SummonIndex)) && ControllerHolder_1
            .ControllerHolder.CreatureController.RemoveSummonEntityByServerIdRequest(this.LogicController
                .SkillId, e.Id, o)
    }
}
exports.BulletLogicSummonRandom = BulletLogicSummonRandom;
//# sourceMappingURL=BulletLogicSummonRandom.js.map
