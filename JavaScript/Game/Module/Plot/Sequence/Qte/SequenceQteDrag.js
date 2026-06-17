"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SequenceQteDrag = void 0;
const SequenceQteHandleBase_1 = require("./SequenceQteHandleBase");
class SequenceQteDrag extends SequenceQteHandleBase_1.SequenceQteHandleBase {
    OnCommonQteFinished() {
        this.Context.IsPreSuccess && this.ProgressLerpSpeed < 0 && (this.Progress = 1, this.ProgressLerpSpeed =
            this.Context.LerpSpeedInProgress), super.OnCommonQteFinished()
    }
    OnReceiveTick(e) {
        this.HasCommonQteFinished ? this.Progress = 1 : this.Progress = this.Context.GetProgress()
    }
}
exports.SequenceQteDrag = SequenceQteDrag;
//# sourceMappingURL=SequenceQteDrag.js.map
