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
BlackScreenGlobalData_1 = require("../BlackScreen/BlackScreenGlobalData");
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
        this.k1y = void 0;
        this.G1y = [];
        this.N2i = void 0;
        this.O2i = void 0;
        this.xhd = new WeaponTrialData_1.WeaponTrialData;
        this.dh_ = 0;
        this.q1y = () =>
        {
            var e = new WeaponSkinPreviewGridItem_1.WeaponSkinPreviewGridItem;
            return e.BindOnExtendToggleStateChanged(this.O1y), e
        };
        this.O1y = e =>
        {
            e = e.Data;
            this.F1y(e.SkinId)
        };
        this.mbu = () =>
        {
            var e = this.GetItem(1);
            e.SetUIActive(!e.bIsUIActive)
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
        var e = this.OpenParam?.SkinIdList ?? [];
        this.G1y = e.map(e =>
        {
            var i = ModelManager_1.ModelManager.WeaponSkinModel?.GetRoleIdBySkinId(e) ?? 0;
            return new WeaponSkinGridData_1.WeaponSkinData(e, i)
        });
        this.k1y = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(5); this.GetItem(6).GetOwner(); this.q1y)
    }
    async OnHandlePostLoadSceneAsync(e)
    {
        this.N2i || (this.N2i = UiSceneManager_1.UiSceneManager.InitWeaponObserver(); this.O2i = UiSceneManager_1.UiSceneManager.InitWeaponScabbardObserver(), await this.k1y?.RefreshByDataAsync(this.G1y), 0 < this.G1y.length && this.N1y(0))
    }
    async OnHandlePreReleaseSceneAsync(e)
    {
        e && await BlackScreenGlobalData_1.BlackScreenGlobalData.ShowPromise?.Promise
    }
    OnBeforeDestroy()
    {
        ModelManager_1.ModelManager.WeaponModel.SetCurSelectViewName(0);
        this.N2i && (UiSceneManager_1.UiSceneManager.DestroyWeaponObserver(this.N2i); this.N2i = void 0);
        this.O2i && (UiSceneManager_1.UiSceneManager.DestroyWeaponScabbardObserver(this.O2i); this.O2i = void 0)
    }
    N1y(e)
    {
        this.k1y?.DeselectCurrentGridProxy();
        this.k1y?.SelectGridProxy(e, !0);
        this.F1y(this.G1y[e].SkinId)
    }
    F1y(e)
    {
        this.dh_ !== e && (this.dh_ = e; this.V1y(e); this.T2e(e))
    }
    V1y(e)
    {
        var i;
        this.N2i && this.O2i && (i = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponSkinConfig(e)) && (this.xhd.SetTrialId(i.HandBookTrialId), WeaponController_1.WeaponController.OnSelectedWeaponChange(this.xhd; this.N2i; this.O2i, e))
    }
    T2e(e)
    {
        e = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponSkinConfig(e);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.BgDescription))
    }
}
exports.WeaponSkinShowView = WeaponSkinShowView;
//# sourceMappingURL=WeaponSkinShowView.js.map
