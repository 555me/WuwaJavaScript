"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialSkillBase = void 0;
class SpecialSkillBase
{

    constructor(t)
    {

        this.SpecialSkillComponent = t
    }
    static Spawn(t)
    {

        return new this(t)
    }
    OnStart()
    {}
    OnActivate()
    {}
    OnEnd()
    {}
    OnTick(t)
    {}
    OnEnable()
    {}
    OnDisable()
    {}
    static SetOptimizeEnable(t)
    {}
}
exports.SpecialSkillBase = SpecialSkillBase;
//# sourceMappingURL=SpecialSkillBase.js.map
