"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PayShopConfig = void 0;
const Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
PayShopById_1 = require("../../../Core/Define/ConfigQuery/PayShopById");
PayShopConditionById_1 = require("../../../Core/Define/ConfigQuery/PayShopConditionById");
PayShopDirectGoodsByGoodsId_1 = require("../../../Core/Define/ConfigQuery/PayShopDirectGoodsByGoodsId");
PayShopRecommendById_1 = require("../../../Core/Define/ConfigQuery/PayShopRecommendById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class PayShopConfig extends ConfigBase_1.ConfigBase
{
    GetPayShopGoodsLocalText(e)
    {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e)
    }
    GetPayShopConfig(e)
    {
        var o = PayShopById_1.configPayShopById.GetConfig(e);
        return o || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 10, "查询商城数据失败,查看商业化商城表格PayShop", ["商城ID", e]), o
    }
    GetPayShopDirectGoods(e)
    {
        var o = PayShopDirectGoodsByGoodsId_1.configPayShopDirectGoodsByGoodsId.GetConfig(e);
        return o || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 10, "查询直购商品ID数据失败,查看商业化商城表格PayShopDirectGoods", ["直购商品ID", e]), o
    }
    GetPayShopCondition(e)
    {
        var o = PayShopConditionById_1.configPayShopConditionById.GetConfig(e);
        return o || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 10, "查询商品条件ID数据失败,查看商业化商城表格PayShopCondition", ["商品条件ID", e]), o
    }
    GetPayShopConditionLocalText(e)
    {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e)
    }
    GetShopDiscountLabel(e)
    {
        return "ShopDiscountLabel_" + e
    }
    GetMonthCardShopId()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("MonthCardPayItemId")
    }
    GetMonthCardRewardId()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("MonthCardRewardId")
    }
    GetRecommendRoleSkinIdList()
    {
        return CommonParamById_1.configCommonParamById.GetIntArrayConfig("RecommendRoleSkinId")
    }
    GetRecommendDataById(e)
    {
        return PayShopRecommendById_1.configPayShopRecommendById.GetConfig(e)
    }
    GetBuySkinDetailWeaponCameraId()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("BuySkinDetailWeaponCameraId")
    }
    GetBuySkinDetailRoleCameraId()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("BuySkinDetailRoleCameraId")
    }
    GetBuySkinDetailRoleCameraConfigId()
    {
        return CommonParamById_1.configCommonParamById.GetStringConfig("BuySkinDetailRoleCameraConfigId")
    }
    GetBuySkinDetailWeaponCameraConfigId()
    {
        return CommonParamById_1.configCommonParamById.GetStringConfig("BuySkinDetailWeaponCameraConfigId")
    }
    GetPreviewPayGiftItemTemplateId()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("PayGiftTemplateId")
    }
}
exports.PayShopConfig = PayShopConfig;
//# sourceMappingURL=PayShopConfig.js.map
