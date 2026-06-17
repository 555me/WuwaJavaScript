"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PerformStopMove = void 0;
const PerformActionBase_1 = require("./PerformActionBase");
class PerformStopMove extends PerformActionBase_1.PerformActionBase {
    OnExecute() {
        var e;
        this.PerformComp.Entity.GetComponent(2) && (e = this.PerformComp.Entity.GetComponent(53)) && (0 === this
            .Param.Method ? e.PausePatrol(this.Param.SplineId, this.Param.Context) : e.StopPatrol(this.Param
                .SplineId)), this.FinishExecute()
    }
}
exports.PerformStopMove = PerformStopMove;
//# sourceMappingURL=PerformStopMove.js.map
