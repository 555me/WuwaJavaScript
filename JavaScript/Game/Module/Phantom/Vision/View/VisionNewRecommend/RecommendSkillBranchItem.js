"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecommendSkillBranchItem = void 0;
const UE = require("ue");
CommonRoleSkillBranchSwitchItem_1 = require("../../../../RoleUi/RoleSkill/CommonRoleSkillBranchSwitchItem");
class RecommendSkillBranchItem extends CommonRoleSkillBranchSwitchItem_1.CommonRoleSkillBranchSwitchItem
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UISprite], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UIItem]]
    }
    CollectBranchItems()
    {
        return [new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(1); e =>
        {
            this.GetItem(2).SetUIActive(e);
            this.uBC(e)
        }), new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(3); e =>
        {
            this.GetItem(4).SetUIActive(e)
        })]
    }
    GetBranchToggle()
    {}
    uBC(e)
    {
        e = UE.Rotator.MakeFromEuler(new UE.Vector(0, e ? 0 : 180, 0));
        this.GetItem(0).SetUIRelativeRotation(e)
    }
}
exports.RecommendSkillBranchItem = RecommendSkillBranchItem;
//# sourceMappingURL=RecommendSkillBranchItem.js.map
