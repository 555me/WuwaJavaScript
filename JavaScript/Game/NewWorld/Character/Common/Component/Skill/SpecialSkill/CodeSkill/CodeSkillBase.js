"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkillBase = void 0;
class CodeSkillBase
{
    constructor(t)
    {
        this.SpecialSkill = t
    }
    get Entity()
    {
        return this.SpecialSkill.GetOwnerEntity()
    }
    get SkillComp()
    {
        return this.SpecialSkill.GetSkillComp()
    }
    OnBegin(t)
    {}
    OnTick(t, e)
    {}
    OnEnd(t)
    {}
    OnInterrupt(t)
    {}
    EndSelf(t)
    {
        this.SkillComp.DoSkillEnd(t)
    }
}
exports.CodeSkillBase = CodeSkillBase;
//# sourceMappingURL=CodeSkillBase.js.map
