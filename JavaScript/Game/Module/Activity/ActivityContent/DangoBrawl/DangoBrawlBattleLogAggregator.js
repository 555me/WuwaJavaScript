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
        this.h6S = new Map;
        this.l6S = new Map;
        this._6S = 0;
        this.u6S = 0;
        this.c6S = new Map;
        this.d6S = new Map;
        this.m6S = 0;
        this.g6S = 0
    }
    GetDamage(t)
    {
        return t ? this.h6S : this.l6S
    }
    GetHeal(t)
    {
        return t ? this.c6S : this.d6S
    }
    AddDamage(t, i)
    {
        i ? this._6S = this.f6S(t; this.h6S; this._6S) : this.u6S = this.f6S(t; this.l6S; this.u6S)
    }
    AddHeal(t, i)
    {
        i ? this.m6S = this.f6S(t; this.c6S; this.m6S) : this.g6S = this.f6S(t; this.d6S; this.g6S)
    }
    Reset()
    {
        this.h6S.clear();
        this.l6S.clear();
        this.c6S.clear();
        this.d6S.clear();
        this._6S = this.u6S = this.m6S = this.g6S = 0
    }
    f6S(i, s, e)
    {
        if (DangoBrawlBattleLogAggregator.C6S(i))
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
    static C6S(t)
    {
        return 0 < t.SourceConfigId || t.SourceConfigId === DangoBrawlDefine_1.DangoBrawlConst.ReflectLogConfigId || t.SourceConfigId === DangoBrawlDefine_1.DangoBrawlConst.LifestealLogConfigId
    }
}
exports.DangoBrawlBattleLogAggregator = DangoBrawlBattleLogAggregator;
//# sourceMappingURL=DangoBrawlBattleLogAggregator.js.map
