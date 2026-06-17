"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballItemGridRoleBdComponent = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase"),
    PinballItemGridComponentBase_1 = require("./PinballItemGridComponentBase");
class PinballItemGridRoleBdComponent extends PinballItemGridComponentBase_1.PinballItemGridComponentBase {
    constructor() {
        super(...arguments), this.w6C = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.w6C = new BdComponent, await this.w6C.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    OnGetResourceId() {
        return "UiItem_ItemBaseType"
    }
    OnRefresh(e) {
        e <= 0 ? this.SetActive(!1) : (this.SetActive(!0), this.w6C?.RefreshItem(e))
    }
}
exports.PinballItemGridRoleBdComponent = PinballItemGridRoleBdComponent;
class BdComponent extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    RefreshItem(e) {
        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballBdConfigById(e);
        e && (this.SetTextureByPath(e.Icon, this.GetTexture(1)), this.GetSprite(0)
            .SetColor(UE.Color.FromHex(e.BgColor)))
    }
}
//# sourceMappingURL=PinballItemGridRoleBdComponent.js.map
