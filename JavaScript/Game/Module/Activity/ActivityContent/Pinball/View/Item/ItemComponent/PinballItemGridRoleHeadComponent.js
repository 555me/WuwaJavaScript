"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballItemGridRoleHeadComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../../../Manager/ConfigManager"),
    PinballItemGridComponentBase_1 = require("./PinballItemGridComponentBase");
class PinballItemGridRoleHeadComponent extends PinballItemGridComponentBase_1.PinballItemGridComponentBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    OnGetResourceId() {
        return "UiItem_ItemBaseRole"
    }
    OnRefresh(e) {
        var o;
        0 === e ? this.SetActive(!1) : (o = ConfigManager_1.ConfigManager.PinballConfig
            ?.GetPinballRoleConfigById(e)) ? (this.SetActive(!0), this.TrySetTextureByPath(o.SmallIcon, this
            .GetTexture(0))) : (Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87,
            "星弹奇游角色配置不存在", ["roleId", e]), this.SetActive(!1))
    }
}
exports.PinballItemGridRoleHeadComponent = PinballItemGridRoleHeadComponent;
//# sourceMappingURL=PinballItemGridRoleHeadComponent.js.map
