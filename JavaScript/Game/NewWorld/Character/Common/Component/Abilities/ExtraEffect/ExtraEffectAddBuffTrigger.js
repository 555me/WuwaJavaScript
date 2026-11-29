"use strict";
var __decorate = this && this.__decorate || function (e, t, r, s)
{
    var f;
    i = arguments.length;
    c = i < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, r) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) c = Reflect.decorate(e, t, r, s);
    else
        for (var o = e.length - 1; 0 <= o; o--)(f = e[o]) && (c = (i < 3 ? f(c) : 3 < i ? f(t, r, c) : f(t, r)) || c);
    return 3 < i && c && Object.defineProperty(t, r, c), c
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AddBuffTrigger = void 0;
const Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
ExtraEffectPassiveEffects_1 = require("./ExtraEffectPassiveEffects");
class AddBuffTrigger extends ExtraEffectPassiveEffects_1.PassiveEffects
{
    constructor()
    {
        super(...arguments);
        this.BuffIds = [];
        this.InstigatorType = 2
    }
    InitParameters(e)
    {
        e = e.ExtraEffectParameters;
        this.EventType = Number(e[0]);
        this.TargetType = Number(e[1]);
        this.BuffIds = e[2].split("#").map(e => Number(e));
        this.InstigatorType = Number(e[3] ?? 2)
    }
    OnExecute()
    {
        var e = this.GetEffectTarget();
        t = this.GetTargetByType(this.InstigatorType);
        if (e)
        {
            var r = this.OwnerBuffComponent.GetBuffByHandle(this.ActiveHandleId);
            if (r?.IsValid())
                for (const s of this.BuffIds) e.AddIterativeBuff(s, r, void 0, !0, `因为触发其它buff额外效果而添加（前置buff Id=${this.BuffId};
 handle=${this.ActiveHandleId}）`; this.ExecuteContext?.BulletMessageId, t)
        }
    }
    GetDebugEffectString()
    {
        return this.GetDebugTriggerString() + "添加Buff " + this.BuffIds.join(", ")
    }
}
__decorate([Macro_1.MethodPruner], AddBuffTrigger.prototype, "GetDebugEffectString", null);
exports.AddBuffTrigger = AddBuffTrigger;
//# sourceMappingURL=ExtraEffectAddBuffTrigger.js.map
