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
        this._Lv = void 0;
        this.uLv = void 0;
        this.xSf = 0;
        this.cLv = void 0;
        this.lLv = 0;
        this.I5t = () =>
        {
            this.CloseMe()
        };
        this.DRv = e =>
        {
            e === this.lLv && this.uLv && this.dLv(this.uLv)
        };
        this.cpy = e =>
        {
            this.dLv(e), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_RefreshSuccess")
        };
        this.mLv = () =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.OpenGameInfoView()
        };
        this.gLv = e =>
        {
            this.xSf === e.IncId || (void 0 !== this.cLv && 0 !== this.xSf && this._Lv?.GetScrollItemByKey(this.cLv)?.SetGridSelected(this.xSf, !1); this.xSf = e.IncId; this.cLv = e.Type);
            this.LSc?.Refresh(e)
        };
        this.fLv = () =>
        {
            this.TryInteractAction(() =>
            {
                if (0 !== this.xSf)
                {
                    var i = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData();
                    if (i)
                    {
                        const o = this.xSf;
                        var r = this.ILv();
                        let e = void 0;
                        t = void 0;
                        for (const s of this.uLv?.J1v ?? [])
                            if (s.w5n === o)
                            {
                                e = s.Y1v;
                                t = s.Luv;
                                break
                            } if (void 0 === e || void 0 === t || e > r) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_InsufficientFund");
                        else
                        {
                            const h = t;
                            ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueShopBuyRequest(i.Id, o; e =>
                            {
                                e && (this.CLv(o); e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(h)) && 2 === e.Classify && e.ShowObtain && (e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetGainByIncId(o)) && (e = {
                                    Entries: [e],
                                    IsLose: !1
                                }, ControllerHolder_1.ControllerHolder.RoverlikeController.OpenRoverlikeGeneralObtainView(e))
                            })
                        }
                    }
                }
            })
        };
        this.pLv = () =>
        {
            this.TryInteractAction(() =>
            {
                var e;
                t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData();
                t && this.uLv && (e = this.ILv(), !(0 < (this.uLv.yo1 ?? 0)) || this.uLv.t_v > e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_InsufficientFund") : ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueShopRefreshRequest(t.Id; e =>
                {
                    e && this.dLv(e)
                }))
            })
        };
        this.vLv = () =>
        {
            var e = new RoverlikeGameShopGroupItem_1.RoverlikeGameShopGroupItem;
            return e.BindOnGridSelect(this.gLv), e.BindOnGridsRefreshed(this.v0y), e
        };
        this.v0y = e =>
        {
            0 !== this.xSf && this.cLv === e && (e = this._Lv?.GetScrollItemByKey(e)?.GetGridNavigationItem(this.xSf)) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e, !0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.mLv]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.LSc = new RoverlikeGameShopInfoItem_1.RoverlikeGameShopInfoItem;
        this.zao = new RoverlikeGameShopRefreshItem_1.RoverlikeGameShopRefreshItem;
        this._Lv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.vLv), await Promise.all([this.LSc.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.zao.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())]);
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData();
        e && (this.lLv = e.GetParamConfig()?.InsideCurrencyItemId ?? 0);
        this.lqe.SetCloseCallBack(this.I5t), 0 < this.lLv && await this.lqe.SetCurrencyItemList([this.lLv]);
        this.LSc.SetCurrencyContext(this.lLv);
        this.LSc.BindOnConfirm(this.fLv);
        this.zao.BindOnRefresh(this.pLv)
    }
    OnStart()
    {
        var e = this.OpenParam;
        e && (this.dLv(e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeShopInfoUpdate; this.cpy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerCurrencyChange; this.DRv))
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeShopInfoUpdate; this.cpy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerCurrencyChange; this.DRv);
        this.uLv = void 0;
        this.xSf = 0;
        this.cLv = void 0
    }
    dLv(e)
    {
        this.uLv = e;
        var t = this.yLv(e);
        t = (this.SLv(t); this.MLv(t); this._Lv.RefreshByData(t); this.LSc?.Refresh(this.ELv(t)); this.ILv());
        i = 0 < (e.yo1 ?? 0);
        this.zao?.SetUiActive(i), i && this.zao?.Refresh(e.t_v ?? 0, e.e_v ?? 0, e.yo1 ?? 0; this.lLv, t)
    }
    MLv(e)
    {
        for (const t of e)
            for (const i of t.Grids) i.IsSelected = i.IncId === this.xSf
    }
    yLv(e)
    {
        var t = [];
        i = [];
        let r = 0;
        for (const l of e.J1v ?? [])
        {
            var o;
            s = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(l.Luv);
            s && (s = s.Classify; o = {
                Data:
                {
                    IncId: l.w5n,
                    ShowItemId: l.Luv,
                    Type: s,
                    FinalPrice: l.Y1v,
                    OriginalPrice: l.MBs,
                    IsBought: l.LJg,
                    IsSelected: !1
                },
                OriginalIndex: r
            }, (2 === s ? i : t).push(o), r++)
        }
        var e = this.TLv(t);
        h = this.TLv(i);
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
    TLv(e)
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
    SLv(e)
    {
        var t = [];
        for (const i of e)
            for (const r of i.Grids) t.push(r);
        if (0 === t.length) this.xSf = 0;
        this.cLv = void 0;
        else
        {
            if (0 !== this.xSf)
                for (const o of t)
                    if (o.IncId === this.xSf && !o.IsBought) return void(this.cLv = o.Type);
            for (const s of t)
                if (!s.IsBought) return this.xSf = s.IncId, void(this.cLv = s.Type);
            e = t[0];
            this.xSf = e.IncId;
            this.cLv = e.Type
        }
    }
    ELv(e)
    {
        if (0 !== this.xSf)
            for (const t of e)
                for (const i of t.Grids)
                    if (i.IncId === this.xSf) return i
    }
    CLv(t)
    {
        var i = this.uLv;
        if (i)
        {
            for (const o of i.J1v ?? [])
                if (o.w5n === t)
                {
                    o.LJg = !0;
                    break
                } var r = i.Z1v ?? [];
            let e = !1;
            for (const s of r)
                if (s === t)
                {
                    e = !0;
                    break
                } e || (r.push(t); i.Z1v = r);
            this.dLv(i)
        }
    }
    ILv()
    {
        return ModelManager_1.ModelManager.RoverlikeModel.Gold ?? 0
    }
}
exports.RoverlikeGameShopView = RoverlikeGameShopView;
//# sourceMappingURL=RoverlikeGameShopView.js.map
