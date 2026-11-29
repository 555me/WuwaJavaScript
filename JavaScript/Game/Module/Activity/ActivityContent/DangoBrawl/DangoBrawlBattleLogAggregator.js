"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleLogAggregator = void 0;
const DangoBrawlDefine_1 = require("./DangoBrawlDefine");
class DangoBrawlBattleLogAggregator
{
    constructor()
    {
        this.ceM = new Map;
        this.deM = new Map;
        this.meM = 0;
        this.geM = 0;
        this.feM = new Map;
        this.CeM = new Map;
        this.peM = 0;
        this.veM = 0
    }
    GetDamage(t)
    {
        return t ? this.ceM : this.deM
    }
    GetHeal(t)
    {
        return t ? this.feM : this.CeM
    }
    AddDamage(t, i)
    {
        i ? this.meM = this.yeM(t; this.ceM; this.meM) : this.geM = this.yeM(t; this.deM; this.geM)
    }
    AddHeal(t, i)
    {
        i ? this.peM = this.yeM(t; this.feM; this.peM) : this.veM = this.yeM(t; this.CeM; this.veM)
    }
    Reset()
    {
        this.ceM.clear();
        this.deM.clear();
        this.feM.clear();
        this.CeM.clear();
        this.meM = this.geM = this.peM = this.veM = 0
    }
    yeM(i, s, e)
    {
        if (DangoBrawlBattleLogAggregator.SeM(i))
        {
            e += i.Value;
            var a = 0 === i.Source && i.SourceItemUid ? i.SourceItemUid : i.SourceConfigId;
            a = i.Source + ":" + a;
            let t = s.get(a);
            if (t || ((t = new DangoBrawlDefine_1.DangoBrawlBattleLogInfo).ItemUId = i.SourceItemUid; t.ConfigId = i.SourceConfigId; t.Source = i.Source, s.set(a, t)), t.Value += i.Value, 0 < e)
                for (const h of s.values()) h.DamagePercent = h.Value / e
        }
        return e
    }
    static SeM(t)
    {
        return 0 < t.SourceConfigId || t.SourceConfigId === DangoBrawlDefine_1.DangoBrawlConst.ReflectLogConfigId || t.SourceConfigId === DangoBrawlDefine_1.DangoBrawlConst.LifestealLogConfigId
    }
}
exports.DangoBrawlBattleLogAggregator = DangoBrawlBattleLogAggregator;
//# sourceMappingURL=DangoBrawlBattleLogAggregator.js.map
