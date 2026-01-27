"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RuntimeRoleDisplayModel = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RoleDevUtils_1 = require("../RoleDevUtils"),
    RoleDevDisplayModelBase_1 = require("./RoleDevDisplayModelBase");
class RuntimeRoleDisplayModel extends RoleDevDisplayModelBase_1.RoleDisplayModelBase {
    constructor() {
        super(...arguments), this.ovd = void 0
    }
    InitByRoleData(e) {
        var a = e.GetDataId(),
            l = void 0 !== ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(a, {
                ParamType: 0
            }),
            i = RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(a),
            o = e.GetRoleConfig();
        this.InitBase({
            Id: a,
            Name: o.Name,
            SkinId: e.GetRoleSkinId(),
            ElementId: o.ElementId,
            Level: e.GetLevelData().GetLevel(),
            IsInTeam: l,
            IsTrial: !1,
            IsNew: e.GetIsNew(),
            TypeTag: i
        }), this.ovd = e
    }
    InitByRoleId(e) {
        var a = void 0 !== ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(e, {
                ParamType: 0
            }),
            l = RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(e),
            i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        this.InitBase({
            Id: e,
            Name: i.Name,
            SkinId: i.SkinId,
            ElementId: i.ElementId,
            Level: 0,
            IsInTeam: a,
            IsTrial: !1,
            IsNew: !1,
            TypeTag: l
        })
    }
    get SourceType() {
        return 0
    }
    get OriginRoleData() {
        return this.ovd
    }
}
exports.RuntimeRoleDisplayModel = RuntimeRoleDisplayModel;
//# sourceMappingURL=RuntimeRoleDisplayModel.js.map