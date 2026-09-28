"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrialExtension = void 0;
const RoleUtils_1 = require("../../../RoleUi/RoleUtils");
RoleTrialLabelItem_1 = require("../../../RoleUi/View/RoleTrialLabelItem");
class TrialExtension
{
    constructor()
    {
        this.UOf = void 0
    }
    async OnAttach(e, i)
    {
        e = e.GetTrialRoleItemOwner();
        void 0 !== e && (this.UOf = new RoleTrialLabelItem_1.RoleTrialLabelItem, await this.UOf.CreateThenShowByActorAsync(e); this.UOf.SetActive(!1))
    }
    OnDetach()
    {
        this.UOf = void 0
    }
    OnRefresh(e)
    {
        void 0 !== this.UOf && (e = e.ConfigId, !RoleUtils_1.RoleUtils.IsTrialRole(e) || 0 === RoleUtils_1.RoleUtils.GetTrialRoleType(e) ? this.UOf.SetUiActive(!1) : (this.UOf.SetUiActive(!0); this.UOf.Refresh(e)))
    }
}
exports.TrialExtension = TrialExtension;
//# sourceMappingURL=TrialExtension.js.map
