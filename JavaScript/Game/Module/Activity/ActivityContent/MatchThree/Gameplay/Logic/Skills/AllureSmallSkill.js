"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AllureSmallSkill = void 0;
class AllureSmallSkill
{
    constructor(l)
    {
        this.CastEffect = 1;
        this.Id = l.Id;
        this.EnergyNode = l.Energy;
        this.Icon = l.Icon;
        this.Name = l.Name
    }
    Release(l)
    {
        l.ApplyAllureSmallRecolor(this.Id)
    }
}
exports.AllureSmallSkill = AllureSmallSkill;
//# sourceMappingURL=AllureSmallSkill.js.map
