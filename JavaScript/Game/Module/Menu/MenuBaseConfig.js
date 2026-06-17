"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MenuBaseConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    AxisRevertByRevertType_1 = require("../../../Core/Define/ConfigQuery/AxisRevertByRevertType"),
    KeyExclusiveTypeById_1 = require("../../../Core/Define/ConfigQuery/KeyExclusiveTypeById"),
    KeySettingByTypeIdAndInputControllerType_1 = require(
        "../../../Core/Define/ConfigQuery/KeySettingByTypeIdAndInputControllerType"),
    KeySettingByTypeIdAndInputControllerTypeExclusive_1 = require(
        "../../../Core/Define/ConfigQuery/KeySettingByTypeIdAndInputControllerTypeExclusive"),
    KeyTypeAll_1 = require("../../../Core/Define/ConfigQuery/KeyTypeAll"),
    MainTypeAll_1 = require("../../../Core/Define/ConfigQuery/MainTypeAll"),
    MainTypeById_1 = require("../../../Core/Define/ConfigQuery/MainTypeById"),
    MenuConfigAll_1 = require("../../../Core/Define/ConfigQuery/MenuConfigAll"),
    MenuConfigByFunctionId_1 = require("../../../Core/Define/ConfigQuery/MenuConfigByFunctionId"),
    MenuDetailPopById_1 = require("../../../Core/Define/ConfigQuery/MenuDetailPopById"),
    MenuDetailPopItemById_1 = require("../../../Core/Define/ConfigQuery/MenuDetailPopItemById"),
    RoleVoiceLanguageByLanguageId_1 = require("../../../Core/Define/ConfigQuery/RoleVoiceLanguageByLanguageId"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class MenuBaseConfig extends ConfigBase_1.ConfigBase {
    GetMenuBaseConfig() {
        var e = MenuConfigAll_1.configMenuConfigAll.GetConfigList();
        if (e && 0 < e.length) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Menu", 64, "没有基础配置文件，请检查配置表是否缺失")
    }
    GetMainConfig() {
        var e = MainTypeAll_1.configMainTypeAll.GetConfigList();
        if (e && 0 < e.length) {
            var n = new Map;
            for (const i of e) n.set(i.Id, i);
            return n
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Menu", 64, "没有对应的主类型基础配置，请检查配置表是否缺失")
    }
    GetMainTypeConfigById(e) {
        return MainTypeById_1.configMainTypeById.GetConfig(e)
    }
    GetMenuConfigByFunctionId(e) {
        return MenuConfigByFunctionId_1.configMenuConfigByFunctionId.GetConfig(e)
    }
    GetMenuConfigListByFunctionId(e) {
        return MenuConfigByFunctionId_1.configMenuConfigByFunctionId.GetConfigList(e)
    }
    GetAllKeyTypeConfig() {
        return KeyTypeAll_1.configKeyTypeAll.GetConfigList()
    }
    GetKeySettingConfigListByTypeIdAndInputControllerType(e, n) {
        return KeySettingByTypeIdAndInputControllerType_1.configKeySettingByTypeIdAndInputControllerType
            .GetConfigList(e, n)
    }
    GetAxisRevertConfigListByRevertType(e) {
        return AxisRevertByRevertType_1.configAxisRevertByRevertType.GetConfigList(e)
    }
    GetExclusiveKeySettingConfigByTypeIdAndInputControllerType(e, n, i) {
        return KeySettingByTypeIdAndInputControllerTypeExclusive_1
            .configKeySettingByTypeIdAndInputControllerTypeExclusive.GetConfigList(e, n, i)
    }
    GetExclusiveTypeConfigById(e) {
        return KeyExclusiveTypeById_1.configKeyExclusiveTypeById.GetConfig(e)
    }
    GetMenuDetailPopConfigById(e) {
        return MenuDetailPopById_1.configMenuDetailPopById.GetConfig(e)
    }
    GetMenuDetailPopItemConfigById(e) {
        return MenuDetailPopItemById_1.configMenuDetailPopItemById.GetConfig(e)
    }
    GetRoleLangCustomConfigById(e) {
        return RoleVoiceLanguageByLanguageId_1.configRoleVoiceLanguageByLanguageId.GetConfig(e)
    }
}
exports.MenuBaseConfig = MenuBaseConfig;
//# sourceMappingURL=MenuBaseConfig.js.map
