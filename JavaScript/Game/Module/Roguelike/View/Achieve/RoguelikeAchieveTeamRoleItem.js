"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeAchieveTeamRoleItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class RoguelikeAchieveTeamRoleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UITexture]
        ]
    }
    OnStart() {
        this.U$l(!0)
    }
    Refresh(e, t) {
        var s;
        !(t < 0) && !((e = e?.RoleIds.at(t) ?? 0) <= 0) && (s = (e = (t = ModelManager_1.ModelManager
                    .RoguelikeModel.GetRoguelikeRoleData(e))
                ?.GetRoleConfig())
            ?.RoleHeadIconCircle, t) && e && s ? (e = t.GetRoleSkinId(), this.SetRoleSkinIcon(s, this
            .GetTexture(2), e), this.U$l(!1)) : this.U$l(!0)
    }
    U$l(e) {
        this.GetItem(1)
            .SetUIActive(e), this.GetTexture(2)
            .SetUIActive(!e)
    }
}
exports.RoguelikeAchieveTeamRoleItem = RoguelikeAchieveTeamRoleItem;
//# sourceMappingURL=RoguelikeAchieveTeamRoleItem.js.map
