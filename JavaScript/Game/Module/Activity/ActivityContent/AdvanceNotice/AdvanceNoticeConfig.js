"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AdvanceNoticeConfig = void 0;
const AdvertisingPageInfoByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingPageInfoByActivityId");
AdvertisingPageInfoById_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingPageInfoById");
AdvertisingTabActivityById_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingTabActivityById");
AdvertisingTabCharacterById_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingTabCharacterById");
AdvertisingTabCostumeById_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingTabCostumeById");
AdvertisingTabEnemyById_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingTabEnemyById");
AdvertisingTabInfoById_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingTabInfoById");
AdvertisingTabRegionById_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingTabRegionById");
AdvertisingTabStoryById_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingTabStoryById");
AdvertisingTabSystemById_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingTabSystemById");
AdvertisingUrlConfigById_1 = require("../../../../../Core/Define/ConfigQuery/AdvertisingUrlConfigById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class AdvanceNoticeConfig extends ConfigBase_1.ConfigBase
{

    GetAdvertisingPageInfoById(e)
    {

        return AdvertisingPageInfoById_1.configAdvertisingPageInfoById.GetConfig(e)
    }
    GetAdvertisingPageInfoByActivityId(e)
    {

        return AdvertisingPageInfoByActivityId_1.configAdvertisingPageInfoByActivityId.GetConfig(e)
    }
    GetAdvertisingTabInfoById(e)
    {

        return AdvertisingTabInfoById_1.configAdvertisingTabInfoById.GetConfig(e)
    }
    GetAdvertisingTabCharacterById(e)
    {

        return AdvertisingTabCharacterById_1.configAdvertisingTabCharacterById.GetConfig(e)
    }
    GetAdvertisingTabEnemyById(e)
    {

        return AdvertisingTabEnemyById_1.configAdvertisingTabEnemyById.GetConfig(e)
    }
    GetAdvertisingTabStoryById(e)
    {

        return AdvertisingTabStoryById_1.configAdvertisingTabStoryById.GetConfig(e)
    }
    GetAdvertisingTabRegionById(e)
    {

        return AdvertisingTabRegionById_1.configAdvertisingTabRegionById.GetConfig(e)
    }
    GetAdvertisingTabCostumeById(e)
    {

        return AdvertisingTabCostumeById_1.configAdvertisingTabCostumeById.GetConfig(e)
    }
    GetAdvertisingTabActivityById(e)
    {

        return AdvertisingTabActivityById_1.configAdvertisingTabActivityById.GetConfig(e)
    }
    GetAdvertisingTabSystemById(e)
    {

        return AdvertisingTabSystemById_1.configAdvertisingTabSystemById.GetConfig(e)
    }
    GetAdvertisingUrlConfigById(e)
    {

        return AdvertisingUrlConfigById_1.configAdvertisingUrlConfigById.GetConfig(e)
    }
}
exports.AdvanceNoticeConfig = AdvanceNoticeConfig;
//# sourceMappingURL=AdvanceNoticeConfig.js.map
