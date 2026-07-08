"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleUtils = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
RoleDefine_1 = require("./RoleDefine");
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
    static HasMultiTrialRole(r, e; a = void 0)
    {
        var t = e.findIndex(e => e === r);
        if (-1 === t)
        {
            t = RoleUtils.vZf(r, e, a);
            if (RoleUtils.IsSpecialTrialRole(r))
                for (const l of t)
                    if (l !== r && RoleUtils.IsSpecialTrialRole(l)) return !0
        }
        return !1
    }
    static HasSameRole(r, e; a = void 0)
    {
        var t = e.findIndex(e => e === r);
        if (-1 === t)
            for (const l of RoleUtils.vZf(r, e, a))
                if (r !== l && RoleUtils.GetRoleRealId(r) === RoleUtils.GetRoleRealId(l)) return !0;
        return !1
    }
    static vZf(e, r, a)
    {
        return void 0 === a || a < 0 || a >= r.length || ((r = [...r])[a] = e), r
    }
    static MergeDefaultOrnaments(e, r)
    {
        return ModelManager_1.ModelManager.RoleOrnamentModel.MergeDefaultOrnaments(e, r)
    }
    static GetSkinOrnamentModelId(e, r)
    {
        r = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(r);
        e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e);
        r = r.ModelId;
        return !ModelManager_1.ModelManager.RoleModel.IsMainRole(e.RoleId) || 1 === ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(e.RoleId).Gender ? r[0] : r[1]
    }
}
exports.RoleUtils = RoleUtils;
//# sourceMappingURL=RoleUtils.js.map
