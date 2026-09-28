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
        this.jJS = void 0;
        this.$JS = void 0;
        this.edt = void 0;
        this.WJS = void 0;
        this.KJS = void 0;
        this.xdy = void 0;
        this.QJS = !0;
        this.XJS = () =>
        {
            this.$JS.OnResetAllSeniorParamClick?.();
            this.WJS.RefreshByData([...this.WJS.GetGenericLayout().GetDatas()], void 0, !0);
            this.YJS()
        };
        this.zJS = () =>
        {
            this.SlM()
        };
        this.ZJS = e =>
        {
            var t = this.$JS.FilterList.findIndex(t => t.Id === e.Id);
            t = (this.jJS.SelectGridProxy(t); this.$JS.OnIndexChanged?.(e.Id); e.Id === MenuDefine_1.FILTER_SETTING_DEFAULT_FILTER_ID);
            this.GetItem(13)?.SetUIActive(!t);
            this.GetItem(15)?.SetUIActive(t), t || this.KJS?.RefreshByViewModel();
            this.edt?.RefreshTitle();
            this.edt?.RefreshResetBtn();
            this.eZS();
            this.YJS()
        };
        this.RV1 = () =>
        {
            var t = new PhotoFilterSetItem_1.PhotoFilterSetItem;
            return t.OnFilterClick = this.ZJS;
            t.OnEditClick = this.tZS, t
        };
        this.tZS = t =>
        {
            this.PlaySequence("Switch2");
            this.JJS(!1)
        };
        this.qI0 = () =>
        {
            var t = new PhotoFilterSubTabItem_1.PhotoFilterSubTabItem;
            return t.OnSubTabClick = t =>
            {
                this.NzS(t)
            }, t
        };
        this.iZS = () =>
        {
            var t = new PhotoFilterSeniorSliderItem_1.PhotoFilterSeniorSliderItem;
            return t.ParentViewModel = this.$JS;
            t.OnParamValueChanged = this.YJS, t
        };
        this.YJS = () =>
        {
            this.GetButton(10)?.SetSelfInteractive(FilterSettingController_1.FilterSettingController.IsAnySeniorParamChanged())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIScrollViewWithScrollbarComponent], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIScrollViewWithScrollbarComponent], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIText], [20, UE.UIText]];
        this.BtnBindInfo = [[10;
this.XJS], [5;
this.zJS]]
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
        this.$JS = FilterSettingController_1.FilterSettingController.CreatePhotoFilterViewModel();
        this.jJS = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.RV1);
        this.xdy = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6); this.qI0);
        this.WJS = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11); this.iZS);
        this.edt = new PhotoFilterPointItem_1.PhotoFilterPointItem;
        this.edt.SetViewModel(this.$JS);
        var t = this.edt.CreateThenShowByActorAsync(this.GetItem(8).GetOwner());
        e = (this.KJS = new PhotoFilterStrengthSliderItem_1.PhotoFilterStrengthSliderItem; this.KJS.OpenParam = this.$JS; this.KJS.CreateThenShowByActorAsync(this.GetItem(14).GetOwner()));
        await Promise.all([t, e;
this.K7i();
this.VzS();
this.rZS()])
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
        this.GetItem(0)?.SetUIActive(this.QJS);
        this.GetItem(3)?.SetUIActive(!this.QJS)
    }
    JJS(t)
    {
        this.QJS = t;
        this.PKt();
        for (const e of this.ViewModel.OnFilterDetailModeChanged) e(!t)
    }
    async K7i()
    {
        var t = [...this.$JS.FilterList];
        await this.jJS.RefreshByDataAsync(t, !1, !0);
        this.ZJS(t.find(t => t.Id === ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache))
    }
    async VzS()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(2);
        if (e)
            for (const r of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(r);
                i && t.push(i)
            }
        await this.xdy.RefreshByDataAsync(t, !0);
        this.NzS(t[0], !1)
    }
    BJS(t)
    {
        t = 1 === t;
        this.GetItem(8)?.SetUIActive(t);
        this.GetItem(9)?.SetUIActive(!t);
        this.edt?.SetPointSubTabActive(t), t ? (this.edt?.RefreshTitle(); this.edt?.RefreshResetBtn()) : (this.WJS.RefreshByData([...this.WJS.GetGenericLayout().GetDatas()], void 0, !0); this.YJS())
    }
    async rZS()
    {
        var t = [...FilterSeniorSettingAll_1.configFilterSeniorSettingAll.GetConfigList() ?? []];
        t.sort((t, e) => t.SortId - e.SortId), await this.WJS.RefreshByDataAsync(t, !0);
        this.YJS()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.$JS.OnViewDestroy()
    }
    HideDetail()
    {
        this.QJS || this.SlM(), super.HideDetail()
    }
    SlM()
    {
        this.JJS(!0);
        this.jJS?.RefreshAllGridProxies()
    }
    eZS()
    {
        this.$JS.FilterNameTextId && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(20); this.$JS.FilterNameTextId)
    }
    NzS(t; e = !0)
    {
        this.xdy?.GetGenericLayout()?.SelectGridProxyByKey(t.Id);
        this.SetSubTabId(t.Id, e);
        this.BJS(t.Type)
    }
}
exports.PhotoFilterPanel = PhotoFilterPanel;
//# sourceMappingURL=PhotoFilterPanel.js.map
