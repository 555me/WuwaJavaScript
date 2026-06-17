"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RbIdleState = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    RollBlockDefind_1 = require("../RollBlockDefind"),
    RbBaseMoveState_1 = require("./RbBaseMoveState");
class RbIdleState extends RbBaseMoveState_1.RbBaseMoveState {
    constructor() {
        super(...arguments), this.Info = void 0
    }
    Enter(e) {
        var t;
        (0, RollBlockDefind_1.isRbBlockIdleState)(e) ? (this.StateName = 1, this.Info = e, this.Owner
            .AvailableInputDirs = [], (t = Vector_1.Vector.Create())
            .FromConfigVector(e.l9_), e = Rotator_1.Rotator.Create(e.g8n.Y, e.g8n.Z, e.g8n.X), this.Owner
            .SetActorLocationAndRotation(t, e), this.IsFinishedInternal = !0) : Log_1.Log.CheckError() && Log_1
            .Log.Error("RollBlock", 31, "RbIdleState Enter without IdleState info")
    }
}
exports.RbIdleState = RbIdleState;
//# sourceMappingURL=RbIdleState.js.map
