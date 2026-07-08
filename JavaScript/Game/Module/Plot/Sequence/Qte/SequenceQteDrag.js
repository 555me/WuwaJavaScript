"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceQteDrag = void 0;
const SequenceQteHandleBase_1 = require("./SequenceQteHandleBase");
class SequenceQteDrag extends SequenceQteHandleBase_1.SequenceQteHandleBase
{
    OnCommonQteFinished()
    {
        var e;
        this.Context.IsCheckByRealInput && (e = this.Context.IsSuccess(); this.Progress = this.Context.GetSequenceResultProgress(e); this.ProgressLerpSpeed = this.Context.GetSequenceResultLerpSpeedInProgress(e)), super.OnCommonQteFinished()
    }
    OnReceiveTick(e)
    {
        this.HasCommonQteFinished ? this.Progress = this.Context.GetSequenceResultProgress(!this.Context.IsFail()) : this.Progress = this.Context.GetProgress()
    }
    UpdateSequenceQte(e)
    {
        super.UpdateSequenceQte(e);
        this.HasCommonQteFinished && this.Context.GetSequenceResultProgress(!this.Context.IsFail()) <= 0 && this.CheckProgressFinish() && (this.MarkSequenceQtePending = !1)
    }
}
exports.SequenceQteDrag = SequenceQteDrag;
//# sourceMappingURL=SequenceQteDrag.js.map
