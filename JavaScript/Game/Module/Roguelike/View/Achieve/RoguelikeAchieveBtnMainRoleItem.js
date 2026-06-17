"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeAchieveBtnMainRoleItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class RoguelikeAchieveBtnMainRoleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture]
        ]
    }
    OnStart() {
        this.U$l(!0)
    }
    Refresh(e) {
        var t, i, e = e?.RoleIds.at(0) ?? 0;
        !(e <= 0) && (t = (i = (e = ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeRoleData(e))
                ?.GetRoleConfig())
            ?.RoleHeadIconCircle, e) && i && t ? (i = e.GetRoleSkinId(), this.SetRoleSkinIcon(t, this
            .GetTexture(2), i), this.U$l(!1)) : this.U$l(!0)
    }
    U$l(e) {
        this.GetItem(1)
            .SetUIActive(e), this.GetTexture(2)
            .SetUIActive(!e)
    }
}
exports.RoguelikeAchieveBtnMainRoleItem = RoguelikeAchieveBtnMainRoleItem;
//# sourceMappingURL=RoguelikeAchieveBtnMainRoleItem.js.map
