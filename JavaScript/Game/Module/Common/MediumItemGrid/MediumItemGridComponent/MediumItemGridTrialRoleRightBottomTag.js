"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MediumItemGridTrialRoleRightBottomTag = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
RoleUtils_1 = require("../../../RoleUi/RoleUtils");
MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridTrialRoleRightBottomTag extends MediumItemGridComponent_1.MediumItemGridComponent
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite]]
    }
    GetResourceId()
    {

        return "UiItem_TagRoleTrial"
    }
    OnRefresh(e)
    {

        if (e.IsTrialRole && e.TrialRoleId)
        {

            e = RoleUtils_1.RoleUtils.GetTrailRoleLabelIconById(e.TrialRoleId);
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
            const i = this.GetSprite(0);
            i.SetUIActive(!1);
            this.SetSpriteByPath(e, i, !1, void 0, () =>
            {

                i?.SetUIActive(!0)
            });
            this.SetActive(!0)
        }
        else this.SetActive(!1)
    }
}
exports.MediumItemGridTrialRoleRightBottomTag = MediumItemGridTrialRoleRightBottomTag;
//# sourceMappingURL=MediumItemGridTrialRoleRightBottomTag.js.map
