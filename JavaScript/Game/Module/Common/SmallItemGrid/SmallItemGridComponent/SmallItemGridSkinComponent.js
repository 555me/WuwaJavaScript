"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SmallItemGridSkinComponent = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SmallItemGridComponent_1 = require("./SmallItemGridComponent");
class SmallItemGridSkinComponent extends SmallItemGridComponent_1.SmallItemGridComponent {
    GetResourceId() {
        return "UiItem_ItemBSkin"
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIText]
        ]
    }
    OnRefresh(e) {
        this.SetActive(!0), this.Aqe(e), this.mFe(e), this.mbl(e), this.dbl(e)
    }
    Aqe(e) {
        var e = this.QSl(e);
        StringUtils_1.StringUtils.IsEmpty(e) ? this.GetTexture(1)
            .SetUIActive(!1) : (this.GetTexture(1)
                .SetUIActive(!0), e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), this
                .SetTextureByPath(e, this.GetTexture(1)))
    }
    mFe(e) {
        e = this.s5l(e);
        this.SetSpriteByPath(e, this.GetSprite(0), !1)
    }
    s5l(e) {
        let t = e.QualityId;
        if (!t) {
            e = e.SkinId, e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
            if (void 0 === e) return "";
            t = e.QualityId
        }
        return ConfigManager_1.ConfigManager.CommonConfig.GetItemQualityById(t)
            .SkinItemBg
    }
    QSl(e) {
        var t, e = e.SkinId;
        return e ? 10 === (t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e)) ?
            "T_IconFilterSkin3" : 11 === t ? 0 < ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(e)
            .GetSuitWeaponSkinId() ? "T_IconFilterSkin1" : "T_IconFilterSkin2" : 14 === t ? (e = ConfigManager_1
                .ConfigManager.SkinConfig.GetFlySkinConfig(e), ConfigManager_1.ConfigManager.SkinConfig
                .GetFlySkinBottomIconResourceId(e.SkinType)) : 18 === t ? "T_IconFilterSkin6" : 28 === t ?
            "T_IconFilterSkin7" : "" : ""
    }
    mbl(t) {
        var t = t.SkinId;
        if (t) {
            let e = !1;
            11 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(t) && 0 <
                ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(t)
                .GetSuitWeaponSkinId() && (e = !0), this.GetItem(2)
                .SetUIActive(e), e && (t = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(t)
                    .GetPayShopPreviewBuyRoleSuitWeaponTexturePath(), this.SetTextureByPath(t, this.GetTexture(
                        3)))
        } else this.GetItem(2)
            .SetUIActive(!1)
    }
    dbl(e) {
        var e = e.BottomText,
            t = !StringUtils_1.StringUtils.IsEmpty(e);
        this.GetItem(4)
            .SetUIActive(t), t && this.GetText(5)
            .SetText(e)
    }
    GetLayoutLevel() {
        return 1
    }
}
exports.SmallItemGridSkinComponent = SmallItemGridSkinComponent;
//# sourceMappingURL=SmallItemGridSkinComponent.js.map
