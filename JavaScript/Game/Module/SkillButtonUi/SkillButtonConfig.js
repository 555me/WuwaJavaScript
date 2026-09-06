"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillButtonConfig = void 0;
const BehaviorCommonButtonAll_1 = require("../../../Core/Define/ConfigQuery/BehaviorCommonButtonAll");
BehaviorCommonButtonById_1 = require("../../../Core/Define/ConfigQuery/BehaviorCommonButtonById");
SkillButtonByRoleId_1 = require("../../../Core/Define/ConfigQuery/SkillButtonByRoleId");
SkillButtonEffectById_1 = require("../../../Core/Define/ConfigQuery/SkillButtonEffectById");
SkillButtonIndexById_1 = require("../../../Core/Define/ConfigQuery/SkillButtonIndexById");
SkillButtonIndexByRoleType_1 = require("../../../Core/Define/ConfigQuery/SkillButtonIndexByRoleType");
SkillCommonButtonAll_1 = require("../../../Core/Define/ConfigQuery/SkillCommonButtonAll");
SkillFollowerButtonByPbDataId_1 = require("../../../Core/Define/ConfigQuery/SkillFollowerButtonByPbDataId");
SkillIconByTag_1 = require("../../../Core/Define/ConfigQuery/SkillIconByTag");
SkillPriorityButtonAll_1 = require("../../../Core/Define/ConfigQuery/SkillPriorityButtonAll");
SkillVehicleButtonByTemplateId_1 = require("../../../Core/Define/ConfigQuery/SkillVehicleButtonByTemplateId");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class SkillButtonConfig extends ConfigBase_1.ConfigBase
{
    GetAllSkillButtonConfig(e)
    {
        return SkillButtonByRoleId_1.configSkillButtonByRoleId.GetConfigList(e)
    }
    GetAllSkillCommonButtonConfig()
    {
        return SkillCommonButtonAll_1.configSkillCommonButtonAll.GetConfigList()
    }
    GetAllSkillFollowerButtonConfig(e)
    {
        return SkillFollowerButtonByPbDataId_1.configSkillFollowerButtonByPbDataId.GetConfigList(e)
    }
    GetAllSkillVehicleButtonConfig(e)
    {
        return SkillVehicleButtonByTemplateId_1.configSkillVehicleButtonByTemplateId.GetConfigList(e)
    }
    GetAllSkillPriorityButtonConfig()
    {
        return SkillPriorityButtonAll_1.configSkillPriorityButtonAll.GetConfigList()
    }
    GetSkillIndexConfig(e)
    {
        return SkillButtonIndexById_1.configSkillButtonIndexById.GetConfig(e)
    }
    GetSkillIndexConfigListByRoleType(e)
    {
        return SkillButtonIndexByRoleType_1.configSkillButtonIndexByRoleType.GetConfigList(e)
    }
    GetSkillIconConfigByTag(e)
    {
        return SkillIconByTag_1.configSkillIconByTag.GetConfig(e)
    }
    GetSkillButtonEffectConfig(e)
    {
        return SkillButtonEffectById_1.configSkillButtonEffectById.GetConfig(e)
    }
    GetAllBehaviorCommonButtonConfig()
    {
        return BehaviorCommonButtonAll_1.configBehaviorCommonButtonAll.GetConfigList()
    }
    GetBehaviorCommonButtonConfig(e)
    {
        return BehaviorCommonButtonById_1.configBehaviorCommonButtonById.GetConfig(e)
    }
}
exports.SkillButtonConfig = SkillButtonConfig;
//# sourceMappingURL=SkillButtonConfig.js.map
