"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeaponSkinShowView = exports.WeaponSkinShowViewData = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem");
UiSceneManager_1 = require("../UiComponent/UiSceneManager");
LguiUtil_1 = require("../Util/LguiUtil");
LoopScrollView_1 = require("../Util/ScrollView/LoopScrollView");
WeaponTrialData_1 = require("../Weapon/Data/WeaponTrialData");
WeaponController_1 = require("../Weapon/WeaponController");
WeaponSkinGridData_1 = require("./Tab/Weapon/WeaponSkinGridData");
WeaponSkinPreviewGridItem_1 = require("./WeaponSkinPreviewGridItem");
class WeaponSkinShowViewData
{
    constructor()
    {
        this.SkinIdList = []
    }
}
exports.WeaponSkinShowViewData = WeaponSkinShowViewData;
class WeaponSkinShowView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.IVy = void 0;
        this.TVy = [];
        this.N2i = void 0;
        this.O2i = void 0;
        this.xhd = new WeaponTrialData_1.WeaponTrialData;
        this.dh_ = 0;
        this.RVy = () =>
        {
            var i = new WeaponSkinPreviewGridItem_1.WeaponSkinPreviewGridItem;
            return i.BindOnExtendToggleStateChanged(this.wVy), i
        };
        this.wVy = i =>
        {
            i = i.Data;
            this.LVy(i.SkinId)
        };
        this.mbu = () =>
        {
            var i = this.GetItem(1);
            i.SetUIActive(!i.bIsUIActive)
        };
        this.$Ge = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIText], [4, UE.UIExtendToggle], [5, UE.UILoopScrollViewComponent], [6, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.mbu]]
    }
    OnStart()
    {
        ModelManager_1.ModelManager.WeaponModel.SetCurSelectViewName(2);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.$Ge);
        this.lqe.SetHelpBtnActive(!1);
        this.lqe.SetTitleLocalText("WeaponSkin_Preview");
        var i = this.OpenParam?.SkinIdList ?? [];
        this.TVy = i.map(i =>
        {
            var e = ModelManager_1.ModelManager.WeaponSkinModel?.GetRoleIdBySkinId(i) ?? 0;
            return new WeaponSkinGridData_1.WeaponSkinData(i, e)
        });
        this.IVy = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(5); this.GetItem(6).GetOwner(); this.RVy)
    }
    async OnHandlePostLoadSceneAsync(i)
    {
        this.N2i || (this.N2i = UiSceneManager_1.UiSceneManager.InitWeaponObserver(); this.O2i = UiSceneManager_1.UiSceneManager.InitWeaponScabbardObserver(), await this.IVy?.RefreshByDataAsync(this.TVy), 0 < this.TVy.length && this.bVy(0))
    }
    OnBeforeDestroy()
    {
        ModelManager_1.ModelManager.WeaponModel.SetCurSelectViewName(0);
        this.N2i && (UiSceneManager_1.UiSceneManager.DestroyWeaponObserver(this.N2i); this.N2i = void 0);
        this.O2i && (UiSceneManager_1.UiSceneManager.DestroyWeaponScabbardObserver(this.O2i); this.O2i = void 0)
    }
    bVy(i)
    {
        this.IVy?.DeselectCurrentGridProxy();
        this.IVy?.SelectGridProxy(i, !0);
        this.LVy(this.TVy[i].SkinId)
    }
    LVy(i)
    {
        this.dh_ !== i && (this.dh_ = i; this.PVy(i); this.T2e(i))
    }
    PVy(i)
    {
        var e;
        this.N2i && this.O2i && (e = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponSkinConfig(i)) && (this.xhd.SetTrialId(e.HandBookTrialId), WeaponController_1.WeaponController.OnSelectedWeaponChange(this.xhd; this.N2i; this.O2i, i))
    }
    T2e(i)
    {
        i = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponSkinConfig(i);
        i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.BgDescription))
    }
}
exports.WeaponSkinShowView = WeaponSkinShowView;
//# sourceMappingURL=WeaponSkinShowView.js.map
