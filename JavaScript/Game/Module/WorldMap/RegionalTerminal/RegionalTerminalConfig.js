"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RegionalTerminalConfig = void 0;
const AreaMapGroupAll_1 = require("../../../../Core/Define/ConfigQuery/AreaMapGroupAll");
AreaMapGroupById_1 = require("../../../../Core/Define/ConfigQuery/AreaMapGroupById");
AreaTerminalAll_1 = require("../../../../Core/Define/ConfigQuery/AreaTerminalAll");
AreaTerminalByCountry_1 = require("../../../../Core/Define/ConfigQuery/AreaTerminalByCountry");
AreaTerminalById_1 = require("../../../../Core/Define/ConfigQuery/AreaTerminalById");
AreaTerminalGroupById_1 = require("../../../../Core/Define/ConfigQuery/AreaTerminalGroupById");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class RegionalTerminalConfig extends ConfigBase_1.ConfigBase
{

    GetAreaTerminalByGameplayId(e)
    {

        return AreaTerminalById_1.configAreaTerminalById.GetConfig(e)
    }
    GetAreaTerminalByCountryId(e)
    {

        return AreaTerminalByCountry_1.configAreaTerminalByCountry.GetConfigList(e) ?? []
    }
    GetAllAreaTerminal()
    {

        return AreaTerminalAll_1.configAreaTerminalAll.GetConfigList() ?? []
    }
    GetAreaTerminalGroup(e)
    {

        return AreaTerminalGroupById_1.configAreaTerminalGroupById.GetConfig(e)
    }
    GetAllAreaMapGroup()
    {

        return AreaMapGroupAll_1.configAreaMapGroupAll.GetConfigList() ?? []
    }
    GetAreaMapGroup(e)
    {

        return AreaMapGroupById_1.configAreaMapGroupById.GetConfig(e)
    }
}
exports.RegionalTerminalConfig = RegionalTerminalConfig;
//# sourceMappingURL=RegionalTerminalConfig.js.map
