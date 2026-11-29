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
        this.SbM = void 0;
        this.MbM = void 0;
        this.edt = void 0;
        this.EbM = void 0;
        this.IbM = void 0;
        this.Dfy = void 0;
        this.TbM = !0;
        this.RbM = () =>
        {
            this.MbM.OnResetAllSeniorParamClick?.();
            this.EbM.RefreshByData([...this.EbM.GetGenericLayout().GetDatas()], void 0, !0);
            this.wbM()
        };
        this.LbM = () =>
        {
            this.nNM()
        };
        this.bbM = e =>
        {
            var t = this.MbM.FilterList.findIndex(t => t.Id === e.Id);
            t = (this.SbM.SelectGridProxy(t); this.MbM.OnIndexChanged?.(e.Id); e.Id === MenuDefine_1.FILTER_SETTING_DEFAULT_FILTER_ID);
            this.GetItem(13)?.SetUIActive(!t);
            this.GetItem(15)?.SetUIActive(t), t || this.IbM?.RefreshByViewModel();
            this.edt?.RefreshTitle();
            this.edt?.RefreshResetBtn();
            this.DbM();
            this.wbM()
        };
        this.RV1 = () =>
        {
            var t = new PhotoFilterSetItem_1.PhotoFilterSetItem;
            return t.OnFilterClick = this.bbM;
            t.OnEditClick = this.AbM, t
        };
        this.AbM = t =>
        {
            this.PlaySequence("Switch2");
            this.PbM(!1)
        };
        this.qI0 = () =>
        {
            var t = new PhotoFilterSubTabItem_1.PhotoFilterSubTabItem;
            return t.OnSubTabClick = t =>
            {
                this.pPM(t)
            }, t
        };
        this.UbM = () =>
        {
            var t = new PhotoFilterSeniorSliderItem_1.PhotoFilterSeniorSliderItem;
            return t.ParentViewModel = this.MbM;
            t.OnParamValueChanged = this.wbM, t
        };
        this.wbM = () =>
        {
            this.GetButton(10)?.SetSelfInteractive(FilterSettingController_1.FilterSettingController.IsAnySeniorParamChanged())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIScrollViewWithScrollbarComponent], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIScrollViewWithScrollbarComponent], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIText], [20, UE.UIText]];
        this.BtnBindInfo = [[10;
this.RbM], [5;
this.LbM]]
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
        this.MbM = FilterSettingController_1.FilterSettingController.CreatePhotoFilterViewModel();
        this.SbM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.RV1);
        this.Dfy = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6); this.qI0);
        this.EbM = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11); this.UbM);
        this.edt = new PhotoFilterPointItem_1.PhotoFilterPointItem;
        this.edt.SetViewModel(this.MbM);
        var t = this.edt.CreateThenShowByActorAsync(this.GetItem(8).GetOwner());
        e = (this.IbM = new PhotoFilterStrengthSliderItem_1.PhotoFilterStrengthSliderItem; this.IbM.OpenParam = this.MbM; this.IbM.CreateThenShowByActorAsync(this.GetItem(14).GetOwner()));
        await Promise.all([t, e;
this.K7i();
this.vPM();
this.BbM()])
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
        this.GetItem(0)?.SetUIActive(this.TbM);
        this.GetItem(3)?.SetUIActive(!this.TbM)
    }
    PbM(t)
    {
        this.TbM = t;
        this.PKt();
        for (const e of this.ViewModel.OnFilterDetailModeChanged) e(!t)
    }
    async K7i()
    {
        var t = [...this.MbM.FilterList];
        await this.SbM.RefreshByDataAsync(t, !1, !0);
        this.bbM(t.find(t => t.Id === ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache))
    }
    async vPM()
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
        this.pPM(t[0], !1)
    }
    ubM(t)
    {
        t = 1 === t;
        this.GetItem(8)?.SetUIActive(t);
        this.GetItem(9)?.SetUIActive(!t);
        this.edt?.SetPointSubTabActive(t), t ? (this.edt?.RefreshTitle(); this.edt?.RefreshResetBtn()) : (this.EbM.RefreshByData([...this.EbM.GetGenericLayout().GetDatas()], void 0, !0); this.wbM())
    }
    async BbM()
    {
        var t = [...FilterSeniorSettingAll_1.configFilterSeniorSettingAll.GetConfigList() ?? []];
        t.sort((t, e) => t.SortId - e.SortId), await this.EbM.RefreshByDataAsync(t, !0);
        this.wbM()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.MbM.OnViewDestroy()
    }
    HideDetail()
    {
        this.TbM || this.nNM(), super.HideDetail()
    }
    nNM()
    {
        this.PbM(!0);
        this.SbM?.RefreshAllGridProxies()
    }
    DbM()
    {
        this.MbM.FilterNameTextId && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(20); this.MbM.FilterNameTextId)
    }
    pPM(t; e = !0)
    {
        this.Dfy?.GetGenericLayout()?.SelectGridProxyByKey(t.Id);
        this.SetSubTabId(t.Id, e);
        this.ubM(t.Type)
    }
}
exports.PhotoFilterPanel = PhotoFilterPanel;
//# sourceMappingURL=PhotoFilterPanel.js.map
