"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SequenceQteContinuousClick = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    SequenceQteHandleBase_1 = require("./SequenceQteHandleBase");
class SequenceQteContinuousClick extends SequenceQteHandleBase_1.SequenceQteHandleBase {
    OnBegin() {
        super.OnBegin(), this.MarkSequenceQtePending = !0, 0 < this.Context.EnergyInterpSpeedPerMs ? this
            .TickInterval = 0 : this.TickInterval = 200
    }
    OnReceiveTick(e) {
        this.Progress = MathUtils_1.MathUtils.Clamp(this.Context.CurrentEnergyPercent * SequenceQteHandleBase_1
            .PERCENT, 0, 1)
    }
}
exports.SequenceQteContinuousClick = SequenceQteContinuousClick;
//# sourceMappingURL=SequenceQteContinuousClick.js.map
