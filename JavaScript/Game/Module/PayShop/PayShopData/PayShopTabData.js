"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PayShopTabData = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils");
class PayShopTabData
{

    constructor()
    {

        this.ShopId = 0;
        this.TabId = 0;
        this.Sort = 0;
        this.Name = "";
        this.Logic = 0;
        this.Enable = !0;
        this.SpriteBgPath = "";
        this.TextureBgPath = "";
        this.BeginTime = 0;
        this.EndTime = 0;
        this.MoneyList = []
    }
    Phrase(t)
    {

        this.ShopId = t.tjn;
        this.TabId = t.mBs;
        this.Sort = t.cBs;
        this.Name = t.H8n;
        this.Logic = t.Gkd;
        this.Enable = t.tWn;
        this.SpriteBgPath = t.DAp;
        this.TextureBgPath = t.xAp;
        this.BeginTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.cps));
        this.EndTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.dps));
        this.MoneyList = t.Bkd
    }
}
exports.PayShopTabData = PayShopTabData;
//# sourceMappingURL=PayShopTabData.js.map
