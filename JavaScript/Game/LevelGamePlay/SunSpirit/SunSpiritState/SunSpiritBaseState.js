"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritBaseState = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class SunSpiritBaseState {
    constructor(t, i) {
        this.StateTypeInternal = t, this.SunSpiritData = i, this.DIe = 0, this.IsFinished = !1
    }
    get StateType() {
        return this.StateTypeInternal
    }
    Enter() {
        if (1 & this.DIe) return !1;
        this.DIe |= 1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 进入状态", ["StateType", this
            .StateType
        ], ["StateName", this.constructor.name]);
        var t = this.OnEnter();
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 进入状态结束", ["StateType", this
            .StateType], ["StateName", this.constructor.name], ["Result", t]), this.DIe |= 2, t
    }
    OnEnter() {
        return !0
    }
    Exit() {
        4 & this.DIe || (this.DIe |= 4, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 退出状态", [
            "StateType", this.StateType
        ], ["StateName", this.constructor.name]), this.OnExit(), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "SunSpirit", 39, "日灵: 退出状态结束", ["StateType", this.StateType], ["StateName", this.constructor
                .name
            ]), this.DIe |= 8)
    }
    OnExit() {}
    Tick(t) {
        this.IsTickable() && this.OnTick(t)
    }
    OnTick(t) {}
    IsSameState(t) {
        return this.StateType === t.StateType && t instanceof this.constructor
    }
    IsTickable() {
        return !(!(2 & this.DIe) || 8 & this.DIe || this.OnTick === SunSpiritBaseState.prototype.OnTick)
    }
}
exports.SunSpiritBaseState = SunSpiritBaseState;
//# sourceMappingURL=SunSpiritBaseState.js.map
