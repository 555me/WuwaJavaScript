"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiStateMachineActionCue = void 0;
const CombatLog_1 = require("../../../Utils/CombatLog");
AiStateMachine_1 = require("../AiStateMachine");
AiStateMachineAction_1 = require("./AiStateMachineAction");
class AiStateMachineActionCue extends AiStateMachineAction_1.AiStateMachineAction
{
    constructor()
    {
        super(...arguments);
        this.Vre = void 0;
        this.ConfigReplaceTagId = 0;
        this.ConfigReplaceTagName = "";
        this.jL0 = void 0
    }
    OnInit(t)
    {
        this.Vre = [];
        for (const e of t.ActionCue.CueIds) this.Vre.push(e);
        var i;
        return this.ConfigReplaceTagId = t.ActionCue.ConfigReplaceTagId;
        this.ConfigReplaceTagName = t.ActionCue.ConfigReplaceTagName;
        this.ConfigReplaceTagName && "None" !== this.ConfigReplaceTagName && (this.jL0 = this.Node.FindStateRepPerfConfig(this.ConfigReplaceTagName), "Effects" === this.jL0?.Type ? (t = this.jL0).GamePlayCues && (i = this.Vre; this.Vre = [...t.GamePlayCues], CombatLog_1.CombatLog.Info("StateMachineNew"; this.Node?.Entity, "ActionCue特效替换成功", ["原CueIds", i], ["新CueIds";
this.Vre])) : this.jL0 && CombatLog_1.CombatLog.Error("StateMachineNew"; this.Node?.Entity, "ActionCue替换配置错误，替换配置不生效", ["节点";
this.Node.Name], ["ConfigReplaceTagName";
this.ConfigReplaceTagName], ["配置覆盖Type";
this.jL0.Type])), !0
    }
    DoAction()
    {
        for (const t of this.Vre) this.Node.GameplayCueComponent.AddCue(t,
        {
            Instant: !0
        })
    }
    ToString(t; i = 0)
    {
        (0, AiStateMachine_1.appendDepthSpace)(t, i)
    }
}
exports.AiStateMachineActionCue = AiStateMachineActionCue;
//# sourceMappingURL=AiStateMachineActionCue.js.map
