"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridElementComponent = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridElementComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    GetResourceId() {
        return "UiItem_ItemElement"
    }
    OnRefresh(e) {
        var t, n;
        void 0 === e || !(e = ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(e)) || "" === (t = e
            .Icon5) || 0 === t.length ? this.SetActive(!1) : (n = this.GetTexture(0), this
            .SetTextureShowUntilLoaded(t, n), n.SetColor(UE.Color.FromHex(e.ElementColor)), this.SetActive(!
                0))
    }
}
exports.MediumItemGridElementComponent = MediumItemGridElementComponent;
//# sourceMappingURL=MediumItemGridElementComponent.js.map
