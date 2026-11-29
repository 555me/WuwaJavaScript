"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpPreviewWeapon37SubView = void 0;
const UE = require("ue");
UiManager_1 = require("../../../../../../Ui/UiManager");
WeaponTrialData_1 = require("../../../../../Weapon/Data/WeaponTrialData");
TotalTopUpPreviewSubViewBase_1 = require("./TotalTopUpPreviewSubViewBase");
TotalTopUpRecharge37InfoItem_1 = require("./TotalTopUpRecharge37InfoItem");
class TotalTopUpPreviewWeapon37SubView extends TotalTopUpPreviewSubViewBase_1.TotalTopUpPreviewSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.kTM = void 0;
        this.fkg = [];
        this.aFo = () =>
        {
            var e = [];
            for (const t of this.fkg)
            {
                var a = new WeaponTrialData_1.WeaponTrialData;
                a.SetTrialId(t), e.push(a)
            }
            var i = {
                WeaponDataList: e,
                SelectedIndex: 0
            };
            UiManager_1.UiManager.OpenView("WeaponPreviewView", i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.aFo]]
    }
    async NTM(e)
    {
        var a;
        e?.RewardData && (this.fkg = [...e.RewardData.TotalTopUpWeaponPackageData?.WeaponTrialIdList ?? []]; a = this.GetItem(0)?.GetOwner()) && (this.kTM = new TotalTopUpRecharge37InfoItem_1.TotalTopUpRecharge37InfoItem, await this.kTM.CreateThenShowByActorAsync(a); this.kTM.SetScore(e.RewardData.Score); this.kTM.SetHelpVisible(!1))
    }
    ShowPreview(e)
    {
        this.NTM(e)
    }
}
exports.TotalTopUpPreviewWeapon37SubView = TotalTopUpPreviewWeapon37SubView;
//# sourceMappingURL=TotalTopUpPreviewWeapon37SubView.js.map
