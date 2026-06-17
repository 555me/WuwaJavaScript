"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleStateMachine = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class VehicleStateMachine {
    constructor() {
        this.kh = new Map, this.xz = void 0
    }
    Start(t) {
        return void 0 !== this.xz ? (Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "状态机重复启动", [
            "state", t
        ]), !1) : (this.xz = this.GetState(t), !!this.xz && (this.xz.Enter(0), !0))
    }
    Destroy() {
        for (const t of this.kh.values()) t.Destroy()
    }
    Update(t) {
        this.xz && this.xz.Update(t)
    }
    OnEnterPlayerRange() {
        this.xz && this.xz.OnEnterPlayerRange()
    }
    OnLeavePlayerRange() {
        this.xz && this.xz.OnLeavePlayerRange()
    }
    Switch(t, ...e) {
        var s, i;
        return void 0 === this.xz ? (Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "状态机没有开始", [
            "state", t
        ]), !1) : !!(s = this.GetState(t)) && (i = this.xz.State, this.xz.Exit(t), this.xz = s, this.xz.Enter(i,
            ...e), !0)
    }
    AddState(t, e) {
        this.kh.has(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "状态重复添加", ["state", t]) :
            this.kh.set(t, e)
    }
    GetState(t) {
        var e = this.kh.get(t);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "状态不存在", ["state", t]), e
    }
    GetCurrentState() {
        return this.xz?.State ?? 0
    }
}
exports.VehicleStateMachine = VehicleStateMachine;
//# sourceMappingURL=VehicleStateMachine.js.map
