"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationRoleDragItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class FormationRoleDragItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [2, UE.SpineSkeletonAnimationComponent],
            [3, UE.UIItem]
        ]
    }
    RefreshRoleIcon(e, a) {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e), a = a ? ConfigManager_1.ConfigManager
            .SkinConfig.GetRoleSkinConfig(a) : void 0;
        if (e) {
            const n = this.GetItem(3),
                o = this.GetSpine(2);
            var i = (a || e)
                .FormationSpineAtlas,
                e = (a || e)
                .FormationSpineSkeletonData;
            const r = a ? a.SpineParam : [0, 0, 1];
            this.SetSpineAssetByPath(i, e, o)
                .then(() => {
                    n.SetAlpha(1), o.SetAnimation(0, "idle", !0), n.SetAnchorOffsetX(r[0]), n
                        .SetAnchorOffsetY(r[1]), n.SetUIItemScale(new UE.Vector(r[2], r[2], r[2]))
                })
        }
    }
}
exports.FormationRoleDragItem = FormationRoleDragItem;
//# sourceMappingURL=FormationRoleDragItem.js.map
