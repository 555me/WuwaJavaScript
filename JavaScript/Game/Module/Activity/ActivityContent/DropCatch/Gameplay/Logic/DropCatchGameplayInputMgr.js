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
        super(...arguments), this.MKg = new Map, this.MvC = 0
    }
    Init() {
        this.Reset(), this.EKg()
    }
    Reset() {
        this.RKg()
    }
    Set(t, e, a) {
        var i = this.MKg.get(t);
        i ? i.Set(e, a) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", [
            "channel:", t
        ])
    }
    Get(t, e) {
        var a = this.MKg.get(t);
        return a ? a.Get(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", [
            "channel:", t
        ]), e)
    }
    Delete(t, e) {
        var a = this.MKg.get(t);
        a ? a.Delete(e) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", [
            "channel:", t
        ])
    }
    Destroy() {
        this.RKg()
    }
    EKg() {
        this.bKg(0)
    }
    RKg() {
        this.LKg(0)
    }
    bKg(t) {
        const e = new DropCatchGameplayInput_1.DropCatchGameplayInput;
        e.Init(t => {
            void 0 === t ? this.Context.GetProxy()
                .GetGameplayView()
                ?.GetJoystickView()
                ?.SetHandleByDirection(0) : 1 === t && this.Context.GetProxy()
                .GetGameplayView()
                ?.GetJoystickView()
                ?.SetHandleByDirection(e.Get(0))
        }), this.MKg.set(t, e)
    }
    LKg(t) {
        this.MKg.delete(t)
    }
    OnReadyTick(t) {
        this.MKg.get(0)
            ?.OnTick()
    }
    OnTick(t) {
        for (const e of this.MKg.values()) e.OnTick();
        0 < this.MvC && (this.MvC -= t, this.MvC <= 0) && this.EvC()
    }
    SetMoveDirectionCommand(t, e) {
        this.MvC = (e ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond, this.Set(0, 1, t)
    }
    EvC() {
        this.MvC = 0, this.Delete(0, 1)
    }
}
exports.DropCatchGameplayInputMgr = DropCatchGameplayInputMgr;
//# sourceMappingURL=DropCatchGameplayInputMgr.js.map
