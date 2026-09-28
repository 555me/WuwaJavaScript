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
        this.J3y = () =>
        {
            ControllerHolder_1.ControllerHolder.GiantController.OpenUnlockConditionView(this.W3y)
        };
        this.jbe = i =>
        {
            this.Z3y() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyPreMainlineWholeLock())) : this.e4y(i) ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyHighQualityLock())) : ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(i)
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
            var i = {
                EcoType: this.W3y,
                GuideOnly: !0
            };
            UiManager_1.UiManager.OpenView("GiantSystemQuestView", i)
        };
        this.s4y = () =>
        {
            var i;
            this.Z3y() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyPreMainlineWholeLock())) : (i = this.QuM()).size <= 0 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyNoDeliverableItem())) : this.o4y(i)
        };
        this.VsS = i =>
        {
            void 0 !== this.SYy && void 0 !== i && i.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (this.K3y = i.fAy, ModelManager_1.ModelManager.GiantModel.SetPendingPicEco(this.W3y); this.CloseMe())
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
        var i = this.OpenParam;
        this.W3y = i.EcoType;
        this._Xe = i.IncId
    }
    async OnBeforeStartAsync()
    {
        this.Y3y = new GiantLockTipItem_1.GiantLockTipItem, await this.Y3y.Init(this.GetItem(28));
        this.Y3y.SetHelpCallback(this.J3y);
        var i = this.GetButton(27);
        void 0 !== i && (this.nfS = new GiantDeliverBtnItem_1.GiantDeliverBtnItem, await this.nfS.Init(i), RedDotController_1.RedDotController.BindRedDot("GiantDeliverable"; this.nfS.GetRedDotItem(), void 0; this.W3y))
    }
    OnStart()
    {
        var i = this.GetScrollViewWithScrollbar(24)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        void 0 !== i && (this.s4e = new GenericLayout_1.GenericLayout(i, () => new GiantCollectItemGrid_1.GiantCollectItemGrid));
        i = this.GetScrollViewWithScrollbar(19)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        void 0 !== i && (this.H3e = new GenericLayout_1.GenericLayout(i, () =>
        {
            var i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return i.ShowReceivedCallBack = () => this.Q3y < this.a4y(), i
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
        this.SYy?.Destroy();
        this.SYy = void 0, ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.OpenSystemBoardResultRequest(this.K3y; this._Xe)
    }
    bl()
    {
        var i = GiantDefine_1.GiantDefine.EcoDisplayConfigs[this.W3y];
        t = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y);
        this.Q3y = this.a4y();
        this.h4y(t);
        this.Kbe(i, t);
        this.l4y(i, t);
        this.Nqe();
        this.qYt(t);
        this._4y();
        this.KGt();
        this.jsS()
    }
    h4y(i)
    {
        var t = i === Protocol_1.Aki.Protocol.jMy.Z6n;
        i = i === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue;
        e = !i;
        this.GetItem(28)?.SetUIActive(t), t && this.Y3y?.SetTipText(GiantConfig_1.GiantConfig.GetEcoLockHintText(this.W3y));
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
    l4y(i, t)
    {
        var e = UE.Color.FromHex(i.OutlineColorHex);
        this.GetText(3)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(i.MindsetNameKey));
        this.c4y(3, e);
        this.BLl();
        this.d4y()
    }
    BLl()
    {
        var i = GiantConfig_1.GiantConfig.GetLevelUnlock(this.W3y; this.Q3y);
        t = this.a4y();
        t = this.Q3y < t || t >= this.f4y();
        e = (t ? i?.PostUnlockDesc1 : i?.PreUnlockDesc) ?? "";
        t = (t ? i?.PostUnlockDesc2 : "") ?? "";
        i = "" !== e;
        s = "" !== t;
        this.GetText(13)?.SetText(i ? GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(e) : "");
        this.GetSprite(12)?.SetUIActive(i);
        this.GetText(17)?.SetUIActive(s);
        this.GetSprite(16)?.SetUIActive(s);
        this.GetItem(14)?.SetUIActive(s), s && this.GetText(17)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(t));
        this.$sS()
    }
    $sS()
    {
        var i = this.Q3y >= this.f4y();
        t = i ? GiantConfig_1.GiantConfig.GetTextKeyTraitTitleMax() : GiantConfig_1.GiantConfig.GetTextKeyTraitTitleUpgrade();
        t = (this.GetText(32)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(t)), i ? GiantConfig_1.GiantConfig.GetRewardTitleOfferingText(this.W3y) : GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTextKeyRewardTitleUpgrade()));
        this.GetText(30)?.SetText(t)
    }
    d4y()
    {
        var i = this.a4y();
        i = this.Q3y < i || i >= this.f4y();
        t = this.GetSprite(12);
        e = this.GetSprite(16);
        s = this.GetText(13);
        r = this.GetText(17);
        t?.SetChangeColor(i, t.changeColor), e?.SetChangeColor(i, e.changeColor), s?.SetChangeColor(i, s.changeColor), r?.SetChangeColor(i, r.changeColor)
    }
    c4y(i, t)
    {
        this.GetText(i)?.SetFontOutlineColor(t)
    }
    qYt(i)
    {
        var i = i === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue;
        t = !i;
        i && this.GetText(10)?.SetUIActive(!1);
        this.GetScrollViewWithScrollbar(24)?.RootUIComp.SetUIActive(t), t ? this.m4y() : this.s4e?.RefreshByData([])
    }
    m4y()
    {
        const t = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue;
        var i = GiantConfig_1.GiantConfig.GetEcoItemIds(this.W3y).map(i => (
        {
            ItemId: i,
            IsLocked: this.e4y(i),
            IsDelivered: t,
            OnClick: this.jbe
        }));
        this.s4e?.RefreshByData(i)
    }
    KGt()
    {
        if (void 0 !== this.H3e)
        {
            var i = GiantConfig_1.GiantConfig.GetDeliveryReward(this.W3y);
            if (void 0 === i) this.H3e.RefreshByData([]);
            else
            {
                var t = ConfigManager_1.ConfigManager.RewardConfig;
                e = this.f4y();
                if (this.Q3y >= e)
                {
                    const s = t.GetDropPackagePreviewItemListByIdList([i.MaxLevelDropId]);
                    void this.H3e.RefreshByData(s)
                }
                else
                {
                    e = i.DropIds[this.Q3y - 1];
                    const s = t.GetDropPackagePreviewItemListByIdList([e ?? i.MaxLevelDropId]);
                    this.H3e.RefreshByData(s)
                }
            }
        }
    }
    f4y()
    {
        var i = GiantConfig_1.GiantConfig.GetEcoGoals(this.W3y).length;
        return 0 < i ? i + 1 : 1
    }
    a4y()
    {
        return this.M4y(ModelManager_1.ModelManager.GiantModel.GetStableValue(this.W3y))
    }
    C4y(i)
    {
        var t;
        e = GiantConfig_1.GiantConfig.GetEcoGoals(this.W3y);
        return i >= this.f4y() ?
        {
            Start: t = 0 < e.length ? e[e.length - 1] : 0,
            Span: 0 < (t = GiantConfig_1.GiantConfig.GetMaxStableValue(this.W3y) - t) ? t : 0
        } : (t = e[i - 1] ?? e[e.length - 1] ?? 0,
        {
            Start: e = 1 < i ? e[i - 2] ?? 0 : 0,
            Span: 0 < t - e ? t - e : t
        })
    }
    p4y(i, t, e, s)
    {
        var r = this.GetSprite(7);
        h = e <= 0;
        a = (this.GetItem(31)?.SetUIActive(!h), r?.SetUIActive(!0); this.GetSprite(6)?.SetUIActive(!0), 0 < t);
        h ? (r?.SetFillAmount(1); this.bYy(a ? 1 : 0, s)) : (h = Math.max(0, Math.min(i / e, 1)); a = a ? Math.max(0, Math.min((i + t) / e, 1)) : 0, r?.SetFillAmount(h); this.bYy(a, s))
    }
    bYy(i, t)
    {
        var e = this.GetSprite(6);
        void 0 !== e && (t && this.SYy ? this.SYy.PlayPreview(e, i, GiantDefine_1.GiantDefine.YellowPreviewTime) : (this.SYy?.KillPreview(); e.SetFillAmount(i)))
    }
    v4y(i)
    {
        var t = this.GetText(9);
        0 < i ? (t?.SetText("+" + i.toString()), t?.SetUIActive(!0)) : t?.SetUIActive(!1)
    }
    Nqe()
    {
        var i = this.a4y(),
            {
                Start: t,
                Span: e
            } = this.C4y(i);
        t = ModelManager_1.ModelManager.GiantModel.GetStableValue(this.W3y) - t;
        s = Math.max(0, Math.min(t, e));
        r = e <= 0;
        this.GetText(8)?.SetText("Lv." + i);
        this.GetText(10)?.SetText(r ? "MAX" : s + "/" + e);
        this.v4y(0);
        this.p4y(t, 0, e, !1)
    }
    y4y()
    {
        var i = this.Q3y,
            {
                Start: t,
                Span: e
            } = this.C4y(i);
        t = ModelManager_1.ModelManager.GiantModel.GetStableValue(this.W3y) - t;
        s = Math.max(0, Math.min(t, e));
        r = e <= 0;
        this.GetText(8)?.SetText("Lv." + i);
        this.GetText(10)?.SetText(r ? "MAX" : s + "/" + e);
        this.v4y(0);
        this.p4y(t, 0, e, !1)
    }
    Z3y()
    {
        return ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.Z6n
    }
    e4y(i)
    {
        return this.Z3y() || ModelManager_1.ModelManager.GiantModel.GetItemLocked(i)
    }
    QuM()
    {
        var t = new Map;
        if (!this.Z3y())
        {
            var i = ModelManager_1.ModelManager.InventoryModel;
            e = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.wJs;
            s = GiantConfig_1.GiantConfig.GetMaxDeliveryCount(this.W3y);
            r = new Map;
            for (const n of GiantConfig_1.GiantConfig.GetEcoItemIds(this.W3y))
                if (!this.e4y(n))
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
    XuM()
    {
        return 0 < this.QuM().size
    }
    jsS()
    {
        this.GetButton(27)?.SetSelfInteractive(this.XuM())
    }
    M4y(i)
    {
        return GiantConfig_1.GiantConfig.GetEcoLevelByValue(this.W3y, i)
    }
    i4y(i)
    {
        i = this.Q3y + i;
        i < 1 || i > this.I4y() || (this.Q3y = i; this.PlayOrReplaySequence("Switch"); this._4y(); this.y4y(); this.BLl(); this.d4y(); this.KGt())
    }
    I4y()
    {
        return this.f4y()
    }
    _4y()
    {
        var i = this.I4y();
        this.GetButton(4)?.RootUIComp.SetUIActive(1 < this.Q3y);
        this.GetButton(5)?.RootUIComp.SetUIActive(this.Q3y < i)
    }
    o4y(i)
    {
        ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.wJs ? ControllerHolder_1.ControllerHolder.GiantController.SendGiantMaxLevelDeliveryItemRequest(this.W3y, i; this.VsS) : ControllerHolder_1.ControllerHolder.GiantController.SendGiantDeliveryItemRequest(this.W3y, i; this.VsS)
    }
}
exports.GiantSystemCollectView = GiantSystemCollectView;
//# sourceMappingURL=GiantSystemCollectView.js.map
