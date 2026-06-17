"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PerformSwitchState = void 0;
const TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    PerformActionBase_1 = require("./PerformActionBase"),
    SWITCH_STATE_MAX_TIME = 3e4,
    FORCE_DELAY_UPDATE_TIME = 100;
class PerformSwitchState extends PerformActionBase_1.PerformActionBase {
    constructor() {
        super(...arguments), this.IsAtomic = !0, this.Jh = void 0, this.Sj_ = void 0, this.Mj_ = void 0, this
            .ASp = void 0, this.qYm = () => {
                this.Mj_ = void 0, this.Jh.GetComponent(202)
                    ?.SwitchAnimState(this.Param)
            }, this.$rr = () => {
                EventSystem_1.EventSystem.RemoveWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnEnd, this
                    .$rr), this.Lmu()
            }, this.wmu = () => {
                this.Jh?.Valid && (EventSystem_1.EventSystem.HasWithTarget(this.Jh, EventDefine_1.EEventName
                        .NpcAnimStateSwitchEnd, this.wmu) && EventSystem_1.EventSystem.RemoveWithTarget(this
                        .Jh, EventDefine_1.EEventName.NpcAnimStateSwitchEnd, this.wmu), EventSystem_1
                    .EventSystem.HasWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnEnd, this.$rr) &&
                    EventSystem_1.EventSystem.RemoveWithTarget(this.Jh, EventDefine_1.EEventName
                        .CharTurnEnd, this.$rr), this.Sj_?.Remove(), this.Sj_ = void 0, this.Jh = void 0,
                    this.FinishExecute())
            }
    }
    OnExecute() {
        var t;
        this.PerformComp.Entity.GetComponent(2) && this.PerformComp.Entity.GetComponent(202)
            ?.CanSwitchAnimState(this.Param.TargetStateName) ? (this.Jh = this.PerformComp.Entity, (t = this.Jh
                    .GetComponent(49))
                .MontageManager.IsMontagePlaying() ? (t.MontageManager.StopMontage({
                    Method: 0,
                    BlendOutTime: .5
                }), this.Mj_ = TimerSystem_1.TimerSystem.Delay(this.qYm, 250)) : this.Lmu(), EventSystem_1
                .EventSystem.AddWithTarget(this.Jh, EventDefine_1.EEventName.NpcAnimStateSwitchEnd, this.wmu),
                this.Sj_ = TimerSystem_1.TimerSystem.Delay(this.wmu, SWITCH_STATE_MAX_TIME)) : this
            .FinishExecute()
    }
    Lmu() {
        (this.PerformComp?.Entity.GetComponent(195))
        ?.IsTurning ? EventSystem_1.EventSystem.AddWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnEnd,
            this.$rr) : this.ASp = TimerSystem_1.TimerSystem.Delay(() => {
            this.ASp = void 0, (this.PerformComp?.Entity.GetComponent(202))
                ?.SwitchAnimState(this.Param)
        }, FORCE_DELAY_UPDATE_TIME)
    }
    OnReset() {
        this.Jh && (EventSystem_1.EventSystem.HasWithTarget(this.Jh, EventDefine_1.EEventName
                    .NpcAnimStateSwitchEnd, this.wmu) && EventSystem_1.EventSystem.RemoveWithTarget(this.Jh,
                    EventDefine_1.EEventName.NpcAnimStateSwitchEnd, this.wmu), EventSystem_1.EventSystem
                .HasWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnEnd, this.$rr)) && EventSystem_1
            .EventSystem.RemoveWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnEnd, this.$rr), this.Sj_
            ?.Remove(), this.Sj_ = void 0, this.Jh = void 0, this.Mj_?.Remove(), this.Mj_ = void 0, this.ASp
            ?.Remove(), this.ASp = void 0
    }
}
exports.PerformSwitchState = PerformSwitchState;
//# sourceMappingURL=PerformSwitchState.js.map
