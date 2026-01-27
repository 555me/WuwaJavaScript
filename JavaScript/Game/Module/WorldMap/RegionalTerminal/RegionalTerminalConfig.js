"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalConfig = void 0;
const AreaTerminalAll_1 = require("../../../../Core/Define/ConfigQuery/AreaTerminalAll"),
    AreaTerminalByCountry_1 = require("../../../../Core/Define/ConfigQuery/AreaTerminalByCountry"),
    AreaTerminalById_1 = require("../../../../Core/Define/ConfigQuery/AreaTerminalById"),
    AreaTerminalGroupById_1 = require("../../../../Core/Define/ConfigQuery/AreaTerminalGroupById"),
    ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class RegionalTerminalConfig extends ConfigBase_1.ConfigBase {
    GetAreaTerminalByGameplayId(e) {
        return AreaTerminalById_1.configAreaTerminalById.GetConfig(e)
    }
    GetAreaTerminalByCountryId(e) {
        return AreaTerminalByCountry_1.configAreaTerminalByCountry.GetConfigList(e) ?? []
    }
    GetAllAreaTerminal() {
        return AreaTerminalAll_1.configAreaTerminalAll.GetConfigList() ?? []
    }
    GetAreaTerminalGroup(e) {
        return AreaTerminalGroupById_1.configAreaTerminalGroupById.GetConfig(e)
    }
}
exports.RegionalTerminalConfig = RegionalTerminalConfig;
//# sourceMappingURL=RegionalTerminalConfig.js.map