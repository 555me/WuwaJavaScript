"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PassiveSkillPlayerQueueController = exports.PassiveSkillPlayerQueue = void 0;
const Queue_1 = require("../../../../../../Core/Container/Queue"),
    ControllerBase_1 = require("../../../../../../Core/Framework/ControllerBase"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
class PassiveSkillPlayerQueue {
    constructor() {
        this.Gbm = new Queue_1.Queue, this.w_f = void 0
    }
    DoActionCheckCd(e) {
        return this.w_f ? (this.Gbm.Push(e), !1) : (this.L_f(e), !0)
    }
    jm() {
        void 0 !== this.w_f && (TimerSystem_1.TimerSystem.Has(this.w_f) && TimerSystem_1.TimerSystem.Remove(this.w_f), this.w_f = void 0)
    }
    P_f() {
        var e;
        this.jm(), this.Gbm.Empty || (e = this.Gbm.Pop()) && this.L_f(e)
    }
    L_f(e) {
        this.jm();
        e = e();
        e > TimerSystem_1.MIN_TIME ? this.w_f = TimerSystem_1.TimerSystem.Delay(this.P_f.bind(this), e) : this.w_f = TimerSystem_1.TimerSystem.Next(this.P_f.bind(this))
    }
    Clear() {
        this.jm(), this.Gbm.Clear()
    }
}
exports.PassiveSkillPlayerQueue = PassiveSkillPlayerQueue;
class PassiveSkillPlayerQueueController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.mp.Clear(), !0
    }
    static OnClear() {
        return this.mp.Clear(), !0
    }
    static DoAction(e) {
        return this.mp.DoActionCheckCd(e)
    }
}(exports.PassiveSkillPlayerQueueController = PassiveSkillPlayerQueueController).mp = new PassiveSkillPlayerQueue;
//# sourceMappingURL=PassiveSkillPlayerQueueController.js.map