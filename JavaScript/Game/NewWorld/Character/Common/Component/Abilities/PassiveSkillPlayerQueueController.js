"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PassiveSkillPlayerQueueController = exports.PassiveSkillPlayerQueue = void 0;
const Queue_1 = require("../../../../../../Core/Container/Queue"),
    ControllerBase_1 = require("../../../../../../Core/Framework/ControllerBase"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
class PassiveSkillPlayerQueue {
    constructor() {
        this.Vwm = new Queue_1.Queue, this.tdf = void 0
    }
    DoActionCheckCd(e) {
        return this.tdf ? (this.Vwm.Push(e), !1) : (this.idf(e), !0)
    }
    jm() {
        void 0 !== this.tdf && (TimerSystem_1.TimerSystem.Has(this.tdf) && TimerSystem_1.TimerSystem.Remove(this
            .tdf), this.tdf = void 0)
    }
    rdf() {
        var e;
        this.jm(), this.Vwm.Empty || (e = this.Vwm.Pop()) && this.idf(e)
    }
    idf(e) {
        this.jm();
        e = e();
        e > TimerSystem_1.MIN_TIME ? this.tdf = TimerSystem_1.TimerSystem.Delay(this.rdf.bind(this), e) : this.tdf =
            TimerSystem_1.TimerSystem.Next(this.rdf.bind(this))
    }
    Clear() {
        this.jm(), this.Vwm.Clear()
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
    }(exports.PassiveSkillPlayerQueueController = PassiveSkillPlayerQueueController)
    .mp = new PassiveSkillPlayerQueue;
//# sourceMappingURL=PassiveSkillPlayerQueueController.js.map
