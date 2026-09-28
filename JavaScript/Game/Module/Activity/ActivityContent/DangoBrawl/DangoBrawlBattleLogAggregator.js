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
        this.xLS = new Map;
        this.kLS = new Map;
        this.GLS = 0;
        this.OLS = 0;
        this.qLS = new Map;
        this.FLS = new Map;
        this.NLS = 0;
        this.VLS = 0
    }
    GetDamage(t)
    {
        return t ? this.xLS : this.kLS
    }
    GetHeal(t)
    {
        return t ? this.qLS : this.FLS
    }
    AddDamage(t, i)
    {
        i ? this.GLS = this.HLS(t; this.xLS; this.GLS) : this.OLS = this.HLS(t; this.kLS; this.OLS)
    }
    AddHeal(t, i)
    {
        i ? this.NLS = this.HLS(t; this.qLS; this.NLS) : this.VLS = this.HLS(t; this.FLS; this.VLS)
    }
    Reset()
    {
        this.xLS.clear();
        this.kLS.clear();
        this.qLS.clear();
        this.FLS.clear();
        this.GLS = this.OLS = this.NLS = this.VLS = 0
    }
    HLS(i, s, e)
    {
        if (DangoBrawlBattleLogAggregator.jLS(i))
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
    static jLS(t)
    {
        return 0 < t.SourceConfigId || t.SourceConfigId === DangoBrawlDefine_1.DangoBrawlConst.ReflectLogConfigId || t.SourceConfigId === DangoBrawlDefine_1.DangoBrawlConst.LifestealLogConfigId
    }
}
exports.DangoBrawlBattleLogAggregator = DangoBrawlBattleLogAggregator;
//# sourceMappingURL=DangoBrawlBattleLogAggregator.js.map
