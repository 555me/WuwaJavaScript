"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationRoleDragAvatarItem = exports.FORMATION_ROLE_DRAG_AVATAR_PREFAB_PATH = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
FormationRoleDragItem_1 = require("./FormationRoleDragItem");
EXCHANGE_STATE_ALPHA = (exports.FORMATION_ROLE_DRAG_AVATAR_PREFAB_PATH = "/Game/Aki/UI/UIResources/UiTeam/Prefabs/UiItem_TeamRoleSlotC.UiItem_TeamRoleSlotC", .7);
class FormationRoleDragAvatarItem extends FormationRoleDragItem_1.FormationRoleDragItem
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem]]
    }
    RefreshRoleIcon(e, t)
    {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        e && (t = ((t ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t) : void 0) || e).RoleHeadIconCircle; this.GetItem(1).SetUIActive(!0); this.SetTextureByPath(t; this.GetTexture(2)))
    }
    SetHeadVisible(e)
    {
        this.GetItem(1).SetUIActive(e)
    }
    SetLockState(e)
    {
        this.GetItem(5).SetUIActive(e);
        this.GetTexture(2).SetUIActive(!e)
    }
    SetBgLightState(e)
    {
        this.GetItem(3).SetUIActive(e)
    }
    SetBgVisible(e)
    {
        this.GetItem(7).SetUIActive(e)
    }
    SetExchangeState(e)
    {
        this.GetItem(4).SetUIActive(e);
        this.SetBgLightState(e);
        this.GetItem(0).SetAlpha(e ? EXCHANGE_STATE_ALPHA : 1)
    }
    SetDraggingState(e)
    {
        this.GetItem(6).SetUIActive(e)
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
