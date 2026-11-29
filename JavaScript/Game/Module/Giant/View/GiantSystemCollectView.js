"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantSystemCollectView = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../Ui/UiManager");
CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
RedDotController_1 = require("../../../RedDot/RedDotController");
GiantConfig_1 = require("../GiantConfig");
GiantDefine_1 = require("../GiantDefine");
GiantBarTween_1 = require("./GiantBarTween");
GiantCollectItemGrid_1 = require("./GiantCollectItemGrid");
GiantDeliverBtnItem_1 = require("./GiantDeliverBtnItem");
GiantLockTipItem_1 = require("./GiantLockTipItem");
class GiantSystemCollectView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.r$y = Protocol_1.Aki.Protocol.Eby.Proto_Fire;
        this._Xe = 0;
        this.o$y = -1;
        this.n$y = 1;
        this.s4e = void 0;
        this.H3e = void 0;
        this.Qyi = void 0;
        this.a$y = void 0;
        this.TxS = void 0;
        this.d1S = void 0;
        this.l$y = () =>
        {
            ControllerHolder_1.ControllerHolder.GiantController.OpenUnlockConditionView(this.r$y)
        };
        this.jbe = i =>
        {
            this._$y() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyPreMainlineWholeLock())) : this.u$y(i) ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyHighQualityLock())) : ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(i)
        };
        this.c$y = () =>
        {
            this.d$y(-1)
        };
        this.XRo = () =>
        {
            this.d$y(1)
        };
        this.f$y = () =>
        {
            var i = {
                EcoType: this.r$y,
                GuideOnly: !0
            };
            UiManager_1.UiManager.OpenView("GiantSystemQuestView", i)
        };
        this.C$y = () =>
        {
            var i;
            this._$y() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyPreMainlineWholeLock())) : (i = this.u6M()).size <= 0 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyNoDeliverableItem())) : this.g$y(i)
        };
        this.ByS = i =>
        {
            void 0 !== this.d1S && void 0 !== i && i.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (this.o$y = i.Vqy, ModelManager_1.ModelManager.GiantModel.SetPendingPicEco(this.r$y); this.CloseMe())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UISprite], [7, UE.UISprite], [8, UE.UIText], [9, UE.UIText], [10, UE.UIText], [11, UE.UIItem], [12, UE.UISprite], [13, UE.UIText], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UISprite], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIScrollViewWithScrollbarComponent], [20, UE.UIExtendToggle], [21, UE.UIItem], [22, UE.UIButtonComponent], [23, UE.UIText], [24, UE.UIScrollViewWithScrollbarComponent], [25, UE.UIExtendToggle], [26, UE.UIButtonComponent], [27, UE.UIButtonComponent], [28, UE.UIItem], [29, UE.UIItem], [30, UE.UIText], [31, UE.UIItem], [32, UE.UIText]];
        this.BtnBindInfo = [[4;
this.c$y], [5;
this.XRo], [26;
this.f$y], [27;
this.C$y]]
    }
    OnBeforeCreate()
    {
        var i = this.OpenParam;
        this.r$y = i.EcoType;
        this._Xe = i.IncId
    }
    async OnBeforeStartAsync()
    {
        this.a$y = new GiantLockTipItem_1.GiantLockTipItem, await this.a$y.Init(this.GetItem(28));
        this.a$y.SetHelpCallback(this.l$y);
        var i = this.GetButton(27);
        void 0 !== i && (this.TxS = new GiantDeliverBtnItem_1.GiantDeliverBtnItem, await this.TxS.Init(i), RedDotController_1.RedDotController.BindRedDot("GiantDeliverable"; this.TxS.GetRedDotItem(), void 0; this.r$y))
    }
    OnStart()
    {
        var i = this.GetScrollViewWithScrollbar(24)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        void 0 !== i && (this.s4e = new GenericLayout_1.GenericLayout(i, () => new GiantCollectItemGrid_1.GiantCollectItemGrid));
        i = this.GetScrollViewWithScrollbar(19)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        void 0 !== i && (this.H3e = new GenericLayout_1.GenericLayout(i, () =>
        {
            var i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return i.ShowReceivedCallBack = () => this.n$y < this.p$y(), i
        }));
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.Qyi.SetHelpBtnActive(!1);
        this.d1S = new GiantBarTween_1.GiantBarTween(this.GetSprite(7); this.GetSprite(6));
        this.bl()
    }
    OnBeforeDestroy()
    {
        RedDotController_1.RedDotController.UnBindGivenUi("GiantDeliverable"; this.TxS?.GetRedDotItem(); this.r$y);
        this.TxS = void 0;
        this.d1S?.Destroy();
        this.d1S = void 0, ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.OpenSystemBoardResultRequest(this.o$y; this._Xe)
    }
    bl()
    {
        var i = GiantDefine_1.GiantDefine.EcoDisplayConfigs[this.r$y];
        t = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.r$y);
        this.n$y = this.p$y();
        this.v$y(t);
        this.Kbe(i, t);
        this.y$y(i, t);
        this.Nqe();
        this.qYt(t);
        this.S$y();
        this.KGt();
        this.GyS()
    }
    v$y(i)
    {
        var t = i === Protocol_1.Aki.Protocol.Tby.Z6n;
        i = i === Protocol_1.Aki.Protocol.Tby.Proto_MaxStableValue;
        e = !i;
        this.GetItem(28)?.SetUIActive(t), t && this.a$y?.SetTipText(GiantConfig_1.GiantConfig.GetEcoLockHintText(this.r$y));
        this.GetItem(29)?.SetUIActive(i);
        this.GetItem(21)?.SetUIActive(e);
        this.GetButton(22)?.RootUIComp.SetUIActive(!1);
        this.GetButton(27)?.RootUIComp.SetUIActive(e && !t);
        this.GetItem(18)?.SetUIActive(!i)
    }
    Kbe(i, t)
    {
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i.IconSpriteNormal);
        e = (this.TrySetSpriteByPath(e; this.GetSprite(2), !1), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i.IconSpriteActive));
        this.TrySetSpriteByPath(e; this.GetSprite(1), !1)
    }
    y$y(i, t)
    {
        var e = UE.Color.FromHex(i.OutlineColorHex);
        this.GetText(3)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(i.MindsetNameKey));
        this.E$y(3, e);
        this.BLl();
        this.I$y()
    }
    BLl()
    {
        var i = GiantConfig_1.GiantConfig.GetLevelUnlock(this.r$y; this.n$y);
        t = this.p$y();
        t = this.n$y < t || t >= this.w$y();
        e = (t ? i?.PostUnlockDesc1 : i?.PreUnlockDesc) ?? "";
        t = (t ? i?.PostUnlockDesc2 : "") ?? "";
        i = "" !== e;
        s = "" !== t;
        this.GetText(13)?.SetText(i ? GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(e) : "");
        this.GetSprite(12)?.SetUIActive(i);
        this.GetText(17)?.SetUIActive(s);
        this.GetSprite(16)?.SetUIActive(s);
        this.GetItem(14)?.SetUIActive(s), s && this.GetText(17)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(t));
        this.OyS()
    }
    OyS()
    {
        var i = this.n$y >= this.w$y();
        t = i ? GiantConfig_1.GiantConfig.GetTextKeyTraitTitleMax() : GiantConfig_1.GiantConfig.GetTextKeyTraitTitleUpgrade();
        t = (this.GetText(32)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(t)), i ? GiantConfig_1.GiantConfig.GetRewardTitleOfferingText(this.r$y) : GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTextKeyRewardTitleUpgrade()));
        this.GetText(30)?.SetText(t)
    }
    I$y()
    {
        var i = this.p$y();
        i = this.n$y < i || i >= this.w$y();
        t = this.GetSprite(12);
        e = this.GetSprite(16);
        s = this.GetText(13);
        r = this.GetText(17);
        t?.SetChangeColor(i, t.changeColor), e?.SetChangeColor(i, e.changeColor), s?.SetChangeColor(i, s.changeColor), r?.SetChangeColor(i, r.changeColor)
    }
    E$y(i, t)
    {
        this.GetText(i)?.SetFontOutlineColor(t)
    }
    qYt(i)
    {
        var i = i === Protocol_1.Aki.Protocol.Tby.Proto_MaxStableValue;
        t = !i;
        i && this.GetText(10)?.SetUIActive(!1);
        this.GetScrollViewWithScrollbar(24)?.RootUIComp.SetUIActive(t), t ? this.T$y() : this.s4e?.RefreshByData([])
    }
    T$y()
    {
        const t = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.r$y) === Protocol_1.Aki.Protocol.Tby.Proto_MaxStableValue;
        var i = GiantConfig_1.GiantConfig.GetEcoItemIds(this.r$y).map(i => (
        {
            ItemId: i,
            IsLocked: this.u$y(i),
            IsDelivered: t,
            OnClick: this.jbe
        }));
        this.s4e?.RefreshByData(i)
    }
    KGt()
    {
        if (void 0 !== this.H3e)
        {
            var i = GiantConfig_1.GiantConfig.GetDeliveryReward(this.r$y);
            if (void 0 === i) this.H3e.RefreshByData([]);
            else
            {
                var t = ConfigManager_1.ConfigManager.RewardConfig;
                e = this.w$y();
                if (this.n$y >= e)
                {
                    const s = t.GetDropPackagePreviewItemListByIdList([i.MaxLevelDropId]);
                    void this.H3e.RefreshByData(s)
                }
                else
                {
                    e = i.DropIds[this.n$y - 1];
                    const s = t.GetDropPackagePreviewItemListByIdList([e ?? i.MaxLevelDropId]);
                    this.H3e.RefreshByData(s)
                }
            }
        }
    }
    w$y()
    {
        var i = GiantConfig_1.GiantConfig.GetEcoGoals(this.r$y).length;
        return 0 < i ? i + 1 : 1
    }
    p$y()
    {
        return this.U$y(ModelManager_1.ModelManager.GiantModel.GetStableValue(this.r$y))
    }
    L$y(i)
    {
        var t;
        e = GiantConfig_1.GiantConfig.GetEcoGoals(this.r$y);
        return i >= this.w$y() ?
        {
            Start: t = 0 < e.length ? e[e.length - 1] : 0,
            Span: 0 < (t = GiantConfig_1.GiantConfig.GetMaxStableValue(this.r$y) - t) ? t : 0
        } : (t = e[i - 1] ?? e[e.length - 1] ?? 0,
        {
            Start: e = 1 < i ? e[i - 2] ?? 0 : 0,
            Span: 0 < t - e ? t - e : t
        })
    }
    b$y(i, t, e, s)
    {
        var r = this.GetSprite(7);
        h = e <= 0;
        a = (this.GetItem(31)?.SetUIActive(!h), r?.SetUIActive(!0); this.GetSprite(6)?.SetUIActive(!0), 0 < t);
        h ? (r?.SetFillAmount(1); this.S1S(a ? 1 : 0, s)) : (h = Math.max(0, Math.min(i / e, 1)); a = a ? Math.max(0, Math.min((i + t) / e, 1)) : 0, r?.SetFillAmount(h); this.S1S(a, s))
    }
    S1S(i, t)
    {
        var e = this.GetSprite(6);
        void 0 !== e && (t && this.d1S ? this.d1S.PlayPreview(e, i, GiantDefine_1.GiantDefine.YellowPreviewTime) : (this.d1S?.KillPreview(); e.SetFillAmount(i)))
    }
    P$y(i)
    {
        var t = this.GetText(9);
        0 < i ? (t?.SetText("+" + i.toString()), t?.SetUIActive(!0)) : t?.SetUIActive(!1)
    }
    Nqe()
    {
        var i = this.p$y(),
            {
                Start: t,
                Span: e
            } = this.L$y(i);
        t = ModelManager_1.ModelManager.GiantModel.GetStableValue(this.r$y) - t;
        s = Math.max(0, Math.min(t, e));
        r = e <= 0;
        this.GetText(8)?.SetText("Lv." + i);
        this.GetText(10)?.SetText(r ? "MAX" : s + "/" + e);
        this.P$y(0);
        this.b$y(t, 0, e, !1)
    }
    D$y()
    {
        var i = this.n$y,
            {
                Start: t,
                Span: e
            } = this.L$y(i);
        t = ModelManager_1.ModelManager.GiantModel.GetStableValue(this.r$y) - t;
        s = Math.max(0, Math.min(t, e));
        r = e <= 0;
        this.GetText(8)?.SetText("Lv." + i);
        this.GetText(10)?.SetText(r ? "MAX" : s + "/" + e);
        this.P$y(0);
        this.b$y(t, 0, e, !1)
    }
    _$y()
    {
        return ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.r$y) === Protocol_1.Aki.Protocol.Tby.Z6n
    }
    u$y(i)
    {
        return this._$y() || ModelManager_1.ModelManager.GiantModel.GetItemLocked(i)
    }
    u6M()
    {
        var t = new Map;
        if (!this._$y())
        {
            var i = ModelManager_1.ModelManager.InventoryModel;
            e = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.r$y) === Protocol_1.Aki.Protocol.Tby.wJs;
            s = GiantConfig_1.GiantConfig.GetMaxDeliveryCount(this.r$y);
            r = new Map;
            for (const n of GiantConfig_1.GiantConfig.GetEcoItemIds(this.r$y))
                if (!this.u$y(n))
                {
                    var h = i.GetItemCountByConfigId(n);
                    if (!(h <= 0))
                    {
                        let i = h;
                        if (!e)
                        {
                            var a = GiantConfig_1.GiantConfig.GetItemQuality(n);
                            o = r.get(a) ?? s;
                            if ((i = Math.min(h, o)) <= 0) continue;
                            r.set(a, o - i)
                        }
                        t.set(n, i)
                    }
                }
        }
        return t
    }
    c6M()
    {
        return 0 < this.u6M().size
    }
    GyS()
    {
        this.GetButton(27)?.SetSelfInteractive(this.c6M())
    }
    U$y(i)
    {
        return GiantConfig_1.GiantConfig.GetEcoLevelByValue(this.r$y, i)
    }
    d$y(i)
    {
        i = this.n$y + i;
        i < 1 || i > this.B$y() || (this.n$y = i; this.PlayOrReplaySequence("Switch"); this.S$y(); this.D$y(); this.BLl(); this.I$y(); this.KGt())
    }
    B$y()
    {
        return this.w$y()
    }
    S$y()
    {
        var i = this.B$y();
        this.GetButton(4)?.RootUIComp.SetUIActive(1 < this.n$y);
        this.GetButton(5)?.RootUIComp.SetUIActive(this.n$y < i)
    }
    g$y(i)
    {
        ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.r$y) === Protocol_1.Aki.Protocol.Tby.wJs ? ControllerHolder_1.ControllerHolder.GiantController.SendGiantMaxLevelDeliveryItemRequest(this.r$y, i; this.ByS) : ControllerHolder_1.ControllerHolder.GiantController.SendGiantDeliveryItemRequest(this.r$y, i; this.ByS)
    }
}
exports.GiantSystemCollectView = GiantSystemCollectView;
//# sourceMappingURL=GiantSystemCollectView.js.map
