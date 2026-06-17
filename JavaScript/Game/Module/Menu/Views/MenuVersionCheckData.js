"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MenuVersionCheckData = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    MenuData_1 = require("../MenuData");
class MenuVersionCheckData extends MenuData_1.MenuData {
    constructor(e) {
        super(e)
    }
    get FunctionName() {
        return "CurrentVersion"
    }
    get ButtonTextId() {
        return ControllerHolder_1.ControllerHolder.ParallelPackageController.CheckParallelPackage() ?
            "NewVersionTip02" : "NewVersionTip01"
    }
    get CustomTitleArgs() {
        return [UE.KuroLauncherLibrary.GetAppVersion()]
    }
    get EnableRedDot() {
        return ControllerHolder_1.ControllerHolder.ParallelPackageController.CheckParallelPackage()
    }
    OnRefresh() {
        this.JKd()
    }
    JKd() {
        (ModelManager_1.ModelManager.RedDotModel?.GetRedDot("RedDotVersionCheck"))
        ?.IsRedDotActive() && (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .VersionRedDotMap, UE.KuroLauncherLibrary.GetAppVersion()), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.VersionCheckRefresh))
    }
    GetButtonEnable() {
        return ControllerHolder_1.ControllerHolder.ParallelPackageController.CheckParallelPackage()
    }
}
exports.MenuVersionCheckData = MenuVersionCheckData;
//# sourceMappingURL=MenuVersionCheckData.js.map
