"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeamRoleSelectSkillBranchItem = void 0;
const UE = require("ue"),
    CommonRoleSkillBranchSwitchItem_1 = require("../RoleUi/RoleSkill/CommonRoleSkillBranchSwitchItem");
class TeamRoleSelectSkillBranchItem extends CommonRoleSkillBranchSwitchItem_1.CommonRoleSkillBranchSwitchItem {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnToggleStateChange]
        ]
    }
    GetBranchToggle() {
        return this.GetExtendToggle(0)
    }
    CollectBranchItems() {
        var e = [];
        return e.push(new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(2), e => {
            this.GetItem(3)
                .SetUIActive(e)
        })), e.push(new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(4),
        e => {
            this.GetItem(5)
                .SetUIActive(e), this.rBC(e)
        })), e
    }
    rBC(e) {
        var t = this.GetItem(1),
            e = UE.Rotator.MakeFromEuler(new UE.Vector(0, e ? 180 : 0, 0));
        t.SetUIRelativeRotation(e)
    }
}
exports.TeamRoleSelectSkillBranchItem = TeamRoleSelectSkillBranchItem;
//# sourceMappingURL=TeamRoleSelectSkillBranchItem.js.map
