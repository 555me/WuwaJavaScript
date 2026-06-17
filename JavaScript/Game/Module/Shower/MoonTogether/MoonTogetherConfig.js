"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MoonTogetherConfig = void 0;
const MotorRoleCategoryAll_1 = require("../../../../Core/Define/ConfigQuery/MotorRoleCategoryAll");
MotorRoleCategoryById_1 = require("../../../../Core/Define/ConfigQuery/MotorRoleCategoryById");
VehicleRidingRolesById_1 = require("../../../../Core/Define/ConfigQuery/VehicleRidingRolesById");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class MoonTogetherConfig extends ConfigBase_1.ConfigBase
{

    GetRoleAreaList()
    {

        return MotorRoleCategoryAll_1.configMotorRoleCategoryAll.GetConfigList()
    }
    GetRoleAreaById(e)
    {

        return MotorRoleCategoryById_1.configMotorRoleCategoryById.GetConfig(e)
    }
    GetVehicleRidingRolesById(e)
    {

        return VehicleRidingRolesById_1.configVehicleRidingRolesById.GetConfig(e)
    }
}
exports.MoonTogetherConfig = MoonTogetherConfig;
//# sourceMappingURL=MoonTogetherConfig.js.map
