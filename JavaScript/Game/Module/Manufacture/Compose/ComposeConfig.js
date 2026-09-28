"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComposeConfig = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ConditionGroupById_1 = require("../../../../Core/Define/ConfigQuery/ConditionGroupById");
ExchangeParamById_1 = require("../../../../Core/Define/ConfigQuery/ExchangeParamById");
ExchangeTypeAll_1 = require("../../../../Core/Define/ConfigQuery/ExchangeTypeAll");
ExchangeTypeById_1 = require("../../../../Core/Define/ConfigQuery/ExchangeTypeById");
MaterialReplaceAll_1 = require("../../../../Core/Define/ConfigQuery/MaterialReplaceAll");
MaterialReplaceByGroupId_1 = require("../../../../Core/Define/ConfigQuery/MaterialReplaceByGroupId");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
SynthesisFormulaByFormulaItemId_1 = require("../../../../Core/Define/ConfigQuery/SynthesisFormulaByFormulaItemId");
SynthesisFormulaByFormulaType_1 = require("../../../../Core/Define/ConfigQuery/SynthesisFormulaByFormulaType");
SynthesisFormulaById_1 = require("../../../../Core/Define/ConfigQuery/SynthesisFormulaById");
SynthesisFormulaByItemId_1 = require("../../../../Core/Define/ConfigQuery/SynthesisFormulaByItemId");
SynthesisLevelAll_1 = require("../../../../Core/Define/ConfigQuery/SynthesisLevelAll");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class ComposeConfig extends ConfigBase_1.ConfigBase
{
    GetLocalText(e)
    {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""
    }
    GetSynthesisFormulaByFormulaItemId(e)
    {
        var r = SynthesisFormulaByFormulaItemId_1.configSynthesisFormulaByFormulaItemId.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Compose", 50, "合成配方获取失败，请检查合成配方配置表是否正确", ["FormulaItemId=", e]), r
    }
    GetSynthesisFormulaByItemId(e)
    {
        return SynthesisFormulaByItemId_1.configSynthesisFormulaByItemId.GetConfig(e)
    }
    GetSynthesisFormulaById(e)
    {
        var r = SynthesisFormulaById_1.configSynthesisFormulaById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Compose", 50, "合成配方获取失败，请检查合成配方配置表是否正确", ["Id=", e]), r
    }
    GetComposeListByType(e)
    {
        var r = SynthesisFormulaByFormulaType_1.configSynthesisFormulaByFormulaType.GetConfigList(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Compose", 50, "获取对应类型合成数据失败，请检查合成配方配置表是否正确", ["FormulaType=", e]), r
    }
    GetExchangeList()
    {
        var e = MaterialReplaceAll_1.configMaterialReplaceAll.GetConfigList();
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("Compose", 5, "获取置换数据列表失败，请检查合成表是否正确"), e
    }
    GetComposeLevel()
    {
        var e = SynthesisLevelAll_1.configSynthesisLevelAll.GetConfigList();
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("Compose", 50, "获取制药证书相关配置失败"), e
    }
    GetConditionInfo(e)
    {
        return ConditionGroupById_1.configConditionGroupById.GetConfig(e)
    }
    GetExchangeByGroupId(e)
    {
        return MaterialReplaceByGroupId_1.configMaterialReplaceByGroupId.GetConfigList(e)
    }
    GetExchangeParamById(e)
    {
        return ExchangeParamById_1.configExchangeParamById.GetConfig(e)
    }
    GetExchangeTypeById(e)
    {
        return ExchangeTypeById_1.configExchangeTypeById.GetConfig(e)
    }
    GetExchangeTypeList()
    {
        return ExchangeTypeAll_1.configExchangeTypeAll.GetConfigList()
    }
}
exports.ComposeConfig = ComposeConfig;
//# sourceMappingURL=ComposeConfig.js.map
