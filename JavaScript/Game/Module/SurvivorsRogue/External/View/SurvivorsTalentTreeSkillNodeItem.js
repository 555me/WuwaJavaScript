"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsTalentTreeSkillNodeItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class SurvivorsTalentTreeSkillNodeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.cVd = void 0, this.OnClickToggleBack = void 0, this.kqe = () => {
            this.OnClickToggleBack?.(this.cVd, this.GetExtendToggle(6))
        }
    }
    get Node() {
        return this.cVd
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [6, this.kqe]
        ]
    }
    async RefreshNodeAsyncByData(e) {
        var s, i, t, a, r;
        e && (this.cVd = e, s = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetTalentTreeNode(e.NodeId),
            i = 1 === (t = e.Status), t = 0 === t, a = (r = ModelManager_1.ModelManager.SurvivorsRogueModel
                .ActivityData)
            .IsEnoughUpgradeNode(e), r = r.IsPreNodeUpgraded(e), e = [this.SetSpriteAsync(s.Icon, this
                .GetSprite(1), !1), this.SetSpriteAsync(s.Icon, this.GetSprite(3), !1)], await Promise.all(
                e), this.GetItem(0)
            .SetUIActive(i), this.GetItem(2)
            .SetUIActive(!i), this.GetItem(5)
            .SetUIActive(t && a && r))
    }
    async RefreshNodeAsync() {
        await this.RefreshNodeAsyncByData(this.cVd)
    }
    SelectNode() {
        this.kqe()
    }
}
exports.SurvivorsTalentTreeSkillNodeItem = SurvivorsTalentTreeSkillNodeItem;
//# sourceMappingURL=SurvivorsTalentTreeSkillNodeItem.js.map
