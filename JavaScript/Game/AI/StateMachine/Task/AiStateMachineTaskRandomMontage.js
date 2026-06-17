"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiStateMachineTaskRandomMontage = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    CombatLog_1 = require("../../../Utils/CombatLog"),
    AiStateMachine_1 = require("../AiStateMachine"),
    AiStateMachineTask_1 = require("./AiStateMachineTask");
class AiStateMachineTaskRandomMontage extends AiStateMachineTask_1.AiStateMachineTask {
    constructor() {
        super(...arguments), this.MontageNames = void 0, this.Ine = !1, this.ose = 0, this.Rne = void 0, this
            .rse = void 0, this.MontageIndex = void 0, this.Dne = !1, this.Playing = !1, this
            .RemainedTrigger = -1, this.RandomByClient = !1, this.Une = () => {
                this.Dne = !1, this.Node.Activated && (this.Ine && this.Rne && (this.Node.ActorComponent
                    .EnableActor(this.Rne), this.Rne = void 0), this.Node.MoveComponent.SetForceSpeed(
                    Vector_1.Vector.ZeroVectorProxy))
            }, this.nse = t => {
                this.Node.TaskFinished = !0
            }, this.sbu = t => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("StateMachine", 84,
                        "Random Montage Task OnMontageRemain", ["montage", this.GetNameByCurrentHandle()], [
                            "remain time", t
                        ], ["remained trigger", this.RemainedTrigger]), EventSystem_1.EventSystem
                    .EmitWithTarget(this, EventDefine_1.EEventName.OnMontageRemain, t)
            }
    }
    get HasResource() {
        return !!this.rse
    }
    OnInit(t) {
        return this.MontageNames = Array.from(t.TaskRandomMontage.MontageNames), this.Ine = t.TaskRandomMontage
            .HideOnLoading, this.ose = .001 * t.TaskRandomMontage.BlendInTime, this.RandomByClient = t
            .TaskRandomMontage.RandomByClient, !0
    }
    OnEnter(t) {
        if (this.Node.TagComponent.HasTag(1008164187)) this.Node.TaskFinished = !0;
        else {
            this.Node.SkillComponent.StopGroup1Skill("AiStateMachineTaskRandomMontage.OnEnter"), this.Node
                .TaskFinished = !1, this.Dne = !0, this.Playing = !1, this.MontageIndex = this.RandomByClient ?
                Math.floor(Math.random() * this.MontageNames.length) : this.Node.Owner.GetBlackboard(1),
                CombatLog_1.CombatLog.Info("StateMachineNew", this.Node.Entity, "随机Montage", ["MontageIndex",
                    this.MontageIndex
                ]), (void 0 === this.MontageIndex || this.MontageIndex < 0 || this.MontageIndex >= this
                    .MontageNames.length) && (CombatLog_1.CombatLog.Error("StateMachineNew", this.Node.Entity,
                        "播放随机Montage失败，MontageIndex非法", ["MontageIndex", this.MontageIndex]), this
                    .MontageIndex = 0);
            var i = this.Node.MontageComponent;
            if (!this.rse) {
                this.Ine && !this.Rne && (this.Rne = this.Node.ActorComponent.DisableActor("状态机加载动作"));
                for (let t = 0; t < this.MontageNames.length; t++) {
                    var e = (this.MontageIndex + t) % this.MontageNames.length,
                        e = this.MontageNames[e];
                    if (this.rse = i.CreateTaskWithName(e, this.Une, this.nse, this.ose), this.rse) {
                        i.SetMontageTaskRemainCb(this.rse, this.sbu);
                        break
                    }
                }
            }
            this.rse ? (this.Playing = !0, i.PlayMontageTaskWhenReady(this.rse, this.Node.ElapseTime *
                TimeUtil_1.TimeUtil.Millisecond, t, this.RemainedTrigger)) : this.Node.TaskFinished = !0
        }
    }
    OnExit(t) {
        this.Ine && this.Dne && this.Rne && (this.Node.ActorComponent.EnableActor(this.Rne), this.Rne = void 0),
            this.Node.MontageComponent.EndMontageTask(this.rse), this.rse = void 0, this.Node.TaskFinished = !1,
            this.Playing = !1
    }
    OnTick() {
        this.Node.MontageComponent.GetMontageTimeRemaining(this.rse)
    }
    OnClear() {
        this.rse && this.Node.MontageComponent.EndMontageTask(this.rse), this.rse = void 0
    }
    GetTimeRemaining() {
        return this.Node.MontageComponent.GetMontageTimeRemaining(this.rse)
    }
    GetTimeElapsing() {
        return this.Node.MontageComponent.GetMontageTimeElapsing(this.rse)
    }
    GetTimeLength() {
        return this.Node.MontageComponent.GetMontageTimeLength(this.rse)
    }
    ToString(t, i = 0) {
        (0, AiStateMachine_1.appendDepthSpace)(t, i)
    }
    hbu(t) {
        return this.Node.MontageComponent.GetMontageTaskNameByHandle(t)
    }
    GetNameByCurrentHandle() {
        if (this.rse) return this.hbu(this.rse)
    }
}
exports.AiStateMachineTaskRandomMontage = AiStateMachineTaskRandomMontage;
//# sourceMappingURL=AiStateMachineTaskRandomMontage.js.map
