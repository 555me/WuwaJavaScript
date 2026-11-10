"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPnlShop = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController");
LguiIntTween_1 = require("../../../../../Util/Lgui/LguiIntTween");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlPnlShopSlot_1 = require("./DangoBrawlPnlShopSlot");
class DangoBrawlPnlShop extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ActData = void 0;
        this.XXS = [];
        this.X8u = void 0;
        this.GMy = 0;
        this.l0u = void 0;
        this.YXS = void 0;
        this.zXS = 0;
        this.JXS = 0;
        this.ZXS = !1;
        this.eYS = new Set;
        this.m5M = 0;
        this.tYS = e =>
        {
            this.GetText(2)?.SetText(e.toString())
        };
        this.Qwv = () =>
        {
            this.Og()
        };
        this.Xwv = (e, t, i, s) =>
        {
            this.XXS[e]?.BindShopSlot(e; this.ActData)
        };
        this.Ywv = () =>
        {
            0 < this.eYS.size ? this.ZXS = !0 : this.iYS(!0);
            this.mkv()
        };
        this.fFo = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlBackpackShopRateView"; this.ActData.GetShopRoundConfigId())
        };
        this.FcC = () =>
        {
            if (!(DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || DangoBrawlPnlShop.C$S - this.m5M < 1e3 * DangoBrawlDefine_1.DangoBrawlConst.ShopRefreshCd))
            {
                let e = !1;
                var t;
                for (const i of this.ActData.ShopSlots)
                    if (!(0 < (i.mOs?.v9n ?? 0)) || !i.pBs)
                    {
                        e = !0;
                        break
                    } e ? (t = this.ActData.ShopRefreshCost; this.ActData.ShopCoin < t ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips004") : (this.m5M = DangoBrawlPnlShop.C$S, ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopRefresh())) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips005")
            }
        };
        this.tm = () =>
        {
            var e = this.B1y();
            t = this.ActData.ShopSlots;
            for (const s of this.XXS)
            {
                var i = s.MySlotIndex;
                i = 0 <= i && i < t.length ? t[i]?.mOs?._z0 ?? 0 : 0;
                s.SetSelected(0 < i && i === e)
            }
        };
        this.sjS = () =>
        {
            this.Jwv();
            this.mkv()
        };
        this.oYS = e =>
        {
            this.nYS(e)?.TryToggleLock()
        }
    }
    static get C$S()
    {
        return Date.now()
    }
    get wTv()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()
    }
    get sYS()
    {
        return this.GetItem(10)
    }
    get zao()
    {
        return this.GetButton(4)
    }
    get HitItem()
    {
        return this.sYS
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIText], [13, UE.UIText], [14, UE.UIText], [15, UE.UIItem], [16, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.fFo], [4;
this.FcC]]
    }
    async OnBeforeStartAsync()
    {
        var e = this.OpenParam;
        void 0 !== e && (this.ActData = e, await this.PTv(); this.YXS = new LguiIntTween_1.LguiIntTween; this.YXS.BindUpdateTween(this.tYS); this.Og(); this.yWe())
    }
    OnBeforeDestroy()
    {
        this.Nmt();
        this.YXS?.Destroy();
        this.YXS = void 0
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.Qwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCoinUpdated; this.Ywv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.sjS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopToggleLock; this.oYS)
    }
    Nmt()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.Qwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCoinUpdated; this.Ywv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.sjS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopToggleLock; this.oYS)
    }
    SetRootSequencePlayer(e)
    {
        this.l0u = e
    }
    async PTv()
    {
        this.XXS = [];
        var e = [];
        for (const i of [5, 6, 7, 8, 9])
        {
            var t = new DangoBrawlPnlShopSlot_1.DangoBrawlPnlShopSlot;
            this.XXS.push(t), e.push(t.CreateThenShowByActorAsync(this.GetItem(i).GetOwner()))
        }
        await Promise.all(e)
    }
    Og()
    {
        this.T2e();
        this.iYS();
        this.Jwv();
        this.mkv()
    }
    T2e()
    {
        var e = this.ActData.GetShopRound();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "DangoBrawlBattleUIText_001", e)
    }
    iYS(e = !1)
    {
        var t = this.ActData.ShopCoin;
        i = t - this.zXS;
        e && 0 !== i ? this.YXS?.PlayTween(this.zXS, t, DangoBrawlDefine_1.DangoBrawlConst.CoinTweenDuring) : (this.YXS?.KillTween(); this.GetText(2)?.SetText(t.toString())), i < 0 && (this.GetText(13)?.SetText(i.toString()); this.l0u?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackGlodDown));
        this.zXS = t
    }
    Jwv()
    {
        for (let e = 0; e < this.XXS.length; e++) this.XXS[e].BindShopSlot(e; this.ActData)
    }
    mkv()
    {
        var e = this.ActData.InstBase?.az0 ?? 0;
        t = this.ActData.ShopRefreshCost;
        let i;
        i = e < t ? "FF6767FF" : "FFFFFFFF";
        this.GetText(12)?.SetColor(UE.Color.FromHex(i));
        this.GetText(12)?.SetText(t.toString())
    }
    aYS(e, t, i)
    {
        e !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && void 0 !== this.X8u && void 0 !== t && (e = Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
        {
            ItemId: t.GetConfigId(),
            ItemUid: e,
            From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Shop,
            GridItem: t.GetRootItem(),
            GridSize: 136,
            ChangeY: this.GMy,
            ShowCombine: !0,
            OperationMode: i
        }); this.X8u.RefreshAndShow(e))
    }
    GetGoldItem()
    {
        return this.GetText(2)
    }
    GetGoodsSlotRootItem(e)
    {
        if (!(e < 0 || e >= this.XXS.length)) return this.XXS[e].GetRootItem()
    }
    SetRefreshBtnInteractive(e)
    {
        this.zao?.SetSelfInteractive(e)
    }
    B1y()
    {
        var e = this.wTv?.GetContext().GetSelection();
        return e?.Source === DangoBrawlDefine_1.EDragSourceKind.Shop ? e.Id : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    nYS(e)
    {
        if (!(e <= 0))
        {
            var t = this.ActData.ShopSlots;
            for (const s of this.XXS)
            {
                var i = s.MySlotIndex;
                if ((0 <= i && i < t.length ? t[i]?.mOs?._z0 ?? 0 : 0) === e) return s
            }
        }
    }
    SetItemTips(e)
    {
        this.X8u = e
    }
    SetOffsetY(e)
    {
        this.GMy = e
    }
    SetSellRaycastActive(e)
    {
        this.GetItem(16)?.SetUIActive(e)
    }
    UpdateSellPanelInfo(e)
    {
        var t;
        0 < e && (t = DangoBrawlUtil_1.DangoBrawlUtil.IsItemBlockSell(e); this.GetItem(15)?.SetUIActive(!t), t || (e = DangoBrawlUtil_1.DangoBrawlUtil.GetSellPrice(e); this.GetText(11)?.SetText(e.toString())); e = t ? DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewSellTxt01 : DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewSellTxt02, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), e))
    }
    RefreshItemTips(e, t)
    {
        this.aYS(e; this.nYS(e), t)
    }
    BeginSellCoinHold()
    {
        var e = ++this.JXS;
        return this.eYS.add(e), e
    }
    BeginCoinHoldWithFlush()
    {
        var e = ++this.JXS;
        return this.eYS.add(e);
        this.ZXS = !0, e
    }
    EndSellCoinHold(e, t)
    {
        this.eYS.delete(e), 0 < this.eYS.size ? t && (this.ZXS = !0) : (e = t && this.ZXS; this.ZXS = !1, e && this.iYS(!0))
    }
}
exports.DangoBrawlPnlShop = DangoBrawlPnlShop;
//# sourceMappingURL=DangoBrawlPnlShop.js.map
