"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CORE_SKILL_SHOW_TAG_RESOURCE_ID = exports.RECOMMEND_SKILL_SHOW_TAG_RESOURCE_ID = exports.RoleSkillTreeInfoViewData = void 0;
const UiPopViewData_1 = require("../../../Ui/Define/UiPopViewData");
class RoleSkillTreeInfoViewData extends UiPopViewData_1.UiPopViewData
{

    constructor()
    {

        super(...arguments);
        this.RoleId = 0;
        this.SkillNodeId = 0;
        this.RoleViewAgent = void 0
    }
}
exports.RoleSkillTreeInfoViewData = RoleSkillTreeInfoViewData;
exports.RECOMMEND_SKILL_SHOW_TAG_RESOURCE_ID = "T_RoleDevelopRecommendA";
exports.CORE_SKILL_SHOW_TAG_RESOURCE_ID = "T_RoleDevelopRecommend";
//# sourceMappingURL=RoleSkillDefine.js.map
