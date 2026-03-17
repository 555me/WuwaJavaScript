"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayInputMgr = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr"),
    DropCatchGameplayInput_1 = require("./DropCatchGameplayInput");
class DropCatchGameplayInputMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.BWg = new Map, this.rmC = 0
    }
    Init() {
        this.Reset(), this.kWg()
    }
    Reset() {
        this.GWg()
    }
    Set(t, e, a) {
        var i = this.BWg.get(t);
        i ? i.Set(e, a) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", t])
    }
    Get(t, e) {
        var a = this.BWg.get(t);
        return a ? a.Get(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", t]), e)
    }
    Delete(t, e) {
        var a = this.BWg.get(t);
        a ? a.Delete(e) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", t])
    }
    Destroy() {
        this.GWg()
    }
    kWg() {
        this.FWg(0)
    }
    GWg() {
        this.NWg(0)
    }
    FWg(t) {
        const e = new DropCatchGameplayInput_1.DropCatchGameplayInput;
        e.Init(t => {
            void 0 === t ? this.Context.GetProxy().GetGameplayView()?.GetJoystickView()?.SetHandleByDirection(0) : 0 === t && this.Context.GetProxy().GetGameplayView()?.GetJoystickView()?.SetHandleByDirection(e.Get(0))
        }), this.BWg.set(t, e)
    }
    NWg(t) {
        this.BWg.delete(t)
    }
    OnReadyTick(t) {
        this.BWg.get(0)?.OnTick()
    }
    OnTick(t) {
        for (const e of this.BWg.values()) e.OnTick();
        0 < this.rmC && (this.rmC -= t, this.rmC <= 0) && this.omC()
    }
    SetMoveDirectionCommand(t, e) {
        this.rmC = (e ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond, this.Set(0, 2, t)
    }
    omC() {
        this.rmC = 0, this.Delete(0, 2)
    }
}
exports.DropCatchGameplayInputMgr = DropCatchGameplayInputMgr;
//# sourceMappingURL=DropCatchGameplayInputMgr.js.map