"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpPreviewRole37SubView = void 0;
const UE = require("ue");
ItemController_1 = require("../../../../../Item/ItemController");
RoleController_1 = require("../../../../../RoleUi/RoleController");
TotalTopUpPreviewSubViewBase_1 = require("./TotalTopUpPreviewSubViewBase");
TotalTopUpRecharge37InfoItem_1 = require("./TotalTopUpRecharge37InfoItem");
class TotalTopUpPreviewRole37SubView extends TotalTopUpPreviewSubViewBase_1.TotalTopUpPreviewSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.UuM = void 0;
        this.fkg = [];
        this.gkg = 0;
        this.aFo = () =>
        {
            RoleController_1.RoleController.OpenRoleMainView(1, 0; this.fkg)
        };
        this.fFo = () =>
        {
            0 < this.gkg && ItemController_1.ItemController.OpenItemTipsByItemId(this.gkg, !1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.aFo]]
    }
    async OuM(e)
    {
        var t;
        e?.RewardData && (this.fkg = [...e.RewardData.TotalTopUpRolePackageData?.RoleTrialIdList ?? []]; this.gkg = e.RewardData.TotalTopUpRolePackageData?.ItemId ?? 0; t = this.GetItem(0)?.GetOwner()) && (this.UuM = new TotalTopUpRecharge37InfoItem_1.TotalTopUpRecharge37InfoItem, await this.UuM.CreateThenShowByActorAsync(t); this.UuM.SetScore(e.RewardData.Score); this.UuM.SetHelpVisible(0 < this.gkg); this.UuM.SetHelpCallback(this.fFo))
    }
    ShowPreview(e)
    {
        this.OuM(e)
    }
}
exports.TotalTopUpPreviewRole37SubView = TotalTopUpPreviewRole37SubView;
//# sourceMappingURL=TotalTopUpPreviewRole37SubView.js.map
