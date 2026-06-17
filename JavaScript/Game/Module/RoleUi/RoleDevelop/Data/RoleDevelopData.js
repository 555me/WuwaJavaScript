"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopProjectData_1 = require("./RoleDevelopProjectData"),
    RoleDevelopProjectProspectData_1 = require("./RoleDevelopProjectProspectData"),
    RoleDevelopRoleData_1 = require("./RoleDevelopRoleData"),
    RoleDevelopRoleProspectData_1 = require("./RoleDevelopRoleProspectData");
class RoleDevelopData {
    constructor(e) {
        this.xe = 0, this.z4p = void 0, this.J4p = void 0, this.xe = e
    }
    GetId() {
        return this.xe
    }
    GetDevelopRoleData() {
        var e = RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(this.xe),
            o = e ? 1 : 0;
        return this.z4p && this.z4p.GetRoleType() === o || (this.z4p = new(e ? RoleDevelopRoleProspectData_1
            .RoleDevelopRoleProspectData : RoleDevelopRoleData_1.RoleDevelopRoleData)(this.xe)), this.z4p
    }
    GetProjectData() {
        var e = RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(this.xe),
            o = e ? 1 : 0;
        return this.J4p && this.J4p.GetRoleType() === o || (o = this.GetDevelopRoleData(), this.J4p = new(e ?
            RoleDevelopProjectProspectData_1.RoleDevelopProjectProspectData : RoleDevelopProjectData_1
            .RoleDevelopProjectData)(this.xe, o)), this.J4p
    }
    GetHotRoleTag() {
        var e;
        return RoleDevelopUtil_1.RoleDevelopUtil.IsHotRoleDevelopValid(this.xe) ? 1 === (e = ConfigManager_1
                .ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(this.xe)
                .TypeId) && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(this.xe) ? 0 : 2 === e &&
            RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(this.xe) || 3 === e && RoleDevelopUtil_1
            .RoleDevelopUtil.IsRoleInProspectTime(this.xe) ? 1 : void 0 !== RoleDevelopUtil_1.RoleDevelopUtil
            .GetHotRoleGachaId(this.xe, !0) ? 2 : 3 : 3
    }
}
exports.RoleDevelopData = RoleDevelopData;
//# sourceMappingURL=RoleDevelopData.js.map
