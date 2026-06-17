"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueRoleInfoItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    SurvivorsRogueUiDefine_1 = require("../../../SurvivorsRogueUiDefine");
class SurvivorsRogueRoleInfoItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    OnStart() {}
    Refresh(e, i) {
        var r, e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(e);
        e && (r = (e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e.TrialRoleId))
            ?.GetRoleConfig()) && (this.SetTextureShowUntilLoaded(r.FormationRoleCard, this.GetTexture(0)),
            this.GetText(1)
            .SetText(e.GetName()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                SurvivorsRogueUiDefine_1.SURVIVORS_LV_KEY, i), this.GetText(2)
            .SetUIActive(!0))
    }
}
exports.SurvivorsRogueRoleInfoItem = SurvivorsRogueRoleInfoItem;
//# sourceMappingURL=SurvivorsRogueRoleInfoItem.js.map
