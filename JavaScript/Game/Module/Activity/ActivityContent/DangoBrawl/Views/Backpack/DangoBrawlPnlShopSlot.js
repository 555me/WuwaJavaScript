"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPnlShopSlot = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
DangoBrawlRecommendUtil_1 = require("../../Util/DangoBrawlRecommendUtil");
DangoBrawlPnlShopSlotIcon_1 = require("./DangoBrawlPnlShopSlotIcon");
DangoBrawlViewCost_1 = require("./DangoBrawlViewCost");
class DangoBrawlPnlShopSlot extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Wim = void 0;
        this.wVi = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.E1y = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.RS = !1;
        this.hYS = !1;
        this.Zwv = void 0;
        this.gkv = void 0;
        this.$pt = void 0;
        this.lYS = e =>
        {
            this.Zwv?.ApplyLayerMode(e)
        };
        this.$jm = e =>
        {};
        this.vK1 = e =>
        {
            e === DangoBrawlDefine_1.DangoBrawlSeqKey.ShopItemRefresh && (this.hYS = !1)
        };
        this.ahh = () =>
        {
            var e = this.tbv();
            e?.mOs && this._YS(!e.pBs)
        };
        this.uYS = () =>
        {
            this.cYS()
        };
        this.K5S = e =>
        {
            this.cYS()
        };
        this.dYS = () =>
        {
            this.tbv()?.pBs || (this.tbv()?.mOs?._z0 ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId) !== this.E1y && (this.hYS = !0; this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.ShopItemRefresh))
        }
    }
    get MySlotIndex()
    {
        return this.wVi
    }
    GetConfigId()
    {
        return this.tbv()?.mOs?.v9n ?? 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.ahh]]
    }
    async OnBeforeStartAsync()
    {
        var e = [];
        e.push(this.ibv()), e.push(this.Ckv()), await Promise.all(e);
        this.yWe();
        this.kyr();
        this.Zwv?.ApplyLayerMode(!1)
    }
    OnBeforeDestroy()
    {
        this.SWe();
        this.jyr()
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.lYS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCoinUpdated; this.uYS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemGiveCoinNotify; this.K5S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.dYS)
    }
    SWe()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.lYS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCoinUpdated; this.uYS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemGiveCoinNotify; this.K5S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.dYS)
    }
    BindShopSlot(e, t)
    {
        this.wVi = e;
        this.Wim = t;
        this.E1y = this.tbv()?.mOs?._z0 ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.Og()
    }
    kyr()
    {
        this.jyr();
        var e = this.GetRootItem();
        e && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(e); this.$pt.BindOnStartSequenceEvent(this.$jm); this.$pt.BindOnEndSequenceEvent(this.vK1))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    SetSelected(e)
    {
        this.Zwv?.SetSelected(e)
    }
    tbv()
    {
        var e = this.Wim.ShopSlots;
        if (!(this.wVi < 0 || this.wVi >= e.length)) return e[this.wVi]
    }
    async ibv()
    {
        var e = new DangoBrawlPnlShopSlotIcon_1.DangoBrawlPnlShopSlotIcon;
        await (this.Zwv = e).CreateThenShowByActorAsync(this.GetItem(10).GetOwner());
        const t = this.GetItem(3);
        e.OnDragBegin = () => t?.SetUIActive(!1);
        e.OnDragEnd = () => t?.SetUIActive(!0);
        e.IsRefreshFxPlaying = () => this.hYS
    }
    async Ckv()
    {
        var e = new DangoBrawlViewCost_1.DangoBrawlViewCost;
        return (this.gkv = e).CreateThenShowByActorAsync(this.GetItem(7).GetOwner())
    }
    Og()
    {
        var e = this.tbv();
        t = e?.mOs;
        i = !!t && 0 < t.v9n;
        this.GetItem(0)?.SetUIActive(!i);
        this.GetItem(1)?.SetUIActive(i), i && e ? (this.Zwv?.BindData(t.v9n; this.wVi; this.Wim); this.Rxt(e.pBs); this.RGt(e.MBs, t.v9n); this.BGt(t.v9n); this.Uke(t.v9n); this.gkv?.BindData(t.v9n)) : this.Zwv?.OnSell()
    }
    cYS()
    {
        var e = this.tbv();
        e?.mOs && 0 < e.mOs.v9n && this.RGt(e.MBs, e.mOs.v9n)
    }
    Rxt(e)
    {
        this.GetItem(8)?.SetUIActive(e);
        this.GetItem(14)?.SetUIActive(e);
        this.GetItem(13)?.SetUIActive(!e), e && !this.RS && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.ShopItemLock);
        this.RS = e
    }
    RGt(e, t)
    {
        this.GetItem(5)?.SetUIActive(!0);
        this.GetText(6)?.SetText(e.toString());
        var i = this.Wim.InstBase?.az0 ?? 0;
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(t)?.Price ?? 0;
        s = 0 < t && e < t;
        i = i < e ? "FF6767FF" : s ? "FFF77EFF" : "FFFFFFFF";
        e = (this.GetText(6)?.SetColor(UE.Color.FromHex(i)); this.GetText(12));
        e?.SetUIActive(s), e?.SetText(t.toString())
    }
    Uke(e)
    {
        e = DangoBrawlRecommendUtil_1.DangoBrawlRecommendUtil.IsItemRecommended(e; this.Wim.GetRoleId(); this.Wim.InstBase?.e8n ?? 0; this.Wim.GetShopRound());
        this.GetItem(9)?.SetUIActive(e)
    }
    BGt(e)
    {
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(e);
        e && (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(e.Quality)?.ShopBackgroundColor) && this.GetSprite(2)?.SetColor(UE.Color.FromHex(e))
    }
    TryToggleLock()
    {
        var e = this.tbv();
        e?.mOs && this._YS(!e.pBs)
    }
    async _YS(e)
    {
        var t;
        DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || void 0 !== (t = this.tbv()?.mOs?._z0) && await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopLock(t, e) && this.tbv()?.mOs?._z0 === t && this.Rxt(e)
    }
}
exports.DangoBrawlPnlShopSlot = DangoBrawlPnlShopSlot;
//# sourceMappingURL=DangoBrawlPnlShopSlot.js.map
