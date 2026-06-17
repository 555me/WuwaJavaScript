"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.ModifyDamageElement = exports.DamageAmplifyOnBeHit = exports.DamageAmplifyOnHit = exports
    .ShieldSnapshotModify = exports.CommonSnapshotModify = exports.ModifierCalculator = exports.SnapModifier = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    Macro_1 = require("../../../../../../../Core/Preprocessor/Macro"),
    AbilityUtils_1 = require("../AbilityUtils"),
    CharacterAttributeTypes_1 = require("../CharacterAttributeTypes"),
    ExtraEffectBase_1 = require("./ExtraEffectBase");
class SnapModifier {
    static VXo(t, s, i) {
        var e = new Map,
            r = new Map,
            h = s.Attacker.OwnerBuffComponent.BuffEffectManager,
            a = s.Target.OwnerBuffComponent.BuffEffectManager;
        for (const [c, u, f] of [
                [e, 0, h],
                [r, 1, h],
                [e, 2, a],
                [r, 3, a]
            ]) {
            var o = f.FilterById([1, 46], t => t.TargetType === u && t.NeedCheckCritical === i);
            this.HXo(t, s, c, o, u)
        }
        this.jXo(e, s.AttackerSnapshot), this.jXo(r, s.TargetSnapshot)
    }
    static PreCriticalModify(t, s) {
        this.VXo(t, s, !1)
    }
    static PostCriticalModify(t, s) {
        this.VXo(t, s, !0)
    }
    static HXo(t, s, i, e, r) {
        let h = void 0;
        switch (r) {
            case 0:
            case 1:
                h = s.Target.OwnerBuffComponent;
                break;
            case 3:
            case 2:
                h = s.Attacker.OwnerBuffComponent
        }
        for (const a of e) a.TryExecute(t, h, i, s)
    }
    static jXo(t, s) {
        for (var [i, e] of t.entries()) {
            i = CharacterAttributeTypes_1.EAttributeId[i], e = s.CurrentValues[i] + e;
            s.CurrentValues[i] = e
        }
    }
}
exports.SnapModifier = SnapModifier;
class SnapModifyBuffEffect extends ExtraEffectBase_1.BuffEffect {
    constructor() {
        super(...arguments), this.TargetType = void 0, this.NeedCheckCritical = !1
    }
    CheckAuthority() {
        return !1
    }
    GetAttrValue(t, s, i, e) {
        t = this.WXo(t, e);
        return t ? 0 === i ? t.GetBaseValue(s) : t.GetCurrentValue(s) : (Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("Battle", 61, "[SnapModifier] Get attributeSet failed."), 0)
    }
    WXo(t, s) {
        switch (s) {
            case 1:
                return this.OwnerEntity?.CheckGetComponent(186);
            case 0:
                return this.InstigatorEntity?.Entity?.CheckGetComponent(186);
            case 2:
                return t.AttackerSnapshot;
            case 3:
                return t.TargetSnapshot;
            default:
                return
        }
    }
}
class ModifierCalculator extends SnapModifyBuffEffect {
    constructor() {
        super(...arguments), this.CalculationPolicy = 0, this.RefAttrId = CharacterAttributeTypes_1.EAttributeId
            .Proto_EAttributeType_None, this.RefValueType = 0, this.StackParam = [], this.RefTargetType = 2, this
            .AttributeThreshold = 0, this.ModifierMax = 0, this.RefParam1 = 0, this.RefParam2 = 0
    }
    bxf(t, s, i, e) {
        var r;
        return 0 < this.AttributeThreshold ? (r = this.GetAttrValue(t, s, i, e) - this.AttributeThreshold, Math.max(
            r, 0)) : this.GetAttrValue(t, s, i, e)
    }
    CalculateValue(t) {
        let s = this.RefParam1;
        1 === this.StackParam[0] ? s *= this.Buff?.StackCount ?? 1 : 2 === this.StackParam[0] && (i = 0 === this
            .StackParam[1] ? t.Attacker : t.Target, s *= i?.OwnerBuffComponent?.GetBuffTotalStackById(this
                .StackParam[2]) ?? 1);
        var i, e = this.RefParam2;
        let r = 0;
        switch (this.CalculationPolicy) {
            case 0:
                r = s;
                break;
            case 1:
                var h = s * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
                r = this.bxf(t, this.RefAttrId, this.RefValueType, this.RefTargetType) * h;
                break;
            case 2:
                h = s * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
                r = this.bxf(t, this.RefAttrId, this.RefValueType, this.RefTargetType) * h + e
        }
        return r = 0 < this.ModifierMax && r > this.ModifierMax ? this.ModifierMax : r
    }
}
class CommonSnapshotModify extends(exports.ModifierCalculator = ModifierCalculator) {
    constructor() {
        super(...arguments), this.AttrId = CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None
    }
    InitParameters(t) {
        var s, i = t.ExtraEffectParameters,
            e = t.ExtraEffectGrowParameters1,
            t = t.ExtraEffectGrowParameters2,
            r = this.Level;
        this.TargetType = Number(i[0]), this.AttrId = Number(i[1]), this.CalculationPolicy = Number(i[2]), i[3] && (
                s = i[3].split("#")
                .map(t => Number(t)), this.RefAttrId = s[0], this.AttributeThreshold = s[1] ?? 0, this.ModifierMax =
                s[2] ?? 0), 1 === this.CalculationPolicy && (this.RefAttrId = this.AttrId), this.RefTargetType =
            Number(i[4]), this.RefValueType = Number(i[5]), this.StackParam = i[6]?.split("#")
            .map(t => Number(t)) ?? [0], this.RefParam1 = AbilityUtils_1.AbilityUtils.GetLevelValue(e, r, 0), this
            .RefParam2 = AbilityUtils_1.AbilityUtils.GetLevelValue(t, r, 0), this.NeedCheckCritical = this
            .RequireAndLimits.Requirements.some(t => 6 === t.Type)
    }
    OnExecute(t, s) {
        var i, e;
        void 0 === t ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 19,
            "[SnapModifier] Modify without resultMap.") : (i = this.AttrId, e = t.get(i) ?? 0, s = this
            .CalculateValue(s), t.set(i, e + s))
    }
}
exports.CommonSnapshotModify = CommonSnapshotModify;
class ShieldSnapshotModify extends SnapModifyBuffEffect {
    constructor() {
        super(...arguments), this.BuffHolderType = void 0, this.ShieldId = 0, this.AttributeId = 0, this
            .CompareFactor = 0, this.ConvertThreshold = 0, this.ConvertLimit = 0, this.ConvertMagnitude = 0, this
            .ConvertRatio = 0
    }
    InitParameters(t) {
        var s = t.ExtraEffectParameters,
            i = t.ExtraEffectGrowParameters1,
            t = t.ExtraEffectGrowParameters2;
        this.TargetType = Number(s[0]), this.BuffHolderType = Number(s[1]), this.ShieldId = Number(s[2]), this
            .AttributeId = Number(s[3]), this.CompareFactor = Number(s[4]), this.ConvertThreshold = Number(s[5]),
            this.ConvertLimit = Number(s[6]), this.ConvertMagnitude = AbilityUtils_1.AbilityUtils.GetLevelValue(i,
                this.Level, 0), this.ConvertRatio = AbilityUtils_1.AbilityUtils.GetLevelValue(t, this.Level, 0),
            this.NeedCheckCritical = this.RequireAndLimits.Requirements.some(t => 6 === t.Type)
    }
    OnExecute(i, e) {
        var r = i.get(this.AttributeId) ?? 0,
            h = this.BuffHolderType ? this.InstigatorEntity?.Entity : this.OwnerEntity;
        if (h) {
            var a, h = h.CheckGetComponent(82)
                ?.GetShieldValue(this.ShieldId) ?? 0;
            let t = h >= this.ConvertThreshold,
                s = h;
            0 < this.ConvertLimit && (s = Math.min(s, this.ConvertLimit)), 0 < this.CompareFactor && (a = 0 === this
                .BuffHolderType ? 1 : 0, e = this.GetAttrValue(e, this.CompareFactor, 1, a), t = h >= e * this
                .ConvertThreshold * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, 0 < this.ConvertLimit) && (
                s = Math.min(h, e * this.ConvertLimit * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND)), t && (
                a = s * this.ConvertRatio * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND + this
                .ConvertMagnitude, i.set(this.AttributeId, r + a))
        }
    }
}
exports.ShieldSnapshotModify = ShieldSnapshotModify;
class DamageAmplifyOnHit extends ExtraEffectBase_1.BuffEffect {
        constructor() {
            super(...arguments), this.Value = -0
        }
        InitParameters(t) {
            this.Value = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1, this.Level, 0)
        }
        OnExecute() {
            return this.Value * (this.Buff?.StackCount ?? 1)
        }
        static ApplyEffects(t, s) {
            var i = s.Attacker.OwnerBuffComponent,
                e = s.Target.OwnerBuffComponent;
            let r = 0;
            for (const h of i.BuffEffectManager.FilterById(37)) h.Check(t, e) && (r += h.Execute());
            return r
        }
    }(exports.DamageAmplifyOnHit = DamageAmplifyOnHit)
    .TempModifiedResult = 0;
