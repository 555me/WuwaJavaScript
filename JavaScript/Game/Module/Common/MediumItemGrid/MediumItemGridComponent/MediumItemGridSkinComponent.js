"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridSkinComponent = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridSkinComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    GetResourceId() {
        return "UiItem_ItemASkin"
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    OnRefresh(e) {
        this.SetActive(!0);
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.QSl(e));
        this.SetTextureByPath(e, this.GetTexture(0))
    }
    QSl(e) {
        var n = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e);
        return 10 === n ? "T_IconFilterSkin3" : 11 === n ? 0 < ModelManager_1.ModelManager.RoleSkinModel
            .GetRoleSkinData(e)
            .GetSuitWeaponSkinId() ? "T_IconFilterSkin1" : "T_IconFilterSkin2" : 14 === n ? (e = ConfigManager_1
                .ConfigManager.SkinConfig.GetFlySkinConfig(e), ConfigManager_1.ConfigManager.SkinConfig
                .GetFlySkinBottomIconResourceId(e.SkinType)) : 18 === n ? "T_IconFilterSkin6" : 28 === n ?
            "T_IconFilterSkin7" : ""
    }
    GetLayoutLevel() {
        return 1
    }
}
exports.MediumItemGridSkinComponent = MediumItemGridSkinComponent;
//# sourceMappingURL=MediumItemGridSkinComponent.js.map
