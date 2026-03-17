"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayTimeMgr = void 0;
const TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayTimeMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.hKg = 0, this.oUe = 0, this.b2o = 0
    }
    Init() {
        var t = this.Context.GetProxy().GetGameplayConfig();
        this.oUe = (t?.GameplayTime ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond, this.hKg = 0, this.UpdateTime(0)
    }
    OnTick(t) {
        this.UpdateTime(t), this.lKg()
    }
    lKg() {
        this.b2o <= 0 && this.Context.GetProxy().SettleGameplay(1)
    }
    UpdateTime(t) {
        this.hKg += t, this.b2o = Math.max(0, this.oUe - this.hKg), this.Context.GetProxy().GetGameplayView()?.UpdateRemainTime()
    }
    GetTime() {
        return this.hKg
    }
    GetRemainingTime() {
        return this.b2o
    }
    AddTime(t) {
        this.oUe += t * TimeUtil_1.TimeUtil.InverseMillisecond, this.Context.GetProxy().GetGameplayViewModel()?.AddAddTime(t)
    }
}
exports.DropCatchGameplayTimeMgr = DropCatchGameplayTimeMgr;
//# sourceMappingURL=DropCatchGameplayTimeMgr.js.map