"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationRoleDragAvatarItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
FormationRoleDragItem_1 = require("./FormationRoleDragItem");
EXCHANGE_STATE_ALPHA = .7;
class FormationRoleDragAvatarItem extends FormationRoleDragItem_1.FormationRoleDragItem
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem]]
    }
    RefreshRoleIcon(t, e)
    {
        t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
        t && (e = ((e ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e) : void 0) || t).RoleHeadIconCircle; this.GetItem(1).SetUIActive(!0); this.SetTextureByPath(e; this.GetTexture(2)))
    }
    SetHeadVisible(t)
    {
        this.GetItem(1).SetUIActive(t)
    }
    SetLockState(t)
    {
        this.GetItem(5).SetUIActive(t);
        this.GetTexture(2).SetUIActive(!t)
    }
    SetBgLightState(t)
    {
        this.GetItem(3).SetUIActive(t)
    }
    SetBgVisible(t)
    {
        this.GetItem(7).SetUIActive(t)
    }
    SetExchangeState(t)
    {
        this.GetItem(4).SetUIActive(t);
        this.SetBgLightState(t);
        this.GetItem(0).SetAlpha(t ? EXCHANGE_STATE_ALPHA : 1)
    }
    SetDraggingState(t)
    {
        this.GetItem(6).SetUIActive(t)
    }
    ResetStates()
    {
        this.SetLockState(!1);
        this.SetExchangeState(!1);
        this.SetDraggingState(!1)
    }
}
exports.FormationRoleDragAvatarItem = FormationRoleDragAvatarItem;
//# sourceMappingURL=FormationRoleDragAvatarItem.js.map
