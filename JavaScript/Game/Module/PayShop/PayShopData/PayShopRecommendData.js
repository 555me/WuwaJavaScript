"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PayShopRecommendData = void 0;
class PayShopRecommendData
{

    constructor()
    {

        this.Id = 0;
        this.RecommendType = 0;
        this.RecommendId = 0;
        this.TabName = "";
        this.PrefabPath = "";
        this.Sort = 0;
        this.Show = !0;
        this.TabImage = ""
    }
    Phrase(s)
    {

        this.Id = s.s5n;
        this.RecommendType = s.Fkd;
        this.RecommendId = s.Nkd;
        this.TabName = s.Vkd;
        this.PrefabPath = s.jkd;
        this.Sort = s.cBs;
        this.Show = s.mJc;
        this.TabImage = s.Sep
    }
}
exports.PayShopRecommendData = PayShopRecommendData;
//# sourceMappingURL=PayShopRecommendData.js.map
