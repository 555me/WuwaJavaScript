"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExecutableUnitBase = void 0;
class ExecutableUnitBase
{
    constructor()
    {
        this.Qp0 = !1
    }
    get IsExecute()
    {
        return this.Qp0
    }
    Create()
    {
        return this.OnCreate()
    }
    Destroy()
    {
        this.OnDestroy()
    }
    async ExecuteAction()
    {
        this.Qp0 = !0;
        this.OnBeforeExecuteAction();
        try
        {
            await this.OnExecuteAction()
        }
        finally
        {
            this.Qp0 = !1;
            this.OnAfterExecuteAction()
        }
    }
    OnTick(t)
    {}
    OnCreate()
    {
        return !0
    }
    OnDestroy()
    {}
    OnBeforeExecuteAction()
    {}
    OnAfterExecuteAction()
    {}
    OnRollbackRestore()
    {}
}(exports.ExecutableUnitBase = ExecutableUnitBase).EnableTick = !1;
//# sourceMappingURL=ExecutableUnitBase.js.map
