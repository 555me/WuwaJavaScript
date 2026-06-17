"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiStateMachineTaskSkill = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    CombatMessage_1 = require("../../../Module/CombatMessage/CombatMessage"),
    CombatLog_1 = require("../../../Utils/CombatLog"),
    AiStateMachine_1 = require("../AiStateMachine"),
    AiStateMachineTask_1 = require("./AiStateMachineTask");
class AiStateMachineTaskSkill extends AiStateMachineTask_1.AiStateMachineTask {
    constructor() {
        super(...arguments), this.SkillName = "", this.SkillId = 0, this.ConfigReplaceTagId = 0, this
            .ConfigReplaceTagName = "", this.cL0 = void 0, this.Timeout = 0, this.Done = !1, this.Entered = !1,
            this.deu = !1, this.PreExecution = !1, this.IsAsyncTask = !0
    }
    OnInit(t) {
        var i;
        return this.Node.SkillId ? (this.Node.Owner.PushErrorMessage(`状态节点配置错误，重复配置技能，节点[${this.Node.Name}]]`),
            !1) : (t.TaskSkillByName ? (this.SkillName = t.TaskSkillByName.SkillName, this
                .ConfigReplaceTagId = t.TaskSkillByName.ConfigReplaceTagId, this.ConfigReplaceTagName = t
                .TaskSkillByName.ConfigReplaceTagName, i = this.Node.Entity.GetComponent(45)
                .GetSkillIdByName(this.SkillName), this.SkillId = i || 0, this.Node.SkillId = this.SkillId
                ) : t.TaskSkill ? (this.SkillId = t.TaskSkill.SkillId, this.ConfigReplaceTagId = t.TaskSkill
                .ConfigReplaceTagId, this.ConfigReplaceTagName = t.TaskSkill.ConfigReplaceTagName, this.Node
                .SkillId = t.TaskSkill.SkillId) : this.Node.Owner.PushErrorMessage(
                `状态节点配置错误，技能为空，节点[${this.Node.Name}]]`), this.ConfigReplaceTagName && (this.cL0 = this.Node
                .FindStateRepPerfConfig(this.ConfigReplaceTagName), "SkillId" === this.cL0?.Type ? (i = this
                    .cL0)
                .SkillId && (t = this.SkillId, this.SkillId = i.SkillId, this.Node.SkillId = i.SkillId,
                    CombatLog_1.CombatLog.Info("StateMachineNew", this.Node?.Entity, "SkillTask技能替换成功", [
                        "原SkillId", t
                    ], ["新SkillId", i.SkillId])) : this.cL0 && CombatLog_1.CombatLog.Error(
                    "StateMachineNew", this.Node?.Entity, "SkillTask替换配置错误，替换配置不生效", ["节点", this.Node.Name],
                    ["ConfigReplaceTagName", this.ConfigReplaceTagName], ["配置覆盖Type", this.cL0.Type])), !0)
    }
    OnEnter(i) {
        var t;
        this.SkillId ? (this.PreExecution = this.Node.RootNode.WaitSwitchState, this.Done = !1, this.SkillId &&
            (this.Node.ActorComponent.IsAutonomousProxy || this.PreExecution) && (this.Node.SkillComponent
                .StopAllSkills("AiStateMachineTaskSkill.OnEnter"), t = this.Node.AiController.AiHateList
                .GetCurrentTarget(), this.Entered = !0, this.Node.SkillComponent.BeginSkillAsync(this
                    .SkillId, {
                        Target: t?.Entity,
                        ContextId: i,
                        Reason: "AiStateMachineTaskSkill.OnEnter"
                    })
                .then(t => {
                    this.deu = !1, this.Done = t, CombatMessage_1.CombatNet.RemovePendingCall(i)
                }), this.deu = !0)) : CombatLog_1.CombatLog.Error("StateMachineNew", this.Node.Entity,
            `状态节点执行技能失败，技能查询失败，节点[${this.Node.Name}]，技能名[${this.SkillName}]`)
    }
    OnTick(t, i) {
        var s;
        !this.Entered || this.deu || this.Done || !this.Node.ActorComponent.IsAutonomousProxy && !this
            .PreExecution || (this.Node.ElapseTime < this.Timeout ? this.Node.SkillComponent.BeginSkillAsync(
                    this.SkillId, {
                        ContextId: i,
                        Reason: "AiStateMachineTaskSkill.OnTick"
                    })
                .then(t => {
                    this.Done = t
                }) : (CombatLog_1.CombatLog.Info("StateMachineNew", this.Node.Entity,
                        `状态机技能释放失败 节点[${this.Node.Name}]，技能名[${this.SkillName}]`), (s = Protocol_1.Aki.Protocol
                        .we_.create())
                    .r5n = this.SkillId, CombatMessage_1.CombatNet.Send(19674, this.Node.Entity, s, i), this
                    .Node.TaskFinished = !0, this.Done = !0))
    }
    ToString(t, i = 0) {
        (0, AiStateMachine_1.appendDepthSpace)(t, i)
    }
}
exports.AiStateMachineTaskSkill = AiStateMachineTaskSkill;
//# sourceMappingURL=AiStateMachineTaskSkill.js.map
