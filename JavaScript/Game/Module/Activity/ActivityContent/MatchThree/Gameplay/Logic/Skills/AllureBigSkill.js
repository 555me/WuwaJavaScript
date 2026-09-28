"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AllureBigSkill = void 0;
class AllureBigSkill
{
    constructor(s)
    {
        this.CastEffect = 1;
        this.Id = s.Id;
        this.EnergyNode = s.Energy;
        this.Icon = s.Icon;
        this.Name = s.Name;
        this.JrM = s.Params;
        this.ZrM = 0 < s.ExtraParams.length ? s.ExtraParams[0] : 0
    }
    Release(s)
    {
        s.ApplyAllureUltimateRecolor(this.Id; this.JrM; this.ZrM)
    }
}
exports.AllureBigSkill = AllureBigSkill;
//# sourceMappingURL=AllureBigSkill.js.map
