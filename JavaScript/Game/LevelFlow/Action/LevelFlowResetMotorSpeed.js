"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowResetMotorSpeed = void 0;
const Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Global_1 = require("../../Global"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowResetMotorSpeed extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.Ist = 0
    }
    Init(e) {
        return this.Ist = e, this
    }
    OnExecute() {
        var e, t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        (t = t && t.Entity.CheckGetComponent(246)) && t.VehicleEntity?.Valid && (t = t.VehicleEntity
            .CheckGetComponent(251)) ? ((e = Vector_1.Vector.Create(t.ActorForwardProxy))
            .Multiply(this.Ist, e), t.SetActorVelocity(e), this.FinishExecute(!0)) : this.FinishExecute(!1)
    }
}
exports.LevelFlowResetMotorSpeed = LevelFlowResetMotorSpeed;
//# sourceMappingURL=LevelFlowResetMotorSpeed.js.map
