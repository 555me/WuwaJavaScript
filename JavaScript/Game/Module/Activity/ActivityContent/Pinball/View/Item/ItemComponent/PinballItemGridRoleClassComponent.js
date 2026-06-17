"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballItemGridRoleClassComponent = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase"),
    PinballItemGridComponentBase_1 = require("./PinballItemGridComponentBase");
class PinballItemGridRoleClassComponent extends PinballItemGridComponentBase_1.PinballItemGridComponentBase {
    constructor() {
        super(...arguments), this.rcp = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.rcp = new ClassComponent, await this.rcp.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    OnGetResourceId() {
        return "UiItem_ItemBaseRoleJob"
    }
    OnRefresh(e) {
        e <= 0 ? this.SetActive(!1) : (this.SetActive(!0), this.rcp?.RefreshItem(e))
    }
}
exports.PinballItemGridRoleClassComponent = PinballItemGridRoleClassComponent;
class ClassComponent extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture]
        ]
    }
    RefreshItem(e) {
        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballClassConfigById(e);
        e && (this.SetTextureByPath(e.Icon, this.GetTexture(1)), this.GetItem(0)
            .SetColor(UE.Color.FromHex(e.BgColor)))
    }
}
//# sourceMappingURL=PinballItemGridRoleClassComponent.js.map
