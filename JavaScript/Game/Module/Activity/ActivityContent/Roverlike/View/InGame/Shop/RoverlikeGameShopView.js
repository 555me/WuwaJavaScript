"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeGameShopView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
PopupCaptionItem_1 = require("../../../../../../../Ui/Common/PopupCaptionItem");
GenericScrollViewNew_1 = require("../../../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../../../ActivityControllerHolder");
RoverlikeActionViewBase_1 = require("../../Action/RoverlikeActionViewBase");
RoverlikeGameShopGroupItem_1 = require("./RoverlikeGameShopGroupItem");
RoverlikeGameShopInfoItem_1 = require("./RoverlikeGameShopInfoItem");
RoverlikeGameShopRefreshItem_1 = require("./RoverlikeGameShopRefreshItem");
class RoverlikeGameShopView extends RoverlikeActionViewBase_1.RoverlikeActionViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.LSc = void 0;
        this.zao = void 0;
        this.zUv = void 0;
        this.JUv = void 0;
        this.xSf = 0;
        this.ZUv = void 0;
        this.YUv = 0;
        this.I5t = () =>
        {
            this.CloseMe()
        };
        this.yUv = e =>
        {
            e === this.YUv && this.JUv && this.exv(this.JUv)
        };
        this.IlS = e =>
        {
            this.exv(e), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_RefreshSuccess")
        };
        this.txv = () =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.OpenGameInfoView()
        };
        this.ixv = e =>
        {
            this.xSf === e.IncId || (void 0 !== this.ZUv && 0 !== this.xSf && this.zUv?.GetScrollItemByKey(this.ZUv)?.SetGridSelected(this.xSf, !1); this.xSf = e.IncId; this.ZUv = e.Type);
            this.LSc?.Refresh(e)
        };
        this.rxv = () =>
        {
            this.TryInteractAction(() =>
            {
                if (0 !== this.xSf)
                {
                    var i = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData();
                    if (i)
                    {
                        const o = this.xSf;
                        var r = this.uxv();
                        let e = void 0;
                        t = void 0;
                        for (const s of this.JUv?.wmv ?? [])
                            if (s.w5n === o)
                            {
                                e = s.Tmv;
                                t = s.Mfv;
                                break
                            } if (void 0 === e || void 0 === t || e > r) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_InsufficientFund");
                        else
                        {
                            const h = t;
                            ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueShopBuyRequest(i.Id, o; e =>
                            {
                                e && (this.oxv(o); e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(h)) && 2 === e.Classify && e.ShowObtain && (e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetGainByIncId(o)) && (e = {
                                    Entries: [e],
                                    IsLose: !1
                                }, ControllerHolder_1.ControllerHolder.RoverlikeController.OpenRoverlikeGeneralObtainView(e))
                            })
                        }
                    }
                }
            })
        };
        this.nxv = () =>
        {
            this.TryInteractAction(() =>
            {
                var e;
                t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData();
                t && this.JUv && (e = this.uxv(), !(0 < (this.JUv.yo1 ?? 0)) || this.JUv.fz0 > e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_InsufficientFund") : ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueShopRefreshRequest(t.Id; e =>
                {
                    e && this.exv(e)
                }))
            })
        };
        this.sxv = () =>
        {
            var e = new RoverlikeGameShopGroupItem_1.RoverlikeGameShopGroupItem;
            return e.BindOnGridSelect(this.ixv), e.BindOnGridsRefreshed(this.tdS), e
        };
        this.tdS = e =>
        {
            0 !== this.xSf && this.ZUv === e && (e = this.zUv?.GetScrollItemByKey(e)?.GetGridNavigationItem(this.xSf)) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e, !0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.txv]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.LSc = new RoverlikeGameShopInfoItem_1.RoverlikeGameShopInfoItem;
        this.zao = new RoverlikeGameShopRefreshItem_1.RoverlikeGameShopRefreshItem;
        this.zUv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.sxv), await Promise.all([this.LSc.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.zao.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())]);
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData();
        e && (this.YUv = e.GetParamConfig()?.InsideCurrencyItemId ?? 0);
        this.lqe.SetCloseCallBack(this.I5t), 0 < this.YUv && await this.lqe.SetCurrencyItemList([this.YUv]);
        this.LSc.SetCurrencyContext(this.YUv);
        this.LSc.BindOnConfirm(this.rxv);
        this.zao.BindOnRefresh(this.nxv)
    }
    OnStart()
    {
        var e = this.OpenParam;
        e && (this.exv(e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeShopInfoUpdate; this.IlS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerCurrencyChange; this.yUv))
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeShopInfoUpdate; this.IlS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerCurrencyChange; this.yUv);
        this.JUv = void 0;
        this.xSf = 0;
        this.ZUv = void 0
    }
    exv(e)
    {
        this.JUv = e;
        var t = this.axv(e);
        t = (this.hxv(t); this.lxv(t); this.zUv.RefreshByData(t); this.LSc?.Refresh(this._xv(t)); this.uxv());
        i = 0 < (e.yo1 ?? 0);
        this.zao?.SetUiActive(i), i && this.zao?.Refresh(e.fz0 ?? 0, e.bmv ?? 0, e.yo1 ?? 0; this.YUv, t)
    }
    lxv(e)
    {
        for (const t of e)
            for (const i of t.Grids) i.IsSelected = i.IncId === this.xSf
    }
    axv(e)
    {
        var t = [];
        i = [];
        let r = 0;
        for (const l of e.wmv ?? [])
        {
            var o;
            s = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(l.Mfv);
            s && (s = s.Classify; o = {
                Data:
                {
                    IncId: l.w5n,
                    ShowItemId: l.Mfv,
                    Type: s,
                    FinalPrice: l.Tmv,
                    OriginalPrice: l.MBs,
                    IsBought: l.LJg,
                    IsSelected: !1
                },
                OriginalIndex: r
            }, (2 === s ? i : t).push(o), r++)
        }
        var e = this.cxv(t);
        h = this.cxv(i);
        n = [];
        return 0 < e.length && n.push(
        {
            GroupType: 1,
            TitleTextKey: "RoverRogue_BlessingWithEnhance",
            Grids: e
        }), 0 < h.length && n.push(
        {
            GroupType: 2,
            TitleTextKey: "RoverRogue_ShopItem",
            Grids: h
        }), n
    }
    cxv(e)
    {
        e = e.slice();
        return e.sort((e, t) =>
        {
            if (e.Data.IsBought !== t.Data.IsBought) return e.Data.IsBought ? 1 : -1;
            var i = e.Data.OriginalPrice !== e.Data.FinalPrice;
            r = t.Data.OriginalPrice !== t.Data.FinalPrice;
            if (i != r) return i ? -1 : 1;
            if (i && r)
            {
                if (e.Data.FinalPrice !== t.Data.FinalPrice) return e.Data.FinalPrice - t.Data.FinalPrice
            }
            else if (e.Data.OriginalPrice !== t.Data.OriginalPrice) return e.Data.OriginalPrice - t.Data.OriginalPrice;
            return e.OriginalIndex - t.OriginalIndex
        }), e.map(e => e.Data)
    }
    hxv(e)
    {
        var t = [];
        for (const i of e)
            for (const r of i.Grids) t.push(r);
        if (0 === t.length) this.xSf = 0;
        this.ZUv = void 0;
        else
        {
            if (0 !== this.xSf)
                for (const o of t)
                    if (o.IncId === this.xSf && !o.IsBought) return void(this.ZUv = o.Type);
            for (const s of t)
                if (!s.IsBought) return this.xSf = s.IncId, void(this.ZUv = s.Type);
            e = t[0];
            this.xSf = e.IncId;
            this.ZUv = e.Type
        }
    }
    _xv(e)
    {
        if (0 !== this.xSf)
            for (const t of e)
                for (const i of t.Grids)
                    if (i.IncId === this.xSf) return i
    }
    oxv(t)
    {
        var i = this.JUv;
        if (i)
        {
            for (const o of i.wmv ?? [])
                if (o.w5n === t)
                {
                    o.LJg = !0;
                    break
                } var r = i.Lmv ?? [];
            let e = !1;
            for (const s of r)
                if (s === t)
                {
                    e = !0;
                    break
                } e || (r.push(t); i.Lmv = r);
            this.exv(i)
        }
    }
    uxv()
    {
        return ModelManager_1.ModelManager.RoverlikeModel.Gold ?? 0
    }
}
exports.RoverlikeGameShopView = RoverlikeGameShopView;
//# sourceMappingURL=RoverlikeGameShopView.js.map
