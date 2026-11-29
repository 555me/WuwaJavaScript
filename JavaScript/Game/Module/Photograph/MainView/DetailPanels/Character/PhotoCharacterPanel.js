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
        this.YLM = 1;
        this.zLM = 0;
        this.JLM = 0;
        this.ZLM = 0;
        this.ePM = void 0;
        this.tPM = void 0;
        this.iPM = void 0;
        this.BIl = 0;
        this.m6_ = 0;
        this.oLp = 0;
        this.rPM = [];
        this.oPM = [];
        this.nPM = void 0;
        this.sPM = void 0;
        this.aPM = void 0;
        this.hPM = () =>
        {
            var t = new PhotoMontageItem_1.PhotoMontageItem;
            return t.OnMontageClick = this.lPM, t
        };
        this._PM = () =>
        {
            var t = new PhotoSelfieItem_1.PhotoSelfieItem;
            return t.OnSelfieClick = this.uPM, t
        };
        this.lPM = t =>
        {
            var e;
            t < 0 || t >= this.rPM.length || this.tPM?.GetSelectedGridIndex() !== t && (this.tPM?.SelectGridProxy(t), (t = this.rPM[t]).IsDefault ? PhotographController_1.PhotographController.ResetPhotoMontage() : (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && PhotographController_1.PhotographController.PlayPhotoMontage(e, t.Id))
        };
        this.uPM = t =>
        {
            t < 0 || t >= this.oPM.length || this.iPM?.GetSelectedGridIndex() !== t && (this.iPM?.SelectGridProxy(t); t = this.oPM[t]; this.cPM(1 === t.SubTabType, t.Id), PhotographController_1.PhotographController.PlaySelfieMontage(t.MontageConfigDtId, t.MontageType))
        };
        this.sDM = (t, e) =>
        {
            0 === t && this.O0E()
        };
        this.q0E = () =>
        {
            this.O0E()
        };
        this._7_ = (t, e, i) =>
        {
            t.Id === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Id && this.ceE(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) && this.fPM(this.YLM)
        };
        this.xie = (t, e) =>
        {
            this.msE(t) && this.fPM(this.YLM)
        };
        this._dy = t =>
        {
            this.msE(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity);
            var e = this.gPM();
            e !== this.zLM && (this.zLM = e; this.JLM = 0; this.ZLM = 0; this.ViewModel.CurrentExpressionId = PhotoMainViewModel_1.DEFAULT_SELECT_ID; this.ViewModel.CurrentSelfieMotionId = PhotoMainViewModel_1.DEFAULT_SELECT_ID);
            this.fPM(this.YLM)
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
        this.CPM();
        this.ePM = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.ePM.OnSubTabClick = t =>
        {
            this.pPM(t)
        }, await this.ePM.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.tPM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2); this.GetItem(3).GetOwner(); this.hPM);
        this.iPM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(7); this.GetItem(8).GetOwner(); this._PM), await this.vPM()
    }
    OnStart()
    {
        this.zLM = this.gPM();
        this.ViewModel.OnModeChanged.add(this._dy), PhotographController_1.PhotographController.OnPhotographOptionChanged.add(this.sDM), PhotographController_1.PhotographController.OnPhotoMontageReset.add(this.q0E), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    CPM()
    {
        this.oLp = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        this.msE(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)
    }
    msE(t)
    {
        var e = this.gsE(t);
        t = this.ceE(t);
        return e || t
    }
    gsE(t)
    {
        var t = t?.Entity?.CheckGetComponent(0);
        return !(!t || (t = t.GetSkinId()) === this.BIl || (this.BIl = t; this.nPM = void 0))
    }
    ceE(t)
    {
        t = t?.Entity?.GetComponent(325)?.GetMorphType() ?? 0;
        return t !== this.m6_ && (this.m6_ = t, !(this.nPM = void 0))
    }
    gPM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        return t ? t.MotionSelectMode : 0
    }
    async vPM()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(5);
        if (e)
            for (const h of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(h);
                i && t.push(i)
            }
        await this.ePM.RefreshByDataAsync(t, !0), 0 < t.length && this.pPM(t[0], !1)
    }
    fPM(t)
    {
        this.YLM = t;
        this.RefreshContentVisible();
        this.yPM();
        var e = this.gPM();
        i = 1 === e;
        h = 1 === t;
        2 === e ? this.SPM(t) : i && h && this.MPM()
    }
    RefreshContentVisible()
    {
        var t = this.gPM();
        e = 2 === t;
        t = 1 === t;
        i = 1 === this.YLM;
        this.GetVerticalLayout(1)?.RootUIComp.SetUIActive(t && i);
        this.GetLoopScrollViewComponent(7)?.RootUIComp.SetUIActive(e)
    }
    async MPM()
    {
        this.nPM ??= this.EPM();
        this.rPM = this.nPM, await this.tPM.RefreshByDataAsync(this.rPM, !1, !0);
        this.IPM()
    }
    EPM()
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
    IPM()
    {
        var e = ModelManager_1.ModelManager.PhotographModel.MontageId;
        for (let t = 0; t < this.rPM.length; t++)
            if (this.rPM[t].Id === e) return void this.tPM?.SelectGridProxy(t);
        this.tPM?.SelectGridProxy(0)
    }
    async SPM(t)
    {
        var e = 1 === t;
        e ? (this.sPM ??= this.TPM(t); this.oPM = this.sPM) : (this.aPM ??= this.TPM(t); this.oPM = this.aPM), await this.iPM.RefreshByDataAsync(this.oPM, !1, !0);
        this.RPM(e)
    }
    TPM(t)
    {
        var e = [];
        if (1 === t)
            for (const i of ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSelfieMontageListByGender(this.oLp)) e.push(PhotoSelfieItem_1.PhotoSelfieItemData.FromMotion(i));
        else
            for (const h of ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoExpressionListByGender(this.oLp)) e.push(PhotoSelfieItem_1.PhotoSelfieItemData.FromExpression(h));
        return e.sort((t, e) => t.CompareTo(e)), e
    }
    RPM(t)
    {
        var e = t ? this.JLM : this.ZLM;
        let i = -1;
        for (let t = 0; t < this.oPM.length; t++)
        {
            var h = this.oPM[t];
            if (0 !== e && h.Id === e) return void this.iPM?.SelectGridProxy(t);
            h.IsDefault && i < 0 && (i = t)
        }
        i < 0 || (this.iPM?.SelectGridProxy(i); this.cPM(t; this.oPM[i].Id))
    }
    cPM(t, e)
    {
        t ? (this.JLM = e; this.ViewModel.CurrentSelfieMotionId = e) : (this.ZLM = e; this.ViewModel.CurrentExpressionId = e)
    }
    yPM()
    {
        this.GetItem(4)?.SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.ViewModel.OnModeChanged.delete(this._dy), PhotographController_1.PhotographController.OnPhotographOptionChanged.delete(this.sDM), PhotographController_1.PhotographController.OnPhotoMontageReset.delete(this.q0E), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    pPM(t; e = !0)
    {
        this.ePM?.SelectByKey(t.Id);
        this.YLM = t.Type;
        this.SetSubTabId(t.Id, e);
        this.fPM(this.YLM)
    }
    O0E()
    {
        0 !== this.rPM.length && 2 !== this.gPM() && this.IPM()
    }
}
exports.PhotoCharacterPanel = PhotoCharacterPanel;
//# sourceMappingURL=PhotoCharacterPanel.js.map
