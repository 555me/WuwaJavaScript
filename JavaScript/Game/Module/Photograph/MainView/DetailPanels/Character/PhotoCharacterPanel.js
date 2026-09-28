"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCharacterPanel = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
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
        this.m6_ = 0;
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
            var e;
            t < 0 || t >= this.RzS.length || this.IzS?.GetSelectedGridIndex() !== t && (this.IzS?.SelectGridProxy(t), (t = this.RzS[t]).IsDefault ? PhotographController_1.PhotographController.ResetPhotoMontage() : (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && PhotographController_1.PhotographController.PlayPhotoMontage(e, t.Id))
        };
        this.BzS = t =>
        {
            t < 0 || t >= this.wzS.length || this.TzS?.GetSelectedGridIndex() !== t && (this.TzS?.SelectGridProxy(t); t = this.wzS[t]; this.xzS(1 === t.SubTabType, t.Id), PhotographController_1.PhotographController.PlaySelfieMontage(t.MontageConfigDtId, t.MontageType))
        };
        this.PZS = (t, e) =>
        {
            0 === t && 0 !== this.RzS.length && 2 !== this.OzS() && this.KzS()
        };
        this._7_ = (t, e, i) =>
        {
            t.Id === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Id && this.OSM(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) && this.qzS(this.vzS)
        };
        this.xie = (t, e) =>
        {
            this.NIM(t) && this.qzS(this.vzS)
        };
        this.E_y = t =>
        {
            this.NIM(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity);
            var e = this.OzS();
            e !== this.yzS && (this.yzS = e; this.SzS = 0; this.MzS = 0; this.ViewModel.CurrentExpressionId = PhotoMainViewModel_1.DEFAULT_SELECT_ID; this.ViewModel.CurrentSelfieMotionId = PhotoMainViewModel_1.DEFAULT_SELECT_ID);
            this.qzS(this.vzS)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UILoopScrollViewComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIExtendToggle], [6, UE.UIText], [7, UE.UILoopScrollViewComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIText]]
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
        this.ViewModel.OnModeChanged.add(this.E_y), PhotographController_1.PhotographController.OnPhotographOptionChanged.add(this.PZS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    FzS()
    {
        this.oLp = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        this.NIM(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)
    }
    NIM(t)
    {
        var e = this.VIM(t);
        t = this.OSM(t);
        return e || t
    }
    VIM(t)
    {
        var t = t?.Entity?.CheckGetComponent(0);
        return !(!t || (t = t.GetSkinId()) === this.BIl || (this.BIl = t; this.LzS = void 0))
    }
    OSM(t)
    {
        t = t?.Entity?.GetComponent(321)?.GetMorphType() ?? 0;
        return t !== this.m6_ && (this.m6_ = t, !(this.LzS = void 0))
    }
    OzS()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        return t ? t.MotionSelectMode : 0
    }
    async VzS()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(5);
        if (e)
            for (const h of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(h);
                i && t.push(i)
            }
        await this.EzS.RefreshByDataAsync(t, !0), 0 < t.length && this.NzS(t[0], !1)
    }
    qzS(t)
    {
        this.vzS = t;
        this.RefreshContentVisible();
        this.HzS();
        var e = this.OzS();
        i = 1 === e;
        h = 1 === t;
        2 === e ? this.jzS(t) : i && h && this.$zS()
    }
    RefreshContentVisible()
    {
        var t = this.OzS();
        e = 2 === t;
        t = 1 === t;
        i = 1 === this.vzS;
        this.GetVerticalLayout(1)?.RootUIComp.SetUIActive(t && i);
        this.GetLoopScrollViewComponent(7)?.RootUIComp.SetUIActive(e)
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
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoMontageConfigListBySkinIdAndMorph(this.BIl; this.m6_);
        if (e)
        {
            e = [...e];
            e.sort((t, e) => t.Sort - e.Sort);
            for (const i of e) 0 === i.MotionType && t.push(PhotoMontageItem_1.PhotoMontageItemData.FromConfig(i))
        }
        return t
    }
    KzS()
    {
        var e = ModelManager_1.ModelManager.PhotographModel.MontageId;
        for (let t = 0; t < this.RzS.length; t++)
            if (this.RzS[t].Id === e) return void this.IzS?.SelectGridProxy(t);
        this.IzS?.SelectGridProxy(0)
    }
    async jzS(t)
    {
        var e = 1 === t;
        e ? (this.PzS ??= this.QzS(t); this.wzS = this.PzS) : (this.bzS ??= this.QzS(t); this.wzS = this.bzS), await this.TzS.RefreshByDataAsync(this.wzS, !1, !0);
        this.XzS(e)
    }
    QzS(t)
    {
        var e = [];
        if (1 === t)
        {
            t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSelfieMontageListByGender(this.oLp);
            t.sort((t, e) => t.SortId - e.SortId);
            for (const i of t) e.push(PhotoSelfieItem_1.PhotoSelfieItemData.FromMotion(i))
        }
        else
        {
            t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoExpressionListByGender(this.oLp);
            t.sort((t, e) => t.SortId - e.SortId);
            for (const h of t) e.push(PhotoSelfieItem_1.PhotoSelfieItemData.FromExpression(h))
        }
        return e
    }
    XzS(t)
    {
        var e = t ? this.SzS : this.MzS;
        let i = -1;
        for (let t = 0; t < this.wzS.length; t++)
        {
            var h = this.wzS[t];
            if (0 !== e && h.Id === e) return void this.TzS?.SelectGridProxy(t);
            h.IsDefault && i < 0 && (i = t)
        }
        i < 0 || (this.TzS?.SelectGridProxy(i); this.xzS(t; this.wzS[i].Id))
    }
    xzS(t, e)
    {
        t ? (this.SzS = e; this.ViewModel.CurrentSelfieMotionId = e) : (this.MzS = e; this.ViewModel.CurrentExpressionId = e)
    }
    HzS()
    {
        this.GetItem(4)?.SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.ViewModel.OnModeChanged.delete(this.E_y), PhotographController_1.PhotographController.OnPhotographOptionChanged.delete(this.PZS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    NzS(t; e = !0)
    {
        this.EzS?.SelectByKey(t.Id);
        this.vzS = t.Type;
        this.SetSubTabId(t.Id, e);
        this.qzS(this.vzS)
    }
}
exports.PhotoCharacterPanel = PhotoCharacterPanel;
//# sourceMappingURL=PhotoCharacterPanel.js.map
