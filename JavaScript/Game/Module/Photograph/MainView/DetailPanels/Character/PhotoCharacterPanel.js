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
        this.jmM = 1;
        this.$mM = 0;
        this.WmM = 0;
        this.KmM = 0;
        this.QmM = void 0;
        this.XmM = void 0;
        this.YmM = void 0;
        this.BIl = 0;
        this.m6_ = 0;
        this.oLp = 0;
        this.zmM = [];
        this.JmM = [];
        this.ZmM = void 0;
        this.egM = void 0;
        this.tgM = void 0;
        this.igM = () =>
        {
            var t = new PhotoMontageItem_1.PhotoMontageItem;
            return t.OnMontageClick = this.rgM, t
        };
        this.ogM = () =>
        {
            var t = new PhotoSelfieItem_1.PhotoSelfieItem;
            return t.OnSelfieClick = this.ngM, t
        };
        this.rgM = t =>
        {
            var e;
            t < 0 || t >= this.zmM.length || this.XmM?.GetSelectedGridIndex() !== t && (this.XmM?.SelectGridProxy(t), (t = this.zmM[t]).IsDefault ? PhotographController_1.PhotographController.ResetPhotoMontage() : (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && PhotographController_1.PhotographController.PlayPhotoMontage(e, t.Id))
        };
        this.ngM = t =>
        {
            t < 0 || t >= this.JmM.length || this.YmM?.GetSelectedGridIndex() !== t && (this.YmM?.SelectGridProxy(t); t = this.JmM[t]; this.sgM(1 === t.SubTabType, t.Id), PhotographController_1.PhotographController.PlaySelfieMontage(t.MontageConfigDtId, t.MontageType))
        };
        this.eCM = (t, e) =>
        {
            0 === t && this.OQM()
        };
        this.qQM = () =>
        {
            this.OQM()
        };
        this._7_ = (t, e, i) =>
        {
            t.Id === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Id && this.uNM(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) && this._gM(this.jmM)
        };
        this.xie = (t, e) =>
        {
            this.$VM(t) && this._gM(this.jmM)
        };
        this._dy = t =>
        {
            this.$VM(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity);
            var e = this.lgM();
            e !== this.$mM && (this.$mM = e; this.WmM = 0; this.KmM = 0; this.ViewModel.CurrentExpressionId = PhotoMainViewModel_1.DEFAULT_SELECT_ID; this.ViewModel.CurrentSelfieMotionId = PhotoMainViewModel_1.DEFAULT_SELECT_ID);
            this._gM(this.jmM)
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
        this.ugM();
        this.QmM = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.QmM.OnSubTabClick = t =>
        {
            this.cgM(t)
        }, await this.QmM.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.XmM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2); this.GetItem(3).GetOwner(); this.igM);
        this.YmM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(7); this.GetItem(8).GetOwner(); this.ogM), await this.dgM()
    }
    OnStart()
    {
        this.$mM = this.lgM();
        this.ViewModel.OnModeChanged.add(this._dy), PhotographController_1.PhotographController.OnPhotographOptionChanged.add(this.eCM), PhotographController_1.PhotographController.OnPhotoMontageReset.add(this.qQM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    ugM()
    {
        this.oLp = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        this.$VM(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)
    }
    $VM(t)
    {
        var e = this.WVM(t);
        t = this.uNM(t);
        return e || t
    }
    WVM(t)
    {
        var t = t?.Entity?.CheckGetComponent(0);
        return !(!t || (t = t.GetSkinId()) === this.BIl || (this.BIl = t; this.ZmM = void 0))
    }
    uNM(t)
    {
        t = t?.Entity?.GetComponent(323)?.GetMorphType() ?? 0;
        return t !== this.m6_ && (this.m6_ = t, !(this.ZmM = void 0))
    }
    lgM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        return t ? t.MotionSelectMode : 0
    }
    async dgM()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(5);
        if (e)
            for (const h of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(h);
                i && t.push(i)
            }
        await this.QmM.RefreshByDataAsync(t, !0), 0 < t.length && this.cgM(t[0], !1)
    }
    _gM(t)
    {
        this.jmM = t;
        this.RefreshContentVisible();
        this.mgM();
        var e = this.lgM();
        i = 1 === e;
        h = 1 === t;
        2 === e ? this.ggM(t) : i && h && this.fgM()
    }
    RefreshContentVisible()
    {
        var t = this.lgM();
        e = 2 === t;
        t = 1 === t;
        i = 1 === this.jmM;
        this.GetVerticalLayout(1)?.RootUIComp.SetUIActive(t && i);
        this.GetLoopScrollViewComponent(7)?.RootUIComp.SetUIActive(e)
    }
    async fgM()
    {
        this.ZmM ??= this.CgM();
        this.zmM = this.ZmM, await this.XmM.RefreshByDataAsync(this.zmM, !1, !0);
        this.pgM()
    }
    CgM()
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
    pgM()
    {
        var e = ModelManager_1.ModelManager.PhotographModel.MontageId;
        for (let t = 0; t < this.zmM.length; t++)
            if (this.zmM[t].Id === e) return void this.XmM?.SelectGridProxy(t);
        this.XmM?.SelectGridProxy(0)
    }
    async ggM(t)
    {
        var e = 1 === t;
        e ? (this.egM ??= this.vgM(t); this.JmM = this.egM) : (this.tgM ??= this.vgM(t); this.JmM = this.tgM), await this.YmM.RefreshByDataAsync(this.JmM, !1, !0);
        this.ygM(e)
    }
    vgM(t)
    {
        var e = [];
        if (1 === t)
            for (const i of ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSelfieMontageListByGender(this.oLp)) e.push(PhotoSelfieItem_1.PhotoSelfieItemData.FromMotion(i));
        else
            for (const h of ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoExpressionListByGender(this.oLp)) e.push(PhotoSelfieItem_1.PhotoSelfieItemData.FromExpression(h));
        return e.sort((t, e) => t.CompareTo(e)), e
    }
    ygM(t)
    {
        var e = t ? this.WmM : this.KmM;
        let i = -1;
        for (let t = 0; t < this.JmM.length; t++)
        {
            var h = this.JmM[t];
            if (0 !== e && h.Id === e) return void this.YmM?.SelectGridProxy(t);
            h.IsDefault && i < 0 && (i = t)
        }
        i < 0 || (this.YmM?.SelectGridProxy(i); this.sgM(t; this.JmM[i].Id))
    }
    sgM(t, e)
    {
        t ? (this.WmM = e; this.ViewModel.CurrentSelfieMotionId = e) : (this.KmM = e; this.ViewModel.CurrentExpressionId = e)
    }
    mgM()
    {
        this.GetItem(4)?.SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.ViewModel.OnModeChanged.delete(this._dy), PhotographController_1.PhotographController.OnPhotographOptionChanged.delete(this.eCM), PhotographController_1.PhotographController.OnPhotoMontageReset.delete(this.qQM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    cgM(t; e = !0)
    {
        this.QmM?.SelectByKey(t.Id);
        this.jmM = t.Type;
        this.SetSubTabId(t.Id, e);
        this._gM(this.jmM)
    }
    OQM()
    {
        0 !== this.zmM.length && 2 !== this.lgM() && this.pgM()
    }
}
exports.PhotoCharacterPanel = PhotoCharacterPanel;
//# sourceMappingURL=PhotoCharacterPanel.js.map
