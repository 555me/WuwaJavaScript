"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchShopItemToyData = exports.FloroRanchShopItemCardGroupData = exports.FloroRanchShopItemCardData = exports.FloroRanchShopItemDataBase = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../Manager/ModelManager");
class FloroRanchShopItemDataBase
{

    constructor(t)
    {

        this.IncId = 0;
        this.Id = 0;
        this.Price = 0;
        this.Type = Protocol_1.Aki.Protocol.bou.Sdu;
        this.IsSold = !1;
        this.IncId = t.w5n;
        this.Id = t.s5n;
        this.Price = t.MBs;
        this.Type = t.h5n;
        this.IsSold = t.oRu
    }
    GetIsSpecialPhantom()
    {

        return !1
    }
    GetToyRaceData()
    {}
}
class FloroRanchShopItemCardData extends(exports.FloroRanchShopItemDataBase = FloroRanchShopItemDataBase)
{

    constructor(t)
    {

        super(t);
        this.ConfigData = void 0;
        this.ConfigData = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCardData(this.Id)
    }
    GetName()
    {

        return this.ConfigData.GetName()
    }
    get Desc()
    {

        return this.ConfigData.Desc
    }
    GetIcon()
    {

        return this.ConfigData.GetIcon()
    }
    GetQualityData()
    {

        return this.ConfigData.GetCardQualityData()
    }
    GetRace()
    {

        return this.ConfigData.GetRace()
    }
    GetEarnCount()
    {

        return this.ConfigData.GetCardSalary()
    }
    GetIsSpecialPhantom()
    {

        return this.ConfigData.IsSpecialPhantom
    }
}
exports.FloroRanchShopItemCardData = FloroRanchShopItemCardData;
class FloroRanchShopItemCardGroupData extends FloroRanchShopItemDataBase
{

    constructor(t)
    {

        super(t);
        this.ConfigData = void 0;
        this.ConfigData = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCardGroup(this.Id)
    }
    GetName()
    {

        return this.ConfigData.GetName()
    }
    get Desc()
    {

        return this.ConfigData.Desc
    }
    GetIcon()
    {

        return this.ConfigData.GetIcon()
    }
    GetQualityData()
    {

        return this.ConfigData.GetQualityData()
    }
    GetRace()
    {

        return this.ConfigData.GetRaceId()
    }
    GetEarnCount()
    {

        return 0
    }
}
exports.FloroRanchShopItemCardGroupData = FloroRanchShopItemCardGroupData;
class FloroRanchShopItemToyData extends FloroRanchShopItemDataBase
{

    constructor(t)
    {

        super(t);
        this.ConfigData = void 0;
        this.ConfigData = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchToyData(this.Id)
    }
    GetName()
    {

        return this.ConfigData.GetName()
    }
    get Desc()
    {

        return this.ConfigData.Desc
    }
    GetIcon()
    {

        return this.ConfigData.GetIcon()
    }
    GetQualityData()
    {

        return this.ConfigData.GetToyQualityData()
    }
    GetRace()
    {

        return 0
    }
    GetEarnCount()
    {

        return 0
    }
    GetToyRaceData()
    {

        return this.ConfigData.GetToyRaceData()
    }
}
exports.FloroRanchShopItemToyData = FloroRanchShopItemToyData;
//# sourceMappingURL=FloroRanchShopItemData.js.map
