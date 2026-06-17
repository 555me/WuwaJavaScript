"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AbilityUtils = void 0;
const EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem"),
    SpecialSkillFuLuoLuo_1 = require("../Skill/SpecialSkill/SpecialSkillFuLuoLuo"),
    CharacterAttributeTypes_1 = require("./CharacterAttributeTypes");
class AbilityUtils {
    static GetLevelValue(t, e, i) {
        return t && 0 !== t.length ? 1 <= e && e - 1 < t.length ? t[e - 1] : 0 === e ? t[0] : t[t.length - 1] : i
    }
    static GetArrayValue(t, e, i) {
        return !t || 0 === t.length || e < 0 ? i : e < t.length ? t[e] : t[t.length - 1]
    }
    static GetAttrValue(t, e, i) {
        if (!t) return 0;
        switch (i) {
            case 2:
                return t.GetCurrentValue(e) - t.GetBaseValue(e);
            case 1:
                return t.GetCurrentValue(e);
            default:
                return t.GetBaseValue(e)
        }
    }
    static SetSpecialEnergyAttrValue(t, e, i) {
        CharacterAttributeTypes_1.specialEnergyIds.includes(e) && (t = EntitySystem_1.EntitySystem.GetComponent(t,
                186))
            ?.Valid && t.SetBaseValue(e, i)
    }
    static ModifyFuLuoLuoSpecialEnergy(t, e) {
        t = t?.GetComponent(287)
            ?.SpecialSkill;
        return !!t && t instanceof SpecialSkillFuLuoLuo_1.SpecialSkillFuLuoLuo && (0 === e ? t
        .RemoveSpecialEnergy() : t.AddSpecialEnergy(e), !0)
    }
    static GetFuLuoLuoSpecialEnergyType(t, e) {
        t = t?.GetComponent(287)
            ?.SpecialSkill;
        return t && t instanceof SpecialSkillFuLuoLuo_1.SpecialSkillFuLuoLuo ? t.GetSpecialEnergyType(e) : 0
    }
}
exports.AbilityUtils = AbilityUtils;
//# sourceMappingURL=AbilityUtils.js.map
