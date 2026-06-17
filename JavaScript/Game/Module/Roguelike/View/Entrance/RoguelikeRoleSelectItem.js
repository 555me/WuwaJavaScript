"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeRoleSelectItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class RoguelikeRoleSelectItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickRoleCallback = void 0, this.Index = 0, this.Ath = () => {
            this.OnClickRoleCallback?.(this.Index)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Ath]
        ]
    }
    Refresh(e) {
        var s = 0 === e;
        this.GetTexture(2)
            .SetUIActive(!s), this.GetItem(1)
            .SetUIActive(!s), this.GetItem(3)
            .SetUIActive(s), s || (s = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e)) && (e = s
                .GetRoleConfig()
                ?.RoleHeadIconCircle, s = s.GetRoleSkinId(), this.SetRoleSkinIcon(e, this.GetTexture(2), s))
    }
    ShowNewUnlockRole(e) {
        this.GetItem(4)
            .SetUIActive(e)
    }
}
exports.RoguelikeRoleSelectItem = RoguelikeRoleSelectItem;
//# sourceMappingURL=RoguelikeRoleSelectItem.js.map
