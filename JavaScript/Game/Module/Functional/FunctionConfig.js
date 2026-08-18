"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FunctionConfig = void 0;
const FunctionConditionByFunctionId_1 = require("../../../Core/Define/ConfigQuery/FunctionConditionByFunctionId");
FunctionMenuAll_1 = require("../../../Core/Define/ConfigQuery/FunctionMenuAll");
FunctionMenuByFunctionId_1 = require("../../../Core/Define/ConfigQuery/FunctionMenuByFunctionId");
PlayerExpByPlayerLevel_1 = require("../../../Core/Define/ConfigQuery/PlayerExpByPlayerLevel");
PlayerExpByPlayerLevelArea_1 = require("../../../Core/Define/ConfigQuery/PlayerExpByPlayerLevelArea");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
LoginDefine_1 = require("../Login/Data/LoginDefine");
class FunctionConfig extends ConfigBase_1.ConfigBase
{
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        return !0
    }
    GetRangePlayerExpConfig(e, n)
    {
        return PlayerExpByPlayerLevelArea_1.configPlayerExpByPlayerLevelArea.GetConfigList(e, n)
    }
    GetPlayerLevelConfig(e)
    {
        return PlayerExpByPlayerLevel_1.configPlayerExpByPlayerLevel.GetConfig(e)
    }
    GetAllFunctionList()
    {
        return FunctionMenuAll_1.configFunctionMenuAll.GetConfigList()
    }
    GetFunctionConfig(e)
    {
        return FunctionMenuByFunctionId_1.configFunctionMenuByFunctionId.GetConfig(e)
    }
    GetFunctionCondition(e)
    {
        return FunctionConditionByFunctionId_1.configFunctionConditionByFunctionId.GetConfig(e)
    }
    GetDifferenceExp(e, n, r, o)
    {
        let i = 0;
        for (const t of PlayerExpByPlayerLevelArea_1.configPlayerExpByPlayerLevelArea.GetConfigList(e, r)) i += t.LevelExp;
        return i - n + o
    }
    GetFunctionIconPath(e)
    {
        var n = this.GetFunctionConfig(e);
        if (n) return 10001 === e ? this.GetRoleFunctionIconPath() : n.FunctionIcon
    }
    GetRoleFunctionIconPath()
    {
        let e = "SP_FuncIconRole";
        return ModelManager_1.ModelManager.WorldLevelModel.Sex === LoginDefine_1.ELoginSex.Girl && (e = "SP_FuncIconRole2"), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)
    }
    GetFightIconResonancePath()
    {
        let e = "SP_FightIconResonance";
        return ModelManager_1.ModelManager.WorldLevelModel.Sex === LoginDefine_1.ELoginSex.Girl && (e = "SP_FightIconResonance2"), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)
    }
}
exports.FunctionConfig = FunctionConfig;
//# sourceMappingURL=FunctionConfig.js.map
