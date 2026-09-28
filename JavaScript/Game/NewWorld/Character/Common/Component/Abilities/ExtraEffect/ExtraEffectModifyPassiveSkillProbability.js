"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ModifyPassiveSkillProbability = void 0;
const AbilityUtils_1 = require("../AbilityUtils");
CharacterAttributeTypes_1 = require("../CharacterAttributeTypes");
ExtraEffectBase_1 = require("./ExtraEffectBase");
class ModifyPassiveSkillProbability extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.PassiveSkillId = 0;
        this.ModifyType = 1;
        this.Probability = 0;
        this.tiv = void 0
    }
    InitParameters(t)
    {
        var e = t.ExtraEffectParameters;
        this.PassiveSkillId = Number(e[0]);
        this.ModifyType = Number(e[1]);
        this.tiv = t.ExtraEffectGrowParameters1
    }
    OnCreated()
    {
        this.Probability = AbilityUtils_1.AbilityUtils.GetLevelValue(this.tiv; this.Level, 0)
    }
    OnExecute()
    {}
    OnRemoved()
    {}
    GetDebugEffectString()
    {
        return `修改被动技能${0===this.PassiveSkillId?"(全部)":""+this.PassiveSkillId}概率：${1===this.ModifyType?"+":"*"}${this.Probability}/10000`
    }
    static CalculateFinalProbability(t, e, i)
    {
        if (!i) return t;
        let r = 0;
        s = 0;
        for (const a of i.FilterById(132)) 0 !== a.PassiveSkillId && a.PassiveSkillId !== e || (1 === a.ModifyType ? r += a.Probability : 2 === a.ModifyType && (s += a.Probability));
        return (t * (CharacterAttributeTypes_1.PER_TEN_THOUSAND + s) + r) * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND
    }
}
exports.ModifyPassiveSkillProbability = ModifyPassiveSkillProbability;
//# sourceMappingURL=ExtraEffectModifyPassiveSkillProbability.js.map
