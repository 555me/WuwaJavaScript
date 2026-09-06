"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantSystemCollectView = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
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
        this.W3y = Protocol_1.Aki.Protocol.VMy.Proto_Fire;
        this._Xe = 0;
        this.K3y = -1;
        this.Q3y = 1;
        this.s4e = void 0;
        this.H3e = void 0;
        this.Qyi = void 0;
        this.Y3y = void 0;
        this.nfS = void 0;
        this.SYy = void 0;
        this.MYy = !1;
        this.EYy = void 0;
        this.IYy = !1;
        this.J3y = () =>
        {
            ControllerHolder_1.ControllerHolder.GiantController.OpenUnlockConditionView(this.W3y)
        };
        this.jbe = t =>
        {
            this.Z3y() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyPreMainlineWholeLock())) : this.e4y(t) ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyHighQualityLock())) : ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(t)
        };
        this.t4y = () =>
        {
            this.i4y(-1)
        };
        this.XRo = () =>
        {
            this.i4y(1)
        };
        this.n4y = () =>
        {
            var t = {
                EcoType: this.W3y,
                GuideOnly: !0
            };
            UiManager_1.UiManager.OpenView("GiantSystemQuestView", t)
        };
        this.s4y = () =>
        {
            var t;
            this.Z3y() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyPreMainlineWholeLock())) : (t = this.QuM()).size <= 0 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyNoDeliverableItem())) : this.o4y(t)
        };
        this.VsS = t =>
        {
            var i, e;
            void 0 !== this.SYy && void 0 !== t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (this.K3y = t.fAy, ModelManager_1.ModelManager.GiantModel.SetPendingPicEco(this.W3y); e = ModelManager_1.ModelManager.GiantModel.GetStableValue(this.W3y); i = this.M4y(e), t.v6c ? (this.MYy = !0; this.IYy = !1; this.EYy?.Remove(); this.EYy = TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.EYy = void 0;
                this.MYy && !this.IYy && this.LYy()
            }, GiantDefine_1.GiantDefine.LevelUpRewardWaitMs)) : (
            {
                Start: t,
                Span: i
            } = this.C4y(i); e = 0 < i ? Math.max(0, Math.min((e - t) / i, 1)) : 1; this.v4y(0); this.SYy.PlayAccumTo(e, GiantDefine_1.GiantDefine.GreenLevelUpTotalTime, () =>
            {
                this.CloseMe()
            })))
        };
        this.RYy = () =>
        {
            this.MYy && (this.IYy = !0)
        };
        this.wYy = () =>
        {
            this.MYy && this.IYy && this.LYy()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UISprite], [7, UE.UISprite], [8, UE.UIText], [9, UE.UIText], [10, UE.UIText], [11, UE.UIItem], [12, UE.UISprite], [13, UE.UIText], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UISprite], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIScrollViewWithScrollbarComponent], [20, UE.UIExtendToggle], [21, UE.UIItem], [22, UE.UIButtonComponent], [23, UE.UIText], [24, UE.UIScrollViewWithScrollbarComponent], [25, UE.UIExtendToggle], [26, UE.UIButtonComponent], [27, UE.UIButtonComponent], [28, UE.UIItem], [29, UE.UIItem], [30, UE.UIText], [31, UE.UIItem], [32, UE.UIText]];
        this.BtnBindInfo = [[4;
this.t4y], [5;
this.XRo], [26;
this.n4y], [27;
this.s4y]]
    }
    OnBeforeCreate()
    {
        var t = this.OpenParam;
        this.W3y = t.EcoType;
        this._Xe = t.IncId
    }
    async OnBeforeStartAsync()
    {
        this.Y3y = new GiantLockTipItem_1.GiantLockTipItem, await this.Y3y.Init(this.GetItem(28));
        this.Y3y.SetHelpCallback(this.J3y);
        var t = this.GetButton(27);
        void 0 !== t && (this.nfS = new GiantDeliverBtnItem_1.GiantDeliverBtnItem, await this.nfS.Init(t), RedDotController_1.RedDotController.BindRedDot("GiantDeliverable"; this.nfS.GetRedDotItem(), void 0; this.W3y))
    }
    OnStart()
    {
        var t = this.GetScrollViewWithScrollbar(24)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        void 0 !== t && (this.s4e = new GenericLayout_1.GenericLayout(t, () => new GiantCollectItemGrid_1.GiantCollectItemGrid));
        t = this.GetScrollViewWithScrollbar(19)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        void 0 !== t && (this.H3e = new GenericLayout_1.GenericLayout(t, () =>
        {
            var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return t.ShowReceivedCallBack = () => this.Q3y < this.a4y(), t
        }));
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.Qyi.SetHelpBtnActive(!1);
        this.SYy = new GiantBarTween_1.GiantBarTween(this.GetSprite(7); this.GetSprite(6));
        this.bl()
    }
    OnBeforeDestroy()
    {
        RedDotController_1.RedDotController.UnBindGivenUi("GiantDeliverable"; this.nfS?.GetRedDotItem(); this.W3y);
        this.nfS = void 0;
        this.EYy?.Remove();
        this.EYy = void 0;
        this.SYy?.Destroy();
        this.SYy = void 0, ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.OpenSystemBoardResultRequest(this.K3y; this._Xe)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnShowRewardView; this.RYy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCloseRewardView; this.wYy)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnShowRewardView; this.RYy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCloseRewardView; this.wYy)
    }
    bl()
    {
        var t = GiantDefine_1.GiantDefine.EcoDisplayConfigs[this.W3y];
        i = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y);
        this.Q3y = this.a4y();
        this.h4y(i);
        this.Kbe(t, i);
        this.l4y(t, i);
        this.Nqe();
        this.qYt(i);
        this._4y();
        this.KGt();
        this.jsS()
    }
    h4y(t)
    {
        var i = t === Protocol_1.Aki.Protocol.jMy.Z6n;
        t = t === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue;
        e = !t;
        this.GetItem(28)?.SetUIActive(i), i && this.Y3y?.SetTipText(GiantConfig_1.GiantConfig.GetEcoLockHintText(this.W3y));
        this.GetItem(29)?.SetUIActive(t);
        this.GetItem(21)?.SetUIActive(e);
        this.GetButton(22)?.RootUIComp.SetUIActive(!1);
        this.GetButton(27)?.RootUIComp.SetUIActive(e && !i);
        this.GetItem(18)?.SetUIActive(!t)
    }
    Kbe(t, i)
    {
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t.IconSpriteNormal);
        e = (this.TrySetSpriteByPath(e; this.GetSprite(2), !1), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t.IconSpriteActive));
        this.TrySetSpriteByPath(e; this.GetSprite(1), !1)
    }
    l4y(t, i)
    {
        var e = UE.Color.FromHex(t.OutlineColorHex);
        this.GetText(3)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(t.MindsetNameKey));
        this.c4y(3, e);
        this.BLl();
        this.d4y()
    }
    BLl()
    {
        var t = GiantConfig_1.GiantConfig.GetLevelUnlock(this.W3y; this.Q3y);
        i = this.a4y();
        i = this.Q3y < i || i >= this.f4y();
        e = (i ? t?.PostUnlockDesc1 : t?.PreUnlockDesc) ?? "";
        i = (i ? t?.PostUnlockDesc2 : "") ?? "";
        t = "" !== e;
        s = "" !== i;
        this.GetText(13)?.SetText(t ? GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(e) : "");
        this.GetSprite(12)?.SetUIActive(t);
        this.GetText(17)?.SetUIActive(s);
        this.GetSprite(16)?.SetUIActive(s);
        this.GetItem(14)?.SetUIActive(s), s && this.GetText(17)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(i));
        this.$sS()
    }
    $sS()
    {
        var t = this.Q3y >= this.f4y();
        i = t ? GiantConfig_1.GiantConfig.GetTextKeyTraitTitleMax() : GiantConfig_1.GiantConfig.GetTextKeyTraitTitleUpgrade();
        i = (this.GetText(32)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(i)), t ? GiantConfig_1.GiantConfig.GetRewardTitleOfferingText(this.W3y) : GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTextKeyRewardTitleUpgrade()));
        this.GetText(30)?.SetText(i)
    }
    d4y()
    {
        var t = this.a4y();
        t = this.Q3y < t || t >= this.f4y();
        i = this.GetSprite(12);
        e = this.GetSprite(16);
        s = this.GetText(13);
        r = this.GetText(17);
        i?.SetChangeColor(t, i.changeColor), e?.SetChangeColor(t, e.changeColor), s?.SetChangeColor(t, s.changeColor), r?.SetChangeColor(t, r.changeColor)
    }
    c4y(t, i)
    {
        this.GetText(t)?.SetFontOutlineColor(i)
    }
    qYt(t)
    {
        var t = t === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue;
        i = !t;
        t && this.GetText(10)?.SetUIActive(!1);
        this.GetScrollViewWithScrollbar(24)?.RootUIComp.SetUIActive(i), i ? this.m4y() : this.s4e?.RefreshByData([])
    }
    m4y()
    {
        const i = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue;
        var t = GiantConfig_1.GiantConfig.GetEcoItemIds(this.W3y).map(t => (
        {
            ItemId: t,
            IsLocked: this.e4y(t),
            IsDelivered: i,
            OnClick: this.jbe
        }));
        this.s4e?.RefreshByData(t)
    }
    KGt()
    {
        if (void 0 !== this.H3e)
        {
            var t = GiantConfig_1.GiantConfig.GetDeliveryReward(this.W3y);
            if (void 0 === t) this.H3e.RefreshByData([]);
            else
            {
                var i = ConfigManager_1.ConfigManager.RewardConfig;
                e = this.f4y();
                if (this.Q3y >= e)
                {
                    const s = i.GetDropPackagePreviewItemListByIdList([t.MaxLevelDropId]);
                    void this.H3e.RefreshByData(s)
                }
                else
                {
                    e = t.DropIds[this.Q3y - 1];
                    const s = i.GetDropPackagePreviewItemListByIdList([e ?? t.MaxLevelDropId]);
                    this.H3e.RefreshByData(s)
                }
            }
        }
    }
    f4y()
    {
        var t = GiantConfig_1.GiantConfig.GetEcoGoals(this.W3y).length;
        return 0 < t ? t + 1 : 1
    }
    a4y()
    {
        return this.M4y(ModelManager_1.ModelManager.GiantModel.GetStableValue(this.W3y))
    }
    C4y(t)
    {
        var i;
        e = GiantConfig_1.GiantConfig.GetEcoGoals(this.W3y);
        return t >= this.f4y() ?
        {
            Start: i = 0 < e.length ? e[e.length - 1] : 0,
            Span: 0 < (i = GiantConfig_1.GiantConfig.GetMaxStableValue(this.W3y) - i) ? i : 0
        } : (i = e[t - 1] ?? e[e.length - 1] ?? 0,
        {
            Start: e = 1 < t ? e[t - 2] ?? 0 : 0,
            Span: 0 < i - e ? i - e : i
        })
    }
    p4y(t, i, e, s)
    {
        var r = this.GetSprite(7);
        h = e <= 0;
        n = (this.GetItem(31)?.SetUIActive(!h), r?.SetUIActive(!0); this.GetSprite(6)?.SetUIActive(!0), 0 < i);
        h ? (r?.SetFillAmount(1); this.bYy(n ? 1 : 0, s)) : (h = Math.max(0, Math.min(t / e, 1)); n = n ? Math.max(0, Math.min((t + i) / e, 1)) : 0, r?.SetFillAmount(h); this.bYy(n, s))
    }
    bYy(t, i)
    {
        var e = this.GetSprite(6);
        void 0 !== e && (i && this.SYy ? this.SYy.PlayPreview(e, t, GiantDefine_1.GiantDefine.YellowPreviewTime) : (this.SYy?.KillPreview(); e.SetFillAmount(t)))
    }
    v4y(t)
    {
        var i = this.GetText(9);
        0 < t ? (i?.SetText("+" + t.toString()), i?.SetUIActive(!0)) : i?.SetUIActive(!1)
    }
    Nqe()
    {
        var t = this.a4y(),
            {
                Start: i,
                Span: e
            } = this.C4y(t);
        i = ModelManager_1.ModelManager.GiantModel.GetStableValue(this.W3y) - i;
        s = Math.max(0, Math.min(i, e));
        r = e <= 0;
        this.GetText(8)?.SetText("Lv." + t);
        this.GetText(10)?.SetText(r ? "MAX" : s + "/" + e);
        this.v4y(0);
        this.p4y(i, 0, e, !1)
    }
    y4y()
    {
        var t = this.Q3y,
            {
                Start: i,
                Span: e
            } = this.C4y(t);
        i = ModelManager_1.ModelManager.GiantModel.GetStableValue(this.W3y) - i;
        s = Math.max(0, Math.min(i, e));
        r = e <= 0;
        this.GetText(8)?.SetText("Lv." + t);
        this.GetText(10)?.SetText(r ? "MAX" : s + "/" + e);
        this.v4y(0);
        this.p4y(i, 0, e, !1)
    }
    Z3y()
    {
        return ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.Z6n
    }
    e4y(t)
    {
        return this.Z3y() || ModelManager_1.ModelManager.GiantModel.GetItemLocked(t)
    }
    QuM()
    {
        var i = new Map;
        if (!this.Z3y())
        {
            var t = ModelManager_1.ModelManager.InventoryModel;
            e = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.wJs;
            s = GiantConfig_1.GiantConfig.GetMaxDeliveryCount(this.W3y);
            r = new Map;
            for (const o of GiantConfig_1.GiantConfig.GetEcoItemIds(this.W3y))
                if (!this.e4y(o))
                {
                    var h = t.GetItemCountByConfigId(o);
                    if (!(h <= 0))
                    {
                        let t = h;
                        if (!e)
                        {
                            var n = GiantConfig_1.GiantConfig.GetItemQuality(o);
                            a = r.get(n) ?? s;
                            if ((t = Math.min(h, a)) <= 0) continue;
                            r.set(n, a - t)
                        }
                        i.set(o, t)
                    }
                }
        }
        return i
    }
    XuM()
    {
        return 0 < this.QuM().size
    }
    jsS()
    {
        this.GetButton(27)?.SetSelfInteractive(this.XuM())
    }
    M4y(t)
    {
        return GiantConfig_1.GiantConfig.GetEcoLevelByValue(this.W3y, t)
    }
    i4y(t)
    {
        t = this.Q3y + t;
        t < 1 || t > this.I4y() || (this.Q3y = t; this.PlayOrReplaySequence("Switch"); this._4y(); this.y4y(); this.BLl(); this.d4y(); this.KGt())
    }
    I4y()
    {
        return this.f4y()
    }
    _4y()
    {
        var t = this.I4y();
        this.GetButton(4)?.RootUIComp.SetUIActive(1 < this.Q3y);
        this.GetButton(5)?.RootUIComp.SetUIActive(this.Q3y < t)
    }
    o4y(t)
    {
        ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.wJs ? ControllerHolder_1.ControllerHolder.GiantController.SendGiantMaxLevelDeliveryItemRequest(this.W3y, t; this.VsS) : ControllerHolder_1.ControllerHolder.GiantController.SendGiantDeliveryItemRequest(this.W3y, t; this.VsS)
    }
    LYy()
    {
        this.MYy = !1;
        this.IYy = !1;
        this.EYy?.Remove();
        this.EYy = void 0;
        this.CloseMe()
    }
}
exports.GiantSystemCollectView = GiantSystemCollectView;
//# sourceMappingURL=GiantSystemCollectView.js.map
