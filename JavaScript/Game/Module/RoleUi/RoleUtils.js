"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleUtils = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    RoleDefine_1 = require("./RoleDefine");
class RoleUtils {
    static IsTrialRole(e) {
        return e > RoleDefine_1.ROBOT_DATA_MIN_ID
    }
    static GetTrialRoleType(e) {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(e);
        return e ? e.Type : 0
    }
    static IsSpecialTrialRole(e) {
        return !!RoleUtils.IsTrialRole(e) && 0 !== (e = RoleUtils.GetTrialRoleType(e)) && 1 !== e
    }
    static GetTrailRoleRealRoleId(e) {
        return ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(e).ParentId
    }
    static GetTrailRoleLabelIconById(e) {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(e);
        return e ? RoleUtils.GetTrialRoleLabelIconByType(e.Type) : ""
    }
    static GetTrialRoleLabelIconByType(e) {
        switch (e) {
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
    static GetRoleRealId(e) {
        return RoleUtils.IsTrialRole(e) ? RoleUtils.GetTrailRoleRealRoleId(e) : e
    }
    static HasMultiTrialRole(t, e, l = void 0) {
        var i = e.findIndex(e => e === t);
        if (-1 === i) {
            i = RoleUtils.pZf(t, e, l);
            if (RoleUtils.IsSpecialTrialRole(t))
                for (const r of i)
                    if (r !== t && RoleUtils.IsSpecialTrialRole(r)) return !0
        }
        return !1
    }
    static HasSameRole(t, e, l = void 0) {
        var i = e.findIndex(e => e === t);
        if (-1 === i)
            for (const r of RoleUtils.pZf(t, e, l))
                if (t !== r && RoleUtils.GetRoleRealId(t) === RoleUtils.GetRoleRealId(r)) return !0;
        return !1
    }
    static pZf(e, t, l) {
        return void 0 === l || l < 0 || l >= t.length || ((t = [...t])[l] = e), t
    }
}
exports.RoleUtils = RoleUtils;
//# sourceMappingURL=RoleUtils.js.map