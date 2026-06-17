"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchFsmBase = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class FloroRanchFsmBase
{

    constructor()
    {

        this.CurrentState = void 0;
        this.CurrentStateType = void 0;
        this.StateMap = new Map
    }
    Init()
    {

        this.InitStateInstance()
    }
    Tick(t)
    {

        this.CurrentState && this.CurrentState.Tick(t)
    }
    RegisterState(t, e)
    {

        this.StateMap.has(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "FloroRanchFsmBase 注册状态失败", ["stateType", t]) : this.StateMap.set(t, e)
    }
    ChangeState(t)
    {

        var e;
        this.CheckCanChangeState(this.CurrentStateType, t) && (e = this.Usu(t)) && (this.CurrentState && this.CurrentState.Exit(); this.CurrentStateType = t; this.CurrentState = e; this.CurrentState.Enter())
    }
    Usu(t)
    {

        if (this.StateMap.has(t)) return this.StateMap.get(t);
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "FloroRanchStageFsm 获取状态实例失败", ["stateType", t])
    }
    GetCurrentStateType()
    {

        return this.CurrentStateType
    }
    GetCurrentState()
    {

        return this.CurrentState
    }
}
exports.FloroRanchFsmBase = FloroRanchFsmBase;
//# sourceMappingURL=FloroRanchFsmBase.js.map
