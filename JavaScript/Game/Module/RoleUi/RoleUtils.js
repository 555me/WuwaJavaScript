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
            default:
                return "SP_TagRoleTrial00"
        }
    }
    static GetRoleRealId(e)
    {

        return RoleUtils.IsTrialRole(e) ? RoleUtils.GetTrailRoleRealRoleId(e) : e
    }
    static HasMultiTrialRole(t, e; r = void 0)
    {

        var a = e.findIndex(e => e === t);
        if (-1 === a)
        {

            a = RoleUtils.vZf(t, e, r);
            if (RoleUtils.IsSpecialTrialRole(t))
                for (const l of a)
                    if (l !== t && RoleUtils.IsSpecialTrialRole(l)) return !0
        }
        return !1
    }
    static HasSameRole(t, e; r = void 0)
    {

        var a = e.findIndex(e => e === t);
        if (-1 === a)
            for (const l of RoleUtils.vZf(t, e, r))
                if (t !== l && RoleUtils.GetRoleRealId(t) === RoleUtils.GetRoleRealId(l)) return !0;
        return !1
    }
    static vZf(e, t, r)
    {

        return void 0 === r || r < 0 || r >= t.length || ((t = [...t])[r] = e), t
    }
    static MergeDefaultOrnaments(e, t)
    {

        return ModelManager_1.ModelManager.RoleOrnamentModel.MergeDefaultOrnaments(e, t)
    }
    static GetSkinOrnamentModelId(e, t)
    {

        t = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(t);
        e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e);
        t = t.ModelId;
        return !ModelManager_1.ModelManager.RoleModel.IsMainRole(e.RoleId) || 1 === ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(e.RoleId).Gender ? t[0] : t[1]
    }
}
exports.RoleUtils = RoleUtils;
//# sourceMappingURL=RoleUtils.js.map
