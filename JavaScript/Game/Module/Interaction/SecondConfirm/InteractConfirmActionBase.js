"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InteractConfirmBoxActionBase = exports.InteractConfirmActionBase = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class InteractConfirmActionBase
{

    constructor()
    {

        this.Context = void 0
    }
    Execute(t)
    {

        return this.Context = t;
        this.OnExecute(t)
    }
    Cancel()
    {

        this.OnCancel();
        this.Clear()
    }
    Clear()
    {

        this.Context = void 0;
        this.OnClear()
    }
    OnExecute(t)
    {

        return !0
    }
    OnCancel()
    {}
    OnClear()
    {}
    ExecuteFinish(t)
    {

        this.Context && (this.Context.ConfirmCallback && this.Context.ConfirmCallback(this.Context.Handle, t; this.Context.Option); this.Clear())
    }
}
class InteractConfirmBoxActionBase extends(exports.InteractConfirmActionBase = InteractConfirmActionBase)
{

    OnExecute(t)
    {

        return !!t.Option?.ConfirmBox && !!(t = this.ConfigConfirmBoxData()) && (ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t), !0)
    }
    OnCancel()
    {

        ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() && ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView();
        this.ExecuteFinish(!1)
    }
}
exports.InteractConfirmBoxActionBase = InteractConfirmBoxActionBase;
//# sourceMappingURL=InteractConfirmActionBase.js.map
