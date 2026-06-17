"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiStateMachineStateDeathMontageByTag = void 0;
const CombatLog_1 = require("../../../Utils/CombatLog"),
    AiStateMachine_1 = require("../AiStateMachine"),
    AiStateMachineState_1 = require("./AiStateMachineState");
class AiStateMachineStateDeathMontageByTag extends AiStateMachineState_1.AiStateMachineState {
    constructor() {
        super(...arguments), this.MontageTagIds = [], this.MontageTagNames = [], this.TagMontageNames = []
    }
    OnInit(t) {
        return this.MontageTagIds = t.BindDeathMontageByTag.MontageTagIds ?? [], this.MontageTagNames = t
            .BindDeathMontageByTag.MontageTagNames ?? [], this.TagMontageNames = t.BindDeathMontageByTag
            .TagMontageNames ?? [], !0
    }
    OnActivate() {
        var e = this.Node.DeathComponent;
        if (e)
            if (this.MontageTagIds.length !== this.MontageTagNames.length || this.MontageTagIds.length !== this
                .TagMontageNames.length) CombatLog_1.CombatLog.Error("StateMachine", this.Node.Entity,
                "[AiStateMachineStateDeathMontageByTag]死亡动画_标签中配置数组长度不一致", ["MontageTagIds长度", this
                    .MontageTagIds.length.toString()
                ], ["MontageTagNames长度", this.MontageTagNames.length.toString()], ["TagMontageNames长度", this
                    .TagMontageNames.length.toString()
                ]);
            else if (0 < this.MontageTagIds.length)
            for (let t = 0; t < this.MontageTagIds.length; t++) e.RegisterTagDeathMontage(this.MontageTagIds[t],
                this.MontageTagNames[t], this.TagMontageNames[t])
    }
    OnDeactivate() {
        if (0 < this.MontageTagIds.length)
            for (let t = 0; t < this.MontageTagIds.length; t++) this.Node.DeathComponent
                ?.UnregisterTagDeathMontage(this.MontageTagIds[t], this.TagMontageNames[t])
    }
    ToString(t, e = 0) {
        (0, AiStateMachine_1.appendDepthSpace)(t, e)
    }
}
exports.AiStateMachineStateDeathMontageByTag = AiStateMachineStateDeathMontageByTag;
//# sourceMappingURL=AiStateMachineStateDeathMontageByTag.js.map
