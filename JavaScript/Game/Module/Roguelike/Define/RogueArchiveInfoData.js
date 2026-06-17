"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueArchiveInfoData = void 0;
const RoguelikeInfo_1 = require("./RoguelikeInfo");
class RogueArchiveInfoData
{

    constructor()
    {

        this.SlotId = 0;
        this.Index = 0;
        this.HasData = !1;
        this.InstId = 0;
        this.SeasonId = 0;
        this.RoleIds = [];
        this.RoguelikeInfo = void 0
    }
    get ShowIndex()
    {

        return this.Index + 1
    }
    Update(t)
    {

        if (this.SlotId = t.T4d; this.HasData = t.oqs; this.InstId = t.r6n; this.SeasonId = t.UHn; this.RoleIds = t.C5n ?? [], t.bzp ? this.RoguelikeInfo = new RoguelikeInfo_1.RoguelikeInfo(t.bzp) : this.RoguelikeInfo = void 0; this.RoguelikeInfo && t.GSs)
            for (const s of Object.keys(t.GSs))
            {

                var i = t.GSs[s] ?? 0;
                i && this.RoguelikeInfo.AttributeDict.set(Number(s), i)
            }
    }
}
exports.RogueArchiveInfoData = RogueArchiveInfoData;
//# sourceMappingURL=RogueArchiveInfoData.js.map
