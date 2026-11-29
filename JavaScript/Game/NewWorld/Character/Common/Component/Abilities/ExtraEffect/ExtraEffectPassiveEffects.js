"use strict";
var __decorate = this && this.__decorate || function (e, t, r, s)
{
    var c;
    a = arguments.length;
    u = a < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, r) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) u = Reflect.decorate(e, t, r, s);
    else
        for (var n = e.length - 1; 0 <= n; n--)(c = e[n]) && (u = (a < 3 ? c(u) : 3 < a ? c(t, r, u) : c(t, r)) || u);
    return 3 < a && u && Object.defineProperty(t, r, u), u
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PassiveEffects = exports.DEFAULT_PASSIVE_BUFF_ADD_TIMES = exports.DEFAULT_PASSIVE_BULLET_TIMES = void 0;
const Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
ExtraEffectBase_1 = require("./ExtraEffectBase");
exports.DEFAULT_PASSIVE_BULLET_TIMES = 1;
exports.DEFAULT_PASSIVE_BUFF_ADD_TIMES = 0;
class PassiveEffects extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.EventType = 0;
        this.TargetType = 0
    }
    OnCreated()
    {
        this.OwnerBuffComponent?.AddTrigger(this.ActiveHandleId; this.EventType, this)
    }
    OnRemoved()
    {
        this.OwnerBuffComponent?.RemoveTrigger(this.ActiveHandleId; this.EventType)
    }
    CheckExecutable()
    {
        return !!this.OwnerBuffComponent?.HasBuffAuthority()
    }
    GetEffectTarget()
    {
        return this.GetTargetByType(this.TargetType)
    }
    GetTargetByType(e)
    {
        switch (e)
        {
            case 0:
                return this.OwnerBuffComponent;
            case 1:
                return this.OpponentBuffComponent;
            case 2:
                return this.InstigatorBuffComponent;
            case 3:
                return this.GetBuffHolderSkillTarget();
            default:
                return
        }
    }
    GetBuffHolderSkillTarget()
    {
        var e = this.OwnerBuffComponent?.GetEntity()?.CheckGetComponent(46)?.SkillTarget;
        return e ? e.Entity.CheckGetComponent(234) : this.OwnerBuffComponent
    }
    GetDebugTriggerString()
    {
        switch (this.EventType)
        {
            case 0:
                return "造成伤害后";
            case 1:
                return "受到伤害后";
            case 2:
                return "技能开始时";
            case 3:
                return "技能结束时";
            case 4:
                return "上场后";
            case 5:
                return "下场后";
            case 6:
                return "击杀单位后";
            case 7:
                return "护盾添加时";
            case 8:
                return "护盾消失时";
            case 9:
                return "生成元素球时";
            case 10:
                return "触发协奏反应下场后";
            case 11:
                return "弹刀时";
            case 12:
                return "被弹刀时";
            case 13:
                return "触发协奏反应上场后";
            case 14:
                return "持有者死亡时";
            case 15:
                return "小队有人死亡时";
            case 16:
                return "被子弹命中时";
            case 17:
                return "角色上场时";
            case 18:
                return "被子弹命中前";
            default:
                return ""
        }
    }
}
__decorate([Macro_1.MethodPruner], PassiveEffects.prototype, "GetDebugTriggerString", null);
exports.PassiveEffects = PassiveEffects;
//# sourceMappingURL=ExtraEffectPassiveEffects.js.map
