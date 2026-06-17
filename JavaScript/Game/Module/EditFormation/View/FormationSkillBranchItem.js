"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationSkillBranchItem = void 0;
const UE = require("ue"),
    CommonRoleSkillBranchSwitchItem_1 = require("../../RoleUi/RoleSkill/CommonRoleSkillBranchSwitchItem");
class FormationSkillBranchItem extends CommonRoleSkillBranchSwitchItem_1.CommonRoleSkillBranchSwitchItem {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnToggleStateChange]
        ]
    }
    GetBranchToggle() {
        return this.GetExtendToggle(0)
    }
    CollectBranchItems() {
        var e = [];
        return e.push(new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(3), e => {
            this.GetItem(4)
                .SetUIActive(e), this.GetSprite(1)
                .SetUIActive(e)
        })), e.push(new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(5),
        e => {
            this.GetItem(6)
                .SetUIActive(e), this.GetSprite(2)
                .SetUIActive(e)
        })), e
    }
}
exports.FormationSkillBranchItem = FormationSkillBranchItem;
//# sourceMappingURL=FormationSkillBranchItem.js.map
