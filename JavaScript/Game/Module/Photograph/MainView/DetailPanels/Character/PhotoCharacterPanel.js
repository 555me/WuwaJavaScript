"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCharacterPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
PhotographController_1 = require("../../../PhotographController");
PhotoMainViewModel_1 = require("../../PhotoMainViewModel");
PhotoDetailPanelBase_1 = require("../PhotoDetailPanelBase");
PhotoSubTabPanel_1 = require("../Setting/PhotoSubTabPanel");
PhotoMontageItem_1 = require("./PhotoMontageItem");
PhotoSelfieItem_1 = require("./PhotoSelfieItem");
class PhotoCharacterPanel extends PhotoDetailPanelBase_1.PhotoDetailPanelBase
{
    constructor()
    {
        super(...arguments);
        this.vzS = 1;
        this.yzS = 0;
        this.SzS = 0;
        this.MzS = 0;
        this.EzS = void 0;
        this.IzS = void 0;
        this.TzS = void 0;
        this.BIl = 0;
        this.Tfm = 1;
        this.oLp = 0;
        this.RzS = [];
        this.wzS = [];
        this.LzS = void 0;
        this.PzS = void 0;
        this.bzS = void 0;
        this.DzS = () =>
        {
            var t = new PhotoMontageItem_1.PhotoMontageItem;
            return t.OnMontageClick = this.AzS, t
        };
        this.UzS = () =>
        {
            var t = new PhotoSelfieItem_1.PhotoSelfieItem;
            return t.OnSelfieClick = this.BzS, t
        };
        this.AzS = t =>
        {
            var i;
            t < 0 || t >= this.RzS.length || this.IzS?.GetSelectedGridIndex() !== t && (this.IzS?.SelectGridProxy(t), (t = this.RzS[t]).IsDefault ? PhotographController_1.PhotographController.ResetPhotoMontage() : (i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && PhotographController_1.PhotographController.PlayPhotoMontage(i, t.Id))
        };
        this.BzS = t =>
        {
            t < 0 || t >= this.wzS.length || this.TzS?.GetSelectedGridIndex() !== t && (this.TzS?.SelectGridProxy(t); t = this.wzS[t]; this.xzS(1 === t.SubTabType, t.Id), PhotographController_1.PhotographController.PlaySelfieMontage(t.MontageConfigDtId, t.MontageType))
        };
        this.kzS = t =>
        {
            this.ViewModel.SetPauseAction(1 === t)
        };
        this.GzS = t =>
        {
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t ? "PhotoCameraContinue" : "PhotoCameraPause");
            var t = t ? 1 : 0;
            i = this.GetExtendToggle(5);
            i && i.GetToggleState() !== t && i.SetToggleState(t)
        };
        this.E_y = t =>
        {
            var i = this.OzS();
            i !== this.yzS && (this.yzS = i; this.SzS = 0; this.MzS = 0; this.ViewModel.CurrentExpressionId = PhotoMainViewModel_1.DEFAULT_SELECT_ID; this.ViewModel.CurrentSelfieMotionId = PhotoMainViewModel_1.DEFAULT_SELECT_ID);
            this.qzS(this.vzS)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UILoopScrollViewComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIExtendToggle], [6, UE.UIText], [7, UE.UILoopScrollViewComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIText]];
        this.BtnBindInfo = [[5;
this.kzS]]
    }
    get TabLockPanelIndex()
    {
        return 9
    }
    get SubTabLockPanelIndex()
    {
        return 11
    }
    async OnBeforeStartAsync()
    {
        this.FzS();
        this.EzS = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.EzS.OnSubTabClick = t =>
        {
            this.NzS(t)
        }, await this.EzS.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.IzS = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2); this.GetItem(3).GetOwner(); this.DzS);
        this.TzS = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(7); this.GetItem(8).GetOwner(); this.UzS), await this.VzS()
    }
    OnStart()
    {
        this.yzS = this.OzS();
        this.ViewModel.OnModeChanged.add(this.E_y);
        this.ViewModel.OnPauseActionChanged.add(this.GzS);
        this.GzS(this.ViewModel.IsPauseAction)
    }
    FzS()
    {
        this.oLp = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.CheckGetComponent(0);
        t && (this.BIl = t.GetSkinId(); this.Tfm = PhotographController_1.PhotographController.GetRoleMainAnimInstanceType())
    }
    OzS()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        return t ? t.MotionSelectMode : 0
    }
    async VzS()
    {
        var t = [];
        i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(5);
        if (i)
            for (const h of i.PhotoSubTabList)
            {
                var e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(h);
                e && t.push(e)
            }
        await this.EzS.RefreshByDataAsync(t, !0), 0 < t.length && this.NzS(t[0], !1)
    }
    qzS(t)
    {
        this.vzS = t;
        var i = 2 === this.OzS();
        e = 1 === t;
        this.GetVerticalLayout(1)?.RootUIComp.SetUIActive(!i && e);
        this.GetLoopScrollViewComponent(7)?.RootUIComp.SetUIActive(i);
        this.HzS(), i ? this.jzS(t) : e && this.$zS()
    }
    async $zS()
    {
        this.LzS ??= this.WzS();
        this.RzS = this.LzS, await this.IzS.RefreshByDataAsync(this.RzS, !1, !0);
        this.KzS()
    }
    WzS()
    {
        var t = [PhotoMontageItem_1.PhotoMontageItemData.CreateDefault()];
        i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoMontageConfigListBySkinIdAndMainAnim(this.BIl; this.Tfm);
        if (i)
        {
            i = [...i];
            i.sort((t, i) => t.Sort - i.Sort);
            for (const e of i) 0 === e.MotionType && t.push(PhotoMontageItem_1.PhotoMontageItemData.FromConfig(e))
        }
        return t
    }
    KzS()
    {
        var i = ModelManager_1.ModelManager.PhotographModel.MontageId;
        for (let t = 0; t < this.RzS.length; t++)
            if (this.RzS[t].Id === i) return void this.IzS?.SelectGridProxy(t);
        this.IzS?.SelectGridProxy(0)
    }
    async jzS(t)
    {
        var i = 1 === t;
        i ? (this.PzS ??= this.QzS(t); this.wzS = this.PzS) : (this.bzS ??= this.QzS(t); this.wzS = this.bzS), await this.TzS.RefreshByDataAsync(this.wzS, !1, !0);
        this.XzS(i)
    }
    QzS(t)
    {
        var i = [];
        if (1 === t)
        {
            t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSelfieMontageListByGender(this.oLp);
            t.sort((t, i) => t.SortId - i.SortId);
            for (const e of t) i.push(PhotoSelfieItem_1.PhotoSelfieItemData.FromMotion(e))
        }
        else
        {
            t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoExpressionListByGender(this.oLp);
            t.sort((t, i) => t.SortId - i.SortId);
            for (const h of t) i.push(PhotoSelfieItem_1.PhotoSelfieItemData.FromExpression(h))
        }
        return i
    }
    XzS(t)
    {
        var i = t ? this.SzS : this.MzS;
        let e = -1;
        for (let t = 0; t < this.wzS.length; t++)
        {
            var h = this.wzS[t];
            if (0 !== i && h.Id === i) return void this.TzS?.SelectGridProxy(t);
            h.IsDefault && e < 0 && (e = t)
        }
        e < 0 || (this.TzS?.SelectGridProxy(e); this.xzS(t; this.wzS[e].Id))
    }
    xzS(t, i)
    {
        t ? (this.SzS = i; this.ViewModel.CurrentSelfieMotionId = i) : (this.MzS = i; this.ViewModel.CurrentExpressionId = i)
    }
    HzS()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        this.GetItem(4)?.SetUIActive(t?.IsSupportPauseCharacter ?? !1)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.ViewModel.OnModeChanged.delete(this.E_y);
        this.ViewModel.OnPauseActionChanged.delete(this.GzS)
    }
    NzS(t; i = !0)
    {
        this.EzS?.SelectByKey(t.Id);
        this.SetSubTabId(t.Id, i);
        this.qzS(t.Type)
    }
}
exports.PhotoCharacterPanel = PhotoCharacterPanel;
//# sourceMappingURL=PhotoCharacterPanel.js.map
