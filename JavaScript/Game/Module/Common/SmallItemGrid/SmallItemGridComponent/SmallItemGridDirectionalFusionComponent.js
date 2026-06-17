"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SmallItemGridDirectionalFusionComponent = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    SmallItemGridComponent_1 = require("./SmallItemGridComponent");
class SmallItemGridDirectionalFusionComponent extends SmallItemGridComponent_1.SmallItemGridComponent {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    GetResourceId() {
        return "UiItem_ItemIconTag"
    }
    OnRefresh(e) {
        var t;
        void 0 === e || e < 0 ? this.SetActive(!1) : (t = this.GetTexture(0), e ? !(e = ConfigManager_1
            .ConfigManager.PhantomBattleConfig.GetFetterGroupById(e)) || "" === (e = e
            .FetterElementPath) || 0 === e.length ? this.SetActive(!1) : (this.SetTextureByPath(e, t),
            this.SetActive(!0)) : (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
            "T_IconElementAttriNone"), this.SetTextureByPath(e, t), this.SetActive(!0)))
    }
}
exports.SmallItemGridDirectionalFusionComponent = SmallItemGridDirectionalFusionComponent;
//# sourceMappingURL=SmallItemGridDirectionalFusionComponent.js.map