class DamageAmplifyOnBeHit extends ExtraEffectBase_1.BuffEffect {
        constructor() {
            super(...arguments), this.Value = -0
        }
        InitParameters(t) {
            this.Value = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1, this.Level, 0)
        }
        OnExecute() {
            return this.Value * (this.Buff?.StackCount ?? 1)
        }
        static ApplyEffects(t, s) {
            var i = s.Attacker.OwnerBuffComponent;
            let e = 0;
            for (const r of s.Target.OwnerBuffComponent.BuffEffectManager.FilterById(38)) r.Check(t, i) && (e += r
                .Execute());
            return e
        }
    }(exports.DamageAmplifyOnBeHit = DamageAmplifyOnBeHit)
    .TempModifiedResult = 0;
class ModifyDamageElement extends ExtraEffectBase_1.BuffEffect {
    constructor() {
        super(...arguments), this.TargetType = 0, this.DamageIds = new Set
    }
    InitParameters(t) {
        this.TargetType = Number(t.ExtraEffectParameters[0]);
        for (const s of t.ExtraEffectParameters[1].split(",")) this.DamageIds.add(Number(s))
    }
    OnExecute() {
        return this.TargetType
    }
    static ApplyEffects(t, s) {
        if (t) {
            for (const i of t.BuffEffectManager.FilterById(63))
                if (i.DamageIds.has(s)) return i.TargetType;
            if (t?.IsRoleBuffComponent())
                if (t.HasBuffAuthority() && t.GetFormationBuffComp())
                    for (const e of t.GetFormationBuffComp()
                            .BuffEffectManager.FilterById(63))
                        if (e.DamageIds.has(s)) return e.TargetType
        }
    }
}
exports.ModifyDamageElement = ModifyDamageElement;
//# sourceMappingURL=ExtraEffectSnapModifier.js.map
