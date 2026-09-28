"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationRoleDragItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
defaultSpineParam = [0, 0, 1];
class FormationRoleDragItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[2, UE.SpineSkeletonAnimationComponent], [3, UE.UIItem]]
    }
    RefreshRoleIcon(e, a)
    {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        if (e)
        {
            var a = a ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(a) : void 0;
            i = (a || e).FormationSpineAtlas;
            e = (a || e).FormationSpineSkeletonData;
            const [n, r, o] = a?.SpineParam ?? defaultSpineParam;
            s = this.GetItem(3);
            t = this.GetSpine(2);
            this.SetSpineAssetByPath(i, e, t).then(() =>
            {
                s.SetAlpha(1);
                t.SetAnimation(0, "idle", !0);
                s.SetAnchorOffsetX(n);
                s.SetAnchorOffsetY(r);
                s.SetUIItemScale(new UE.Vector(o, o, o))
            })
        }
    }
}
exports.FormationRoleDragItem = FormationRoleDragItem;
//# sourceMappingURL=FormationRoleDragItem.js.map
