"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotVersionCheck = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    RedDotBase_1 = require("../RedDotBase");
class RedDotVersionCheck extends RedDotBase_1.RedDotBase {
    OnGetParentName() {
        return "FunctionSetting"
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.WorldDone, EventDefine_1.EEventName.VersionCheckRefresh]
    }
    OnCheck() {
        var e = UE.KuroLauncherLibrary.GetAppVersion();
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .VersionRedDotMap) !== e && ControllerHolder_1.ControllerHolder.ParallelPackageController
            .CheckParallelPackageWithCache()
    }
}
exports.RedDotVersionCheck = RedDotVersionCheck;
//# sourceMappingURL=RedDotVersionCheck.js.map
