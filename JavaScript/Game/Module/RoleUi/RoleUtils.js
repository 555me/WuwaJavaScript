"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleUtils = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
RoleDefine_1 = require("./RoleDefine");
HEALTH_ATTR_ID = 3;
class RoleUtils
{
    static IsTrialRole(e)
    {
        return e > RoleDefine_1.ROBOT_DATA_MIN_ID
    }
    static GetTrialRoleType(e)
    {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(e);
        return e ? e.Type : 0
    }
    static IsSpecialTrialRole(e)
    {
        return !!RoleUtils.IsTrialRole(e) && 0 !== (e = RoleUtils.GetTrialRoleType(e)) && 1 !== e
    }
    static GetTrailRoleRealRoleId(e)
    {
        return ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(e).ParentId
    }
    static GetTrailRoleLabelIconById(e)
    {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(e);
        return e ? RoleUtils.GetTrialRoleLabelIconByType(e.Type) : ""
    }
    static GetTrialRoleLabelIconByType(e)
    {
        switch (e)
        {
            case 1:
                return "SP_TagRoleTrial00";
            case 2:
                return "SP_TagRoleTrial02";
            case 3:
                return "SP_TagRoleTrial01";
            case 4:
                return "SP_TagRoleTrial02";
            default:
                return "SP_TagRoleTrial00"
        }
    }
    static GetRoleRealId(e)
    {
        return RoleUtils.IsTrialRole(e) ? RoleUtils.GetTrailRoleRealRoleId(e) : e
    }
    static HasMultiTrialRole(a, e; t = void 0)
    {
        var r = e.findIndex(e => e === a);
        if (-1 === r)
        {
            r = RoleUtils.vZf(a, e, t);
            if (RoleUtils.IsSpecialTrialRole(a))
                for (const l of r)
                    if (l !== a && RoleUtils.IsSpecialTrialRole(l)) return !0
        }
        return !1
    }
    static HasSameRole(a, e; t = void 0)
    {
        var r = e.findIndex(e => e === a);
        if (-1 === r)
            for (const l of RoleUtils.vZf(a, e, t))
                if (a !== l && RoleUtils.GetRoleRealId(a) === RoleUtils.GetRoleRealId(l)) return !0;
        return !1
    }
    static vZf(e, a, t)
    {
        return void 0 === t || t < 0 || t >= a.length || ((a = [...a])[t] = e), a
    }
    static MergeDefaultOrnaments(e, a)
    {
        return ModelManager_1.ModelManager.RoleOrnamentModel.MergeDefaultOrnaments(e, a)
    }
    static GetSkinOrnamentModelId(e, a)
    {
        a = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(a);
        e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e);
        a = a.ModelId;
        return !ModelManager_1.ModelManager.RoleModel.IsMainRole(e.RoleId) || 1 === ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(e.RoleId).Gender ? a[0] : a[1]
    }
    static NeedInstantAttributeBlend(e)
    {
        e = RoleUtils.GetRoleRealId(e);
        return ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e)?.InstantAttributeBlend ?? !1
    }
    static IsRoleDead(e)
    {
        var a = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(e,
        {
            ParamType: 0,
            OnlyMyRole: !0
        });
        return a ? a.IsDead() : !(a = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)) || a.GetAttributeData().GetAttrValueById(HEALTH_ATTR_ID) <= 0
    }
}
exports.RoleUtils = RoleUtils;
//# sourceMappingURL=RoleUtils.js.map
