"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRecommendUtil = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class DangoBrawlRecommendUtil
{
    static IsItemRecommended(e, t, a, r)
    {
        t = this.QUS(t);
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e);
        return !(!e || !this.XUS(e.RecommendOccupation, t)) && this.YUS(e, a, r)
    }
    static IsEvtRecommended(e, t)
    {
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetShopEvtConfigById(e);
        return !!e && this.XUS(e.RecommendOccupation; this.QUS(t))
    }
    static QUS(e)
    {
        return ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e)?.OccupationId ?? 0
    }
    static XUS(e, t)
    {
        if (0 !== e.length)
            for (const a of e)
                if (a === t) return !0;
        return !1
    }
    static YUS(e, t, a)
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlChallengeById(t);
        a = a - 1;
        return !(!t || a < 0 || a >= t.recommendqualityLength()) && void 0 !== (t = t.recommendquality(a)?.value()) && e.Quality >= t
    }
}
exports.DangoBrawlRecommendUtil = DangoBrawlRecommendUtil;
//# sourceMappingURL=DangoBrawlRecommendUtil.js.map
