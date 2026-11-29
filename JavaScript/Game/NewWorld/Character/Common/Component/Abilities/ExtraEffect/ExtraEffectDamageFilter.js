"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DamageFilter = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
ExtraEffectBase_1 = require("./ExtraEffectBase");
ExtraEffectBaseTypes_1 = require("./ExtraEffectBaseTypes");
ExtraEffectSnapModifier_1 = require("./ExtraEffectSnapModifier");
class DamageFilter extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.lNe = !1
    }
    InitParameters(e)
    {
        e = e.ExtraEffectParameters;
        this.lNe = Boolean(Number(e[0]))
    }
    OnExecute()
    {
        return !this.lNe
    }
    static ApplyEffects(e, r, t, a, s, f, i)
    {
        var E = e.GetComponent(234);
        r = r.GetComponent(234);
        if (E && r)
        {
            var c = e.GetComponent(45);
            o = new ExtraEffectBaseTypes_1.RequirementPayload;
            c = (s && (o.SkillId = s; o.SkillGenres = c.GetSkillGenres(s)), f ? ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(f) : void 0);
            c && (o.DamageType = c.Type; o.DamageSubTypes = c.SubType; o.CalculateType = c.CalculateType; o.SmashType = c.SmashType; o.ElementType = ExtraEffectSnapModifier_1.ModifyDamageElement.ApplyEffects(E, c.Id) ?? c.Element);
            o.BulletId = BigInt(t);
            o.BulletTags = a ?? [];
            o.BattleFlags = i ?? [];
            o.WeaponType = e.GetComponent(108)?.GetWeaponType() ?? ExtraEffectBaseTypes_1.DEFAULT_WEAPON_TYPE_NOT_PASS;
            for (const n of r.BuffEffectManager.FilterById(22))
                if (n.Check(o, E) === n.Execute()) return !0
        }
        return !1
    }
}
exports.DamageFilter = DamageFilter;
//# sourceMappingURL=ExtraEffectDamageFilter.js.map
