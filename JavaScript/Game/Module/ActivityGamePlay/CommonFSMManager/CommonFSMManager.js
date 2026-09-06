"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonFsmManager = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class CommonFsmManager
{
    constructor()
    {
        this.StateParentInfo = new Map;
        this.StateMap = new Map;
        this.CurrentStateType = 0;
        this.CurrentState = void 0;
        this.lov = !1;
        this.IC = !1;
        this._ov = void 0
    }
    Init()
    {
        this.IC ? Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 78, "CommonFsmManager 重复初始化") : (this.InitState(); this.IC = !0)
    }
    Clear()
    {
        this.IC && (this.CurrentState && this.CurrentState.Exit(void 0); this.CurrentState = void 0; this.CurrentStateType = 0; this.StateMap.clear(); this.StateParentInfo.clear(); this.lov = !1; this.IC = !1; this._ov = void 0)
    }
    Tick(t)
    {
        this.lov || this.CurrentState && this.CurrentState.Tick(t)
    }
    RegisterTransition(t, i)
    {
        this.StateParentInfo.has(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 78, "CommonFsmManager 状态流转重复", ["from", t]) : this.StateParentInfo.set(t, i)
    }
    RegisterState(t, i)
    {
        this.StateMap.has(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 78, "CommonFsmManager 注册状态失败", ["stateType", i]) : this.StateMap.set(t, i)
    }
    async ChangeState(t)
    {
        var i, s;
        this.lov ? this._ov = t : this.CheckCanChangeState(this.CurrentStateType, t) && (s = this.Usu(t)) ? (this.lov = !0; i = void 0 !== this.CurrentState ? this.CurrentStateType : void 0; this.CurrentState && (this.CurrentState.Exit(t), await this.CurrentState.ExitAsync(t)); this.CurrentStateType = t; this.CurrentState = s; this.CurrentState.Enter(i), await this.CurrentState.EnterAsync(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Activity", 78, "CommonFsmManager 状态转换", ["prev", i], ["cur", t]); this.lov = !1, void 0 !== this._ov && (s = this._ov; this._ov = void 0, await this.ChangeState(s))) : this._ov = void 0
    }
    Usu(t)
    {
        if (this.StateMap.has(t)) return this.StateMap.get(t);
        Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 78, "CommonFsmManager 获取状态实例失败")
    }
    GetCurrentStateType()
    {
        return this.CurrentStateType
    }
    GetCurrentState()
    {
        return this.CurrentState
    }
    CheckCanChangeState(t, i)
    {
        return void 0 === this.CurrentState || void 0 !== (t = this.StateParentInfo.get(t)) && t.includes(i)
    }
}
exports.CommonFsmManager = CommonFsmManager;
//# sourceMappingURL=CommonFSMManager.js.map
