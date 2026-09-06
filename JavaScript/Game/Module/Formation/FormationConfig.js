"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationConfig = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
FightFormationById_1 = require("../../../Core/Define/ConfigQuery/FightFormationById");
FormationMotionByRoleIdAndPosition_1 = require("../../../Core/Define/ConfigQuery/FormationMotionByRoleIdAndPosition");
RoleInfoById_1 = require("../../../Core/Define/ConfigQuery/RoleInfoById");
SkillBranchById_1 = require("../../../Core/Define/ConfigQuery/SkillBranchById");
TrialRoleInfoById_1 = require("../../../Core/Define/ConfigQuery/TrialRoleInfoById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
TRIAL_ROLE_CONFIG_ID_MIN = 1e5;
class FormationConfig extends ConfigBase_1.ConfigBase
{
    GetMaxFormationId()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("FormationNumLimit")
    }
    GetFightFormationConfig(o)
    {
        if (o) return FightFormationById_1.configFightFormationById.GetConfig(o)
    }
    GetFormationMotionConfigByRoleIdAndPosition(o, e; i = 0)
    {
        if (o && e)
        {
            o = FormationMotionByRoleIdAndPosition_1.configFormationMotionByRoleIdAndPosition.GetConfigList(o, e);
            if (o && 0 !== o.length) return o.find(o => o.SkinId === i) ?? o.find(o => !o.SkinId) ?? o[0]
        }
    }
    GetSkillBranchIcon(o, e)
    {
        var i = o > TRIAL_ROLE_CONFIG_ID_MIN ? TrialRoleInfoById_1.configTrialRoleInfoById.GetConfig(o)?.ParentId : o;
        i = RoleInfoById_1.configRoleInfoById.GetConfig(i ?? o)?.SkillBranchIds[e];
        return i ? SkillBranchById_1.configSkillBranchById.GetConfig(i)?.Icon ?? "" : ""
    }
}
exports.FormationConfig = FormationConfig;
//# sourceMappingURL=FormationConfig.js.map
