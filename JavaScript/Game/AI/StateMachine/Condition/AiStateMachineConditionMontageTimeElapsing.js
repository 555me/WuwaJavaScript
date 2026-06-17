"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiStateMachineConditionMontageTimeElapsing = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    AiStateMachineCondition_1 = require("./AiStateMachineCondition");
class AiStateMachineConditionMontageTimeElapsing extends AiStateMachineCondition_1.AiStateMachineCondition {
    constructor() {
        super(...arguments), this.Ql = -0, this.fne = void 0, this.sbu = t => {
            this.ResultSelf = !0, this.Node?.Activated && this.Node.Owner.TickStateMachine(this.Result,
                "AiStateMachineConditionMontageTimeElapsing", this.Node.Name)
        }
    }
    RegisterEvents() {
        return !(!super.RegisterEvents() || !this.fne || EventSystem_1.EventSystem.HasWithTarget(this.fne,
            EventDefine_1.EEventName.OnMontageRemain, this.sbu) || (EventSystem_1.EventSystem
            .AddWithTarget(this.fne, EventDefine_1.EEventName.OnMontageRemain, this.sbu), 0))
    }
    UnregisterEvents() {
        return !!(super.UnregisterEvents() && this.fne && EventSystem_1.EventSystem.HasWithTarget(this.fne,
            EventDefine_1.EEventName.OnMontageRemain, this.sbu)) && (EventSystem_1.EventSystem
            .RemoveWithTarget(this.fne, EventDefine_1.EEventName.OnMontageRemain, this.sbu), !0)
    }
    abu() {
        var t;
        this.fne && (t = 0 < (t = this.fne.GetTimeLength()) && t >= this.fne.GetTimeElapsing() ? t - this.fne
            .GetTimeElapsing() : -1, this.fne.RemainedTrigger = t, this.RegisterEvents())
    }
    OnInit(t) {
        return this.HasTaskFinishCondition = !0, this.Ql = .001 * t.CondMontageTimeElapsing.Time, 102 !== this
            .Node.Task?.Type && 3 !== this.Node.Task?.Type && 105 !== this.Node.Task?.Type ? this.Node.Owner
            .PushErrorMessage(`初始化条件[动画播放时间]失败，node[${this.Node.Name}|${this.Node.Uuid}], to:` + this.Transition
                .To) : (this.fne = this.Node.Task, this.abu()), !0
    }
    OnEnter() {
        this.fne?.HasResource ? this.Node.TaskFinished ? this.ResultSelf = !0 : this.fne?.Playing && (this
            .ResultSelf = this.fne.GetTimeElapsing() >= this.Ql) : this.ResultSelf = !1
    }
    OnTick() {
        this.fne?.HasResource ? this.Node.TaskFinished ? this.ResultSelf = !0 : this.fne?.Playing && (this
            .ResultSelf = this.fne.GetTimeElapsing() >= this.Ql) : this.ResultSelf = !1
    }
    OnExit() {
        this.ResultSelf = !1
    }
    OnClear() {
        this.UnregisterEvents(), this.fne = void 0
    }
    ToString(t, i = 0) {
        super.ToString(t, i), t.Append(`动画播放时间大于 [${this.Ql.toFixed(1)}
`)
    }
}
exports.AiStateMachineConditionMontageTimeElapsing = AiStateMachineConditionMontageTimeElapsing;
//# sourceMappingURL=AiStateMachineConditionMontageTimeElapsing.js.map
