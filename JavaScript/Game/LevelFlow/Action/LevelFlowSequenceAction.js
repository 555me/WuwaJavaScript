"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowSequenceAction = void 0;
const LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowSequenceAction extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this._Tr = [];
        this.PXd = 0;
        this.AXd = (t, s) =>
        {

            s ? (this.PXd++; this.PXd >= this._Tr.length ? this.FinishExecute(!0) : ((s = this._Tr[this.PXd]).BindCompleteCallBack(this.AXd), s.Execute())) : this.FinishExecute(!1)
        }
    }
    Init(t)
    {

        return this._Tr = t, this
    }
    OnExecute()
    {

        var t;
        this._Tr.length <= 0 ? this.FinishExecute(!0) : (this.PXd = 0, (t = this._Tr[this.PXd]).BindCompleteCallBack(this.AXd), t.Execute())
    }
    OnTick(t)
    {

        this._Tr[this.PXd].Tick(t)
    }
    OnReset()
    {

        this.PXd = 0;
        this._Tr.forEach(t =>
        {

            t.Reset()
        })
    }
}
exports.LevelFlowSequenceAction = LevelFlowSequenceAction;
//# sourceMappingURL=LevelFlowSequenceAction.js.map
