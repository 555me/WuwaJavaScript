"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridRoleHeadComponent = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridRoleHeadComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UISprite]
        ]
    }
    GetResourceId() {
        return "UiItem_ItemRole"
    }
    OnRefresh(e) {
        const t = this.GetTexture(0);
        var i, o;
        e.RoleIconPath ? (t.SetUIActive(!1), this.SetTextureByPath(e.RoleIconPath, t, void 0, () => {
                t.SetUIActive(!0)
            }), this.GetSprite(1)
            .SetUIActive(e.IsLightVisible ?? !1), this.SetActive(!0)) : (i = e.RoleConfigId) && (i =
            ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i)) && (i = i.GetRoleSkinId(), o =
            ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i)
            ?.Card) ? (t.SetUIActive(!1), this.SetRoleSkinIcon(o, t, i, void 0, () => {
                t.SetUIActive(!0)
            }), this.GetSprite(1)
            .SetUIActive(e.IsLightVisible ?? !1), this.SetActive(!0)) : this.SetActive(!1)
    }
}
exports.MediumItemGridRoleHeadComponent = MediumItemGridRoleHeadComponent;
//# sourceMappingURL=MediumItemGridRoleHeadComponent.js.map
