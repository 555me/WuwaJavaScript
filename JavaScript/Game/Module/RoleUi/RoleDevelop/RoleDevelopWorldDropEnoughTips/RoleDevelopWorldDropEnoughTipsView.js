"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopWorldDropEnoughTipsView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    RoleDevelopWorldDropEnoughTipsController_1 = require("./RoleDevelopWorldDropEnoughTipsController");
class RoleDevelopWorldDropEnoughTipsView extends UiTickViewBase_1.UiTickViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    OnStart() {
        this.bl()
    }
    OnAfterDestroy() {
        RoleDevelopWorldDropEnoughTipsController_1.RoleDevelopWorldDropEnoughTipsController.TryShowNext()
    }
    bl() {
        var e = RoleDevelopWorldDropEnoughTipsController_1.RoleDevelopWorldDropEnoughTipsController
            .GetCurrentDisplayItemId();
        void 0 !== e && (e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e)) && this
            .SetTextureByPath(e.Icon, this.GetTexture(0))
    }
    OnAfterPlayStartSequence() {
        this.ZMa()
            .finally(() => {
                this.CloseMe()
            })
    }
    async ZMa() {
        var e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig()
            ?.PopTipsTime ?? 2e3;
        await TimerSystem_1.TimerSystem.Wait(e)
    }
}
exports.RoleDevelopWorldDropEnoughTipsView = RoleDevelopWorldDropEnoughTipsView;
//# sourceMappingURL=RoleDevelopWorldDropEnoughTipsView.js.map
