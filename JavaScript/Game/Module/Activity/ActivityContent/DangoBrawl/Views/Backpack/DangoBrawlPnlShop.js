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
        this.J1M = [];
        this.X8u = void 0;
        this.GMy = 0;
        this.l0u = void 0;
        this.Z1M = void 0;
        this.e_M = 0;
        this.t_M = 0;
        this.i_M = !1;
        this.r_M = new Set;
        this.saE = 0;
        this.o_M = e =>
        {
            this.GetText(2)?.SetText(e.toString())
        };
        this.Qwv = () =>
        {
            this.Og()
        };
        this.Xwv = (e, t, i, s) =>
        {
            this.J1M[e]?.BindShopSlot(e; this.ActData)
        };
        this.Ywv = () =>
        {
            0 < this.r_M.size ? this.i_M = !0 : this.n_M(!0);
            this.mkv()
        };
        this.fFo = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlBackpackShopRateView"; this.ActData.GetShopRoundConfigId())
        };
        this.FcC = () =>
        {
            if (!(DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || DangoBrawlPnlShop.ysM - this.saE < 1e3 * DangoBrawlDefine_1.DangoBrawlConst.ShopRefreshCd))
            {
                let e = !1;
                var t;
                for (const i of this.ActData.ShopSlots)
                    if (!(0 < (i.mOs?.v9n ?? 0)) || !i.pBs)
                    {
                        e = !0;
                        break
                    } e ? (t = this.ActData.ShopRefreshCost; this.ActData.ShopCoin < t ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips004") : (this.saE = DangoBrawlPnlShop.ysM, ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopRefresh())) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips005")
            }
        };
        this.tm = () =>
        {
            var e = this.B1y();
            t = this.ActData.ShopSlots;
            for (const s of this.J1M)
            {
                var i = s.MySlotIndex;
                i = 0 <= i && i < t.length ? t[i]?.mOs?._z0 ?? 0 : 0;
                s.SetSelected(0 < i && i === e)
            }
        };
        this.lnM = () =>
        {
            this.Jwv();
            this.mkv()
        };
        this.a_M = e =>
        {
            this.h_M(e)?.TryToggleLock()
        }
    }
    static get ysM()
    {
        return Date.now()
    }
    get wTv()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()
    }
    get l_M()
    {
        return this.GetItem(10)
    }
    get zao()
    {
        return this.GetButton(4)
    }
    get HitItem()
    {
        return this.l_M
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
        void 0 !== e && (this.ActData = e, await this.PTv(); this.Z1M = new LguiIntTween_1.LguiIntTween; this.Z1M.BindUpdateTween(this.o_M); this.Og(); this.yWe())
    }
    OnBeforeDestroy()
    {
        this.Nmt();
        this.Z1M?.Destroy();
        this.Z1M = void 0
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.Qwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCoinUpdated; this.Ywv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.lnM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopToggleLock; this.a_M)
    }
    Nmt()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.Qwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCoinUpdated; this.Ywv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.lnM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopToggleLock; this.a_M)
    }
    SetRootSequencePlayer(e)
    {
        this.l0u = e
    }
    async PTv()
    {
        this.J1M = [];
        var e = [];
        for (const i of [5, 6, 7, 8, 9])
        {
            var t = new DangoBrawlPnlShopSlot_1.DangoBrawlPnlShopSlot;
            this.J1M.push(t), e.push(t.CreateThenShowByActorAsync(this.GetItem(i).GetOwner()))
        }
        await Promise.all(e)
    }
    Og()
    {
        this.T2e();
        this.n_M();
        this.Jwv();
        this.mkv()
    }
    T2e()
    {
        var e = this.ActData.GetShopRound();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "DangoBrawlBattleUIText_001", e)
    }
    n_M(e = !1)
    {
        var t = this.ActData.ShopCoin;
        i = t - this.e_M;
        e && 0 !== i ? this.Z1M?.PlayTween(this.e_M, t, DangoBrawlDefine_1.DangoBrawlConst.CoinTweenDuring) : (this.Z1M?.KillTween(); this.GetText(2)?.SetText(t.toString())), i < 0 && (this.GetText(13)?.SetText(i.toString()); this.l0u?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackGlodDown));
        this.e_M = t
    }
    Jwv()
    {
        for (let e = 0; e < this.J1M.length; e++) this.J1M[e].BindShopSlot(e; this.ActData)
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
    __M(e, t, i)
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
        if (!(e < 0 || e >= this.J1M.length)) return this.J1M[e].GetRootItem()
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
    h_M(e)
    {
        if (!(e <= 0))
        {
            var t = this.ActData.ShopSlots;
            for (const s of this.J1M)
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
        this.__M(e; this.h_M(e), t)
    }
    BeginSellCoinHold()
    {
        var e = ++this.t_M;
        return this.r_M.add(e), e
    }
    BeginCoinHoldWithFlush()
    {
        var e = ++this.t_M;
        return this.r_M.add(e);
        this.i_M = !0, e
    }
    EndSellCoinHold(e, t)
    {
        this.r_M.delete(e), 0 < this.r_M.size ? t && (this.i_M = !0) : (e = t && this.i_M; this.i_M = !1, e && this.n_M(!0))
    }
}
exports.DangoBrawlPnlShop = DangoBrawlPnlShop;
//# sourceMappingURL=DangoBrawlPnlShop.js.map
