"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var r;
    a = arguments.length;
    h = a < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(r = t[o]) && (h = (a < 3 ? r(h) : 3 < a ? r(e, i, h) : r(e, i)) || h);
    return 3 < a && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ModifyDamageElement = exports.DamageAmplifyOnBeHit = exports.DamageAmplifyOnHit = exports.ShieldSnapshotModify = exports.CommonSnapshotModify = exports.ModifierCalculator = exports.SnapModifier = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
AbilityUtils_1 = require("../AbilityUtils");
CharacterAttributeTypes_1 = require("../CharacterAttributeTypes");
ExtraEffectBase_1 = require("./ExtraEffectBase");
class SnapModifier
{
    static VXo(t, e, i)
    {
        var s = new Map;
        r = new Map;
        a = e.Attacker.OwnerBuffComponent.BuffEffectManager;
        h = e.Target.OwnerBuffComponent.BuffEffectManager;
        for (const [c, f, u] of [[s, 0, a], [r, 1, a], [s, 2, h], [r, 3, h]])
        {
            var o = u.FilterById([1, 46]; t => t.TargetType === f && t.NeedCheckCritical === i);
            this.HXo(t, e, c, o, f)
        }
        this.jXo(s, e.AttackerSnapshot);
        this.jXo(r, e.TargetSnapshot)
    }
    static PreCriticalModify(t, e)
    {
        this.VXo(t, e, !1)
    }
    static PostCriticalModify(t, e)
    {
        this.VXo(t, e, !0)
    }
    static HXo(t, e, i, s, r)
    {
        let a = void 0;
        switch (r)
        {
            case 0:
            case 1:
                a = e.Target.OwnerBuffComponent;
                break;
            case 3:
            case 2:
                a = e.Attacker.OwnerBuffComponent
        }
        for (const h of s) h.TryExecute(t, a, i, e)
    }
    static jXo(t, e)
    {
        for (var [i, s] of t.entries())
        {
            i = CharacterAttributeTypes_1.EAttributeId[i];
            s = e.CurrentValues[i] + s;
            e.CurrentValues[i] = s
        }
    }
}
exports.SnapModifier = SnapModifier;
class SnapModifyBuffEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.TargetType = void 0;
        this.NeedCheckCritical = !1
    }
    CheckAuthority()
    {
        return !1
    }
    GetAttrValue(t, e, i, s)
    {
        t = this.WXo(t, s);
        return t ? 0 === i ? t.GetBaseValue(e) : t.GetCurrentValue(e) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 62, "[SnapModifier] Get attributeSet failed."), 0)
    }
    WXo(t, e)
    {
        switch (e)
        {
            case 1:
                return this.OwnerEntity?.CheckGetComponent(191);
            case 0:
                return this.InstigatorEntity?.Entity?.CheckGetComponent(191);
            case 2:
                return t.AttackerSnapshot;
            case 3:
                return t.TargetSnapshot;
            default:
                return
        }
    }
}
class ModifierCalculator extends SnapModifyBuffEffect
{
    constructor()
    {
        super(...arguments);
        this.CalculationPolicy = 0;
        this.RefAttrId = CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None;
        this.RefValueType = 0;
        this.StackParam = [];
        this.RefTargetType = 2;
        this.AttributeThreshold = 0;
        this.ModifierMax = 0;
        this.RefParam1 = 0;
        this.RefParam2 = 0
    }
    bxf(t, e, i, s)
    {
        var r;
        return 0 < this.AttributeThreshold ? (r = this.GetAttrValue(t, e, i, s) - this.AttributeThreshold, Math.max(r, 0)) : this.GetAttrValue(t, e, i, s)
    }
    CalculateValue(t)
    {
        let e = this.RefParam1;
        1 === this.StackParam[0] ? e *= this.Buff?.StackCount ?? 1 : 2 === this.StackParam[0] && (i = 0 === this.StackParam[1] ? t.Attacker : t.Target, e *= i?.OwnerBuffComponent?.GetBuffTotalStackById(this.StackParam[2]) ?? 1);
        var i;
        s = this.RefParam2;
        let r = 0;
        switch (this.CalculationPolicy)
        {
            case 0:
                r = e;
                break;
            case 1:
                var a = e * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
                r = this.bxf(t; this.RefAttrId; this.RefValueType; this.RefTargetType) * a;
                break;
            case 2:
                a = e * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
                r = this.bxf(t; this.RefAttrId; this.RefValueType; this.RefTargetType) * a + s
        }
        return r = 0 < this.ModifierMax && r > this.ModifierMax ? this.ModifierMax : r
    }
}
class CommonSnapshotModify extends(exports.ModifierCalculator = ModifierCalculator)
{
    constructor()
    {
        super(...arguments);
        this.AttrId = CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None
    }
    InitParameters(t)
    {
        var e;
        i = t.ExtraEffectParameters;
        s = t.ExtraEffectGrowParameters1;
        t = t.ExtraEffectGrowParameters2;
        r = this.Level;
        this.TargetType = Number(i[0]);
        this.AttrId = Number(i[1]);
        this.CalculationPolicy = Number(i[2]), i[3] && (e = i[3].split("#").map(t => Number(t)); this.RefAttrId = e[0]; this.AttributeThreshold = e[1] ?? 0; this.ModifierMax = e[2] ?? 0);
        1 === this.CalculationPolicy && (this.RefAttrId = this.AttrId);
        this.RefTargetType = Number(i[4]);
        this.RefValueType = Number(i[5]);
        this.StackParam = i[6]?.split("#").map(t => Number(t)) ?? [0];
        this.RefParam1 = AbilityUtils_1.AbilityUtils.GetLevelValue(s, r, 0);
        this.RefParam2 = AbilityUtils_1.AbilityUtils.GetLevelValue(t, r, 0);
        this.NeedCheckCritical = this.RequireAndLimits.Requirements.some(t => 6 === t.Type)
    }
    OnExecute(t, e)
    {
        var i, s;
        void 0 === t ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 20, "[SnapModifier] Modify without resultMap.") : (i = this.AttrId; s = t.get(i) ?? 0; e = this.CalculateValue(e), t.set(i, s + e))
    }
}
exports.CommonSnapshotModify = CommonSnapshotModify;
class ShieldSnapshotModify extends SnapModifyBuffEffect
{
    constructor()
    {
        super(...arguments);
        this.BuffHolderType = void 0;
        this.ShieldId = 0;
        this.AttributeId = 0;
        this.CompareFactor = 0;
        this.ConvertThreshold = 0;
        this.ConvertLimit = 0;
        this.ConvertMagnitude = 0;
        this.ConvertRatio = 0
    }
    InitParameters(t)
    {
        var e = t.ExtraEffectParameters;
        i = t.ExtraEffectGrowParameters1;
        t = t.ExtraEffectGrowParameters2;
        this.TargetType = Number(e[0]);
        this.BuffHolderType = Number(e[1]);
        this.ShieldId = Number(e[2]);
        this.AttributeId = Number(e[3]);
        this.CompareFactor = Number(e[4]);
        this.ConvertThreshold = Number(e[5]);
        this.ConvertLimit = Number(e[6]);
        this.ConvertMagnitude = AbilityUtils_1.AbilityUtils.GetLevelValue(i; this.Level, 0);
        this.ConvertRatio = AbilityUtils_1.AbilityUtils.GetLevelValue(t; this.Level, 0);
        this.NeedCheckCritical = this.RequireAndLimits.Requirements.some(t => 6 === t.Type)
    }
    OnExecute(i, s)
    {
        var r = i.get(this.AttributeId) ?? 0;
        a = this.BuffHolderType ? this.InstigatorEntity?.Entity : this.OwnerEntity;
        if (a)
        {
            var h;
            a = a.CheckGetComponent(84)?.GetShieldValue(this.ShieldId) ?? 0;
            let t = a >= this.ConvertThreshold;
            e = a;
            0 < this.ConvertLimit && (e = Math.min(e; this.ConvertLimit)), 0 < this.CompareFactor && (h = 0 === this.BuffHolderType ? 1 : 0; s = this.GetAttrValue(s; this.CompareFactor, 1, h); t = a >= s * this.ConvertThreshold * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, 0 < this.ConvertLimit) && (e = Math.min(a, s * this.ConvertLimit * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND)), t && (h = e * this.ConvertRatio * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND + this.ConvertMagnitude, i.set(this.AttributeId, r + h))
        }
    }
}
exports.ShieldSnapshotModify = ShieldSnapshotModify;
class DamageAmplifyOnHit extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.Value = -0
    }
    InitParameters(t)
    {
        this.Value = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1; this.Level, 0)
    }
    OnExecute()
    {
        return this.Value * (this.Buff?.StackCount ?? 1)
    }
    static ApplyEffects(t, e)
    {
        var i = e.Attacker.OwnerBuffComponent;
        s = e.Target.OwnerBuffComponent;
        let r = 0;
        for (const a of i.BuffEffectManager.FilterById(37)) a.Check(t, s) && (r += a.Execute());
        return r
    }
    GetDebugEffectString()
    {
        return `持有者攻击时伤害加深 ${this.Value*(this.Buff?.StackCount??1)*CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND*100}%`
    }
}
DamageAmplifyOnHit.TempModifiedResult = 0, __decorate([Macro_1.MethodPruner], DamageAmplifyOnHit.prototype, "GetDebugEffectString", null);
exports.DamageAmplifyOnHit = DamageAmplifyOnHit;
class DamageAmplifyOnBeHit extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.Value = -0
    }
    InitParameters(t)
    {
        this.Value = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1; this.Level, 0)
    }
    OnExecute()
    {
        return this.Value * (this.Buff?.StackCount ?? 1)
    }
    static ApplyEffects(t, e)
    {
        var i = e.Attacker.OwnerBuffComponent;
        let s = 0;
        for (const r of e.Target.OwnerBuffComponent.BuffEffectManager.FilterById(38)) r.Check(t, i) && (s += r.Execute());
        return s
    }
    GetDebugEffectString()
    {
        return `持有者受击时伤害加深 ${this.Value*(this.Buff?.StackCount??1)*CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND*100}%`
    }
}
DamageAmplifyOnBeHit.TempModifiedResult = 0, __decorate([Macro_1.MethodPruner], DamageAmplifyOnBeHit.prototype, "GetDebugEffectString", null);
exports.DamageAmplifyOnBeHit = DamageAmplifyOnBeHit;
class ModifyDamageElement extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.DamageIds = new Set
    }
    InitParameters(t)
    {
        this.TargetType = Number(t.ExtraEffectParameters[0]);
        for (const e of t.ExtraEffectParameters[1].split(",")) this.DamageIds.add(Number(e))
    }
    OnExecute()
    {
        return this.TargetType
    }
    static ApplyEffects(t, e)
    {
        if (t)
        {
            for (const i of t.BuffEffectManager.FilterById(63))
                if (i.DamageIds.has(e)) return i.TargetType;
            if (t?.IsRoleBuffComponent())
                if (t.HasBuffAuthority() && t.GetFormationBuffComp())
                    for (const s of t.GetFormationBuffComp().BuffEffectManager.FilterById(63))
                        if (s.DamageIds.has(e)) return s.TargetType
        }
    }
    GetDebugEffectString()
    {
        return `攻击时修改结算${[...this.DamageIds].join("、")}的伤害属性为` + this.TargetType
    }
}
__decorate([Macro_1.MethodPruner], ModifyDamageElement.prototype, "GetDebugEffectString", null);
exports.ModifyDamageElement = ModifyDamageElement;
//# sourceMappingURL=ExtraEffectSnapModifier.js.map
