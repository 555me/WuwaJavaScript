"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueCardComponentRoleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SurvivorsRogueCardAttributeItem_1 = require("./SurvivorsRogueCardAttributeItem"),
    SurvivorsRogueCardComponent_1 = require("./SurvivorsRogueCardComponent");
class SurvivorsRogueCardComponentRoleItem extends SurvivorsRogueCardComponent_1.SurvivorsRogueCardComponent {
    constructor() {
        super(...arguments), this.iEd = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.iEd = new SurvivorsRogueCardAttributeItem_1.SurvivorsRogueCardAttributeItem, await this.iEd
            .CreateByActorAsync(this.GetItem(1)
                .GetOwner()), this.iEd.SetIsUp(!1), this.GetTexture(0)
            .SetUIActive(!1)
    }
    OnGetResourceId() {
        return "UiItem_SurvivorsCardRole"
    }
    GetLayoutLevel() {
        return 0
    }
    OnRefresh(e, r) {
        var t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(e);
        (t = t && ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t.TrialRoleId)
            ?.GetRoleConfig()) ? (this.SetRoleIcon(t.RoleHeadIconCircle, this.GetTexture(0), e), this
            .GetTexture(0)
            .SetUIActive(!0), r && (t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetPropertyConfig(r),
                this.iEd.SetTextureIcon(t?.Icon)), this.iEd.SetActive(void 0 !== r), this.SetActive(!0)) : this
            .SetActive(!1)
    }
}
exports.SurvivorsRogueCardComponentRoleItem = SurvivorsRogueCardComponentRoleItem;
//# sourceMappingURL=SurvivorsRogueCardComponentRoleItem.js.map
