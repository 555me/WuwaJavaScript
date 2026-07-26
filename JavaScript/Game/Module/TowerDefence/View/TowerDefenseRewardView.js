"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseRewardView = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
class TowerDefenseRewardView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.Qyi = void 0;
        this.$Qv = void 0;
        this.H3e = void 0;
        this.fVl = 0;
        this.WQv = 0;
        this.KQv = !1;
        this.QQv = () =>
        {
            var t = new TowerDefenseRewardMenuItem;
            return t.OnClick = t =>
            {
                this.XN(t)
            }, t
        };
        this.jWt = () => new TowerDefenseRewardItem;
        this.XQv = t =>
        {
            this.Pe && t.Source !== this.Pe.Source || (this.Pe = t; this.YQv(); this.zQv(this.fVl))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UILoopScrollViewComponent]]
    }
    async OnBeforeStartAsync()
    {
        this.Pe = this.OpenParam ?? void 0;
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, await this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.Qyi.SetHelpBtnActive(!1);
        this.Pe?.TitleTextId && this.Qyi.SetTitleLocalText(this.Pe.TitleTextId)
    }
    OnStart()
    {
        this.$Qv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.QQv);
        this.H3e = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(5); this.GetLoopScrollViewComponent(5).TemplateGrid; this.jWt, !0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRewardPopUpView; this.XQv)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRewardPopUpView; this.XQv)
    }
    OnBeforeShow()
    {
        this.Pe && (this.bl(); this.KQv = this.fZf(); this.WQv = 0)
    }
    OnTick(t)
    {
        this.KQv && (this.WQv += t; this.WQv < 1 || (this.WQv = 0; this.KQv = this.fZf()))
    }
    bl()
    {
        var e = this.Pe.DataPageList;
        i = (this.fVl >= e.length && (this.fVl = 0), []);
        for (let t = 0; t < e.length; t++) i.push(
        {
            Page: e[t],
            Index: t,
            IsSelected: t === this.fVl,
            HasRedDot: this.JQv(e[t])
        });
        this.$Qv?.RefreshByData(i);
        this.zQv(this.fVl)
    }
    YQv()
    {
        var e = this.Pe.DataPageList;
        for (let t = 0; t < e.length; t++)(this.$Qv?.GetScrollItemByIndex(t))?.SetRedDot(this.JQv(e[t]))
    }
    XN(t)
    {
        var e;
        t !== this.fVl && (e = this.fVl; this.fVl = t; this.$Qv?.GetScrollItemByIndex(e)?.SetSelected(!1); this.$Qv?.GetScrollItemByIndex(t)?.SetSelected(!0); this.zQv(t))
    }
    zQv(t)
    {
        t = this.Pe.DataPageList[t];
        t ? this.H3e?.RefreshByData(t.DataList) : this.H3e?.RefreshByData([])
    }
    JQv(t)
    {
        for (const e of t.DataList)
            if (1 === e.RewardState) return !0;
        return !1
    }
    fZf()
    {
        var t;
        e = this.GetItem(3);
        i = this.GetText(4);
        return !(!e || !i || ((t = (ModelManager_1.ModelManager.TowerDefenseModel?.GetOrCreateParsedTowerDefenseMsg())?.EndLimitTime ?? 0) <= 0 || (t = t - TimeUtil_1.TimeUtil.GetServerTime()) <= 0 ? (e.SetUIActive(!1), 1) : (t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat(t).CountDownText ?? ""; e.SetUIActive(!0); e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Activity_RemainTime"); i.SetText(e ? StringUtils_1.StringUtils.Format(e, t) : t), 0)))
    }
}
exports.TowerDefenseRewardView = TowerDefenseRewardView;
class TowerDefenseRewardMenuItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnClick = void 0;
        this.Pe = void 0;
        this.kqe = () =>
        {
            this.Pe && this.OnClick?.(this.Pe.Index)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    Refresh(t, e, i)
    {
        this.Pe = t;
        this.GetText(1).SetText(t.Page.TabName ?? "");
        this.GetExtendToggle(0).SetToggleState(t.IsSelected ? 1 : 0);
        this.GetItem(2).SetUIActive(t.HasRedDot)
    }
    SetSelected(t)
    {
        this.Pe && (this.Pe.IsSelected = t);
        this.GetExtendToggle(0)?.SetToggleState(t ? 1 : 0)
    }
    SetRedDot(t)
    {
        this.Pe && (this.Pe.HasRedDot = t);
        this.GetItem(2)?.SetUIActive(t)
    }
}
class TowerDefenseRewardItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.s4e = void 0;
        this.W2e = () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
        this._2i = () =>
        {
            this.Pe && 1 === this.Pe.RewardState && this.Pe.ClickFunction?.()
        };
        this.Wpa = () =>
        {
            this.Pe && 0 === this.Pe.RewardState && this.Pe.ClickFunction?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIButtonComponent]];
        this.BtnBindInfo = [[4;
this._2i], [8;
this.Wpa]]
    }
    OnStart()
    {
        var t = this.GetHorizontalLayout(2);
        t && (this.s4e = new GenericLayout_1.GenericLayout(t; this.W2e))
    }
    Refresh(t, e, i)
    {
        this.Pe = t;
        this.mGe(t);
        this.Pqe(t);
        this.KGt(t);
        this._Oe(t)
    }
    mGe(t)
    {
        var e = this.GetText(0);
        e && (t.NameTextId ? LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.NameTextId, ...t.NameTextArgs ?? []) : e.SetText(t.NameText))
    }
    Pqe(t)
    {
        var e = this.GetText(1);
        e?.SetUIActive(void 0 !== t.ProgressText), e?.SetText(t.ProgressText ?? "")
    }
    KGt(t)
    {
        this.s4e && (t = t.RewardList ?? []; this.s4e.SetActive(0 < t.length), 0 !== t.length) && this.s4e.RefreshByData(t)
    }
    _Oe(t)
    {
        var e = t.RewardState;
        i = this.GetButton(4);
        s = this.GetButton(8);
        r = this.GetItem(6);
        h = this.GetText(5);
        o = this.GetItem(7);
        i?.RootUIComp.SetUIActive(1 === e), s?.RootUIComp.SetUIActive(!1), r?.SetUIActive(2 === e), h?.SetUIActive(0 === e), o?.SetUIActive(1 === e && (t.RewardButtonRedDot ?? !0));
        0 === e && h && (void 0 !== t.RewardButtonTextId ? LguiUtil_1.LguiUtil.SetLocalTextNew(h, t.RewardButtonTextId) : void 0 !== t.RewardButtonText && h.SetText(t.RewardButtonText))
    }
}
//# sourceMappingURL=TowerDefenseRewardView.js.map
