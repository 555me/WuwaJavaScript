"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoSetupBase = void 0;
const LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class FightPhotoSetupBase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SetupConfig = void 0
    }
    Initialize(e) {
        this.SetupConfig = ConfigManager_1.ConfigManager.PhotographConfig.GetFightPhotoSetupConfigById(e), this
            .Refresh()
    }
    OnSetupValueChange(e) {
        var o;
        ControllerHolder_1.ControllerHolder.PhotographController.SetFightPhotographSetupOption(this.SetupConfig
            .Id, e), this.SetupConfig.IsLocalStorage && ((o = LocalStorage_1.LocalStorage.GetGlobal(
                LocalStorageDefine_1.ELocalStorageGlobalKey.FightPhotographSetupOption) ?? new Map)
            .set(this.SetupConfig.Id, e), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1
                .ELocalStorageGlobalKey.FightPhotographSetupOption, o))
    }
}
exports.FightPhotoSetupBase = FightPhotoSetupBase;
//# sourceMappingURL=FightPhotoSetupBase.js.map
