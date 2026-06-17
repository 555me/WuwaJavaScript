"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueGainEntry = void 0;
const AffixEntry_1 = require("./AffixEntry");
RoguelikeDefine_1 = require("./RoguelikeDefine");
class RogueGainEntry
{

    constructor(t; i = void 0)
    {

        this.RoguelikeGainDataType = void 0;
        this.ConfigId = 0;
        this.IncId = 0;
        this.ElementDict = void 0;
        this.AffixEntryList = void 0;
        this.OriginalPrice = 0;
        this.CurrentPrice = 0;
        this.Index = void 0;
        this.ShopItemCoinId = 0;
        this.IsSell = void 0;
        this.IsSelect = !1;
        this.IsNew = !1;
        this.Discounted = 0;
        this.Cost = 0;
        this.BindId = 0;
        this.RestCount = 0;
        this.IsValid = !1;
        this.BindId = i;
        this.RoguelikeGainDataType = t.h5n;
        this.ConfigId = t.v9n;
        this.Index = t.c5n ?? void 0;
        this.IncId = t.w5n;
        this.IsSell = t.O2s ?? void 0;
        this.ElementDict = new Map;
        this.IsSelect = t.k2s;
        this.IsNew = t.dws;
        this.Cost = t.N2s;
        this.RestCount = t.F2s;
        this.IsValid = t.TTs;
        for (const h of Object.keys(t.x2s ??
            {}))
        {

            var s = t.x2s[h] ?? 0;
            s && this.ElementDict.set(Number(h), s)
        }
        if (t.q2s)
        {

            this.AffixEntryList = new Array;
            for (const e of t.q2s) this.AffixEntryList.push(new AffixEntry_1.AffixEntry(e));
            if (t.G2s)
            {

                for (const o of Object.keys(t.G2s.b2s ??
                    {})) this.ShopItemCoinId = Number(o);
                this.OriginalPrice = t.G2s.b2s[o];
                this.CurrentPrice = this.OriginalPrice - Math.floor(this.OriginalPrice * t.G2s.B2s * .01);
                this.Discounted = t.G2s.B2s
            }
        }
    }
    GetSortElementInfoArrayByCount(t = !1)
    {

        var i, s;
        h = new Array;
        for ([i, s] of this.ElementDict) t && 9 === i || h.push(new RoguelikeDefine_1.ElementInfo(i, s));
        return h.sort((t, i) => i.Count - t.Count), h
    }
    IsDiscounted()
    {

        return this.CurrentPrice !== this.OriginalPrice
    }
}
exports.RogueGainEntry = RogueGainEntry;
//# sourceMappingURL=RogueGainEntry.js.map
