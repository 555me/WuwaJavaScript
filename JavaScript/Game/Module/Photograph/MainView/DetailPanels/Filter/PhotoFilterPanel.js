"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoFilterPanel = void 0;
const UE = require("ue");
FilterSeniorSettingAll_1 = require("../../../../../../Core/Define/ConfigQuery/FilterSeniorSettingAll");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
FilterSettingController_1 = require("../../../../Menu/FilterSettingController");
MenuDefine_1 = require("../../../../Menu/MenuDefine");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
PhotoDetailPanelBase_1 = require("../PhotoDetailPanelBase");
PhotoFilterPointItem_1 = require("./PhotoFilterPointItem");
PhotoFilterSeniorSliderItem_1 = require("./PhotoFilterSeniorSliderItem");
PhotoFilterSetItem_1 = require("./PhotoFilterSetItem");
PhotoFilterStrengthSliderItem_1 = require("./PhotoFilterStrengthSliderItem");
PhotoFilterSubTabItem_1 = require("./PhotoFilterSubTabItem");
class PhotoFilterPanel extends PhotoDetailPanelBase_1.PhotoDetailPanelBase
{
    constructor()
    {
        super(...arguments);
        this.gfM = void 0;
        this.ffM = void 0;
        this.edt = void 0;
        this.CfM = void 0;
        this.pfM = void 0;
        this.Dfy = void 0;
        this.vfM = !0;
        this.yfM = () =>
        {
            this.ffM.OnResetAllSeniorParamClick?.();
            this.CfM.RefreshByData([...this.CfM.GetGenericLayout().GetDatas()], void 0, !0);
            this.SfM()
        };
        this.MfM = () =>
        {
            this.$TM()
        };
        this.IfM = e =>
        {
            var t = this.ffM.FilterList.findIndex(t => t.Id === e.Id);
            t = (this.gfM.SelectGridProxy(t); this.ffM.OnIndexChanged?.(e.Id); e.Id === MenuDefine_1.FILTER_SETTING_DEFAULT_FILTER_ID);
            this.GetItem(13)?.SetUIActive(!t);
            this.GetItem(15)?.SetUIActive(t), t || this.pfM?.RefreshByViewModel();
            this.edt?.RefreshTitle();
            this.edt?.RefreshResetBtn();
            this.TfM();
            this.SfM()
        };
        this.RV1 = () =>
        {
            var t = new PhotoFilterSetItem_1.PhotoFilterSetItem;
            return t.OnFilterClick = this.IfM;
            t.OnEditClick = this.RfM, t
        };
        this.RfM = t =>
        {
            this.PlaySequence("Switch2");
            this.EfM(!1)
        };
        this.qI0 = () =>
        {
            var t = new PhotoFilterSubTabItem_1.PhotoFilterSubTabItem;
            return t.OnSubTabClick = t =>
            {
                this.cgM(t)
            }, t
        };
        this.wfM = () =>
        {
            var t = new PhotoFilterSeniorSliderItem_1.PhotoFilterSeniorSliderItem;
            return t.ParentViewModel = this.ffM;
            t.OnParamValueChanged = this.SfM, t
        };
        this.SfM = () =>
        {
            this.GetButton(10)?.SetSelfInteractive(FilterSettingController_1.FilterSettingController.IsAnySeniorParamChanged())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIScrollViewWithScrollbarComponent], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIScrollViewWithScrollbarComponent], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIText], [20, UE.UIText]];
        this.BtnBindInfo = [[10;
this.yfM], [5;
this.MfM]]
    }
    get TabLockPanelIndex()
    {
        return 16
    }
    get SubTabLockPanelIndex()
    {
        return 18
    }
    get SubTabSwitchSequenceName()
    {
        return "Switch"
    }
    async OnBeforeStartAsync()
    {
        this.ffM = FilterSettingController_1.FilterSettingController.CreatePhotoFilterViewModel();
        this.gfM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.RV1);
        this.Dfy = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6); this.qI0);
        this.CfM = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11); this.wfM);
        this.edt = new PhotoFilterPointItem_1.PhotoFilterPointItem;
        this.edt.SetViewModel(this.ffM);
        var t = this.edt.CreateThenShowByActorAsync(this.GetItem(8).GetOwner());
        e = (this.pfM = new PhotoFilterStrengthSliderItem_1.PhotoFilterStrengthSliderItem; this.pfM.OpenParam = this.ffM; this.pfM.CreateThenShowByActorAsync(this.GetItem(14).GetOwner()));
        await Promise.all([t, e;
this.K7i();
this.dgM();
this.LfM()])
    }
    OnTick(t)
    {
        this.edt?.OnPointTick(t)
    }
    RefreshDetail()
    {
        this.PKt()
    }
    PKt()
    {
        this.GetItem(0)?.SetUIActive(this.vfM);
        this.GetItem(3)?.SetUIActive(!this.vfM)
    }
    EfM(t)
    {
        this.vfM = t;
        this.PKt();
        for (const e of this.ViewModel.OnFilterDetailModeChanged) e(!t)
    }
    async K7i()
    {
        var t = [...this.ffM.FilterList];
        await this.gfM.RefreshByDataAsync(t, !1, !0);
        this.IfM(t.find(t => t.Id === ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache))
    }
    async dgM()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(2);
        if (e)
            for (const r of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(r);
                i && t.push(i)
            }
        await this.Dfy.RefreshByDataAsync(t, !0);
        this.cgM(t[0], !1)
    }
    nfM(t)
    {
        t = 1 === t;
        this.GetItem(8)?.SetUIActive(t);
        this.GetItem(9)?.SetUIActive(!t);
        this.edt?.SetPointSubTabActive(t), t ? (this.edt?.RefreshTitle(); this.edt?.RefreshResetBtn()) : (this.CfM.RefreshByData([...this.CfM.GetGenericLayout().GetDatas()], void 0, !0); this.SfM())
    }
    async LfM()
    {
        var t = [...FilterSeniorSettingAll_1.configFilterSeniorSettingAll.GetConfigList() ?? []];
        t.sort((t, e) => t.SortId - e.SortId), await this.CfM.RefreshByDataAsync(t, !0);
        this.SfM()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.ffM.OnViewDestroy()
    }
    HideDetail()
    {
        this.vfM || this.$TM(), super.HideDetail()
    }
    $TM()
    {
        this.EfM(!0);
        this.gfM?.RefreshAllGridProxies()
    }
    TfM()
    {
        this.ffM.FilterNameTextId && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(20); this.ffM.FilterNameTextId)
    }
    cgM(t; e = !0)
    {
        this.Dfy?.GetGenericLayout()?.SelectGridProxyByKey(t.Id);
        this.SetSubTabId(t.Id, e);
        this.nfM(t.Type)
    }
}
exports.PhotoFilterPanel = PhotoFilterPanel;
//# sourceMappingURL=PhotoFilterPanel.js.map
