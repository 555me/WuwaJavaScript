"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiStateMachineStateCue = void 0;
const CombatLog_1 = require("../../../Utils/CombatLog");
AiStateMachine_1 = require("../AiStateMachine");
AiStateMachineState_1 = require("./AiStateMachineState");
class AiStateMachineStateCue extends AiStateMachineState_1.AiStateMachineState
{
    constructor()
    {
        super(...arguments);
        this.Vre = void 0;
        this.Ine = !1;
        this.ConfigReplaceTagId = 0;
        this.ConfigReplaceTagName = "";
        this.jL0 = void 0;
        this.Tne = void 0;
        this.Lne = 0;
        this.Dne = !1;
        this.Rne = void 0
    }
    OnInit(t)
    {
        this.Ine = t.BindCue.HideOnLoading;
        this.Vre = [];
        for (const s of t.BindCue.CueIds) this.Vre.push(s);
        var i;
        return this.ConfigReplaceTagId = t.BindCue.ConfigReplaceTagId;
        this.ConfigReplaceTagName = t.BindCue.ConfigReplaceTagName;
        this.ConfigReplaceTagName && "None" !== this.ConfigReplaceTagName && (this.jL0 = this.Node.FindStateRepPerfConfig(this.ConfigReplaceTagName), "Effects" === this.jL0?.Type ? (t = this.jL0).GamePlayCues && (i = this.Vre; this.Vre = [...t.GamePlayCues], CombatLog_1.CombatLog.Info("StateMachineNew"; this.Node?.Entity, "StateCue特效替换成功", ["原CueIds", i], ["新CueIds";
this.Vre])) : this.jL0 && CombatLog_1.CombatLog.Error("StateMachineNew"; this.Node?.Entity, "StateCue替换配置错误，替换配置不生效", ["节点";
this.Node.Name], ["ConfigReplaceTagName";
this.ConfigReplaceTagName], ["配置覆盖Type";
this.jL0.Type])), !0
    }
    OnActivate()
    {
        this.Tne = [];
        this.Lne = 0;
        this.Dne = !0;
        this.Ine && !this.Rne && (this.Rne = this.Node.ActorComponent.DisableActor("状态机加载特效或材质"));
        for (const i of this.Vre)
        {
            var t = this.Node.GameplayCueComponent.AddCue(i,
            {
                BeginCallback: () =>
                {
                    this.Une(i)
                }
            });
            t && this.Tne.push(t)
        }
    }
    OnDeactivate()
    {
        this.Ine && this.Dne && (this.Node.ActorComponent.EnableActor(this.Rne); this.Rne = void 0);
        for (const t of this.Tne) this.Node.GameplayCueComponent.RemoveCueByHandle(t);
        this.Tne.length = 0
    }
    Une(t)
    {
        this.Node.Activated && (this.Lne++; this.Ine) && this.Lne >= this.Vre.length && (this.Node.ActorComponent.EnableActor(this.Rne); this.Rne = void 0; this.Dne = !1)
    }
    OnClear()
    {
        if (this.Tne && 0 < this.Tne.length)
        {
            for (const t of this.Tne) this.Node.GameplayCueComponent.RemoveCueByHandle(t);
            this.Tne.length = 0
        }
    }
    ToString(t; i = 0)
    {
        (0, AiStateMachine_1.appendDepthSpace)(t, i)
    }
}
exports.AiStateMachineStateCue = AiStateMachineStateCue;
//# sourceMappingURL=AiStateMachineStateCue.js.map
