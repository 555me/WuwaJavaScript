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
        super(...arguments), this.yKg = new Map, this.ZfC = 0
    }
    Init() {
        this.Reset(), this.SKg()
    }
    Reset() {
        this.IKg()
    }
    Set(t, e, a) {
        var i = this.yKg.get(t);
        i ? i.Set(e, a) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", t])
    }
    Get(t, e) {
        var a = this.yKg.get(t);
        return a ? a.Get(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", t]), e)
    }
    Delete(t, e) {
        var a = this.yKg.get(t);
        a ? a.Delete(e) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", t])
    }
    Destroy() {
        this.IKg()
    }
    SKg() {
        this.TKg(0)
    }
    IKg() {
        this.RKg(0)
    }
    TKg(t) {
        const e = new DropCatchGameplayInput_1.DropCatchGameplayInput;
        e.Init(t => {
            void 0 === t ? this.Context.GetProxy().GetGameplayView()?.GetJoystickView()?.SetHandleByDirection(0) : 1 === t && this.Context.GetProxy().GetGameplayView()?.GetJoystickView()?.SetHandleByDirection(e.Get(0))
        }), this.yKg.set(t, e)
    }
    RKg(t) {
        this.yKg.delete(t)
    }
    OnReadyTick(t) {
        this.yKg.get(0)?.OnTick()
    }
    OnTick(t) {
        for (const e of this.yKg.values()) e.OnTick();
        0 < this.ZfC && (this.ZfC -= t, this.ZfC <= 0) && this.eCC()
    }
    SetMoveDirectionCommand(t, e) {
        this.ZfC = (e ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond, this.Set(0, 1, t)
    }
    eCC() {
        this.ZfC = 0, this.Delete(0, 1)
    }
}
exports.DropCatchGameplayInputMgr = DropCatchGameplayInputMgr;
//# sourceMappingURL=DropCatchGameplayInputMgr.js.map