"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AffixEntry = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
RoguelikeDefine_1 = require("./RoguelikeDefine");
class AffixEntry
{

    constructor(e)
    {

        this.Id = 0;
        this.IsUnlock = !1;
        this.ElementDict = new Map;
        this.Id = e.s5n ?? 0;
        this.IsUnlock = e.K6n ?? !1;
        for (const t of Object.keys(e.x2s ??
            {}))
        {

            var r = e.x2s[t] ?? 0;
            r && this.ElementDict.set(Number(t), r)
        }
    }
    GetSortElementInfoArrayByCount(e = !1)
    {

        var r, t;
        n = new Array;
        for ([r, t] of this.ElementDict) e && 9 === r || n.push(new RoguelikeDefine_1.ElementInfo(r, t));
        return n.sort((e, r) => r.Count - e.Count), n
    }
    GetAffixDesc()
    {

        var e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueAffixConfig(this.Id);
        return 0 === ModelManager_1.ModelManager.RoguelikeModel?.GetDescModel() ? e?.AffixDescSimple ?? "" : e?.AffixDesc ?? ""
    }
}
exports.AffixEntry = AffixEntry;
//# sourceMappingURL=AffixEntry.js.map
