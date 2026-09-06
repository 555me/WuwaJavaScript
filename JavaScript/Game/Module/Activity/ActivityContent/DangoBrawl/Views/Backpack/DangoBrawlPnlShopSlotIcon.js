"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPnlShopSlotIcon = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
InputMappingsDefine_1 = require("../../../../../../Ui/InputDistribute/InputMappingsDefine");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlGeneralStar_1 = require("../DangoBrawlGeneralStar");
DangoBrawlCombineGuideLineHost_1 = require("./DangoBrawlCombineGuideLineHost");
class DangoBrawlPnlShopSlotIcon extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Wim = void 0;
        this.ETt = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.wVi = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.aui = !1;
        this.NOS = !1;
        this.bzt = !1;
        this.Twf = [];
        this.RTv = [];
        this.$pt = void 0;
        this.VOS = void 0;
        this.HOS = void 0;
        this.IsRefreshFxPlaying = void 0;
        this.OnDragBegin = void 0;
        this.OnDragEnd = void 0;
        this.$jm = i =>
        {};
        this.vK1 = i =>
        {};
        this.GFo = i =>
        {
            var e;
            if (1 === i?.inputType) return void 0 === (e = this.tbv()) || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding(this.MyUid) || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfNoEnoughtCoin(e.MBs) ? void 0 : void this.wTv?.OnPointerClick(DangoBrawlDefine_1.EDragSourceKind.Shop, this, i.pointerPosition);
            this.bzt || this.k9a(i)
        };
        this.MR1 = i =>
        {
            var e = this.tbv();
            void 0 === i || !DangoBrawlUtil_1.DangoBrawlUtil.IsValidDragInput(i) || this.jOS || void 0 === e || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding(this.MyUid) || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfNoEnoughtCoin(e.MBs) || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || (this.bzt = !0; this.wTv?.OnPointerBeginDrag(DangoBrawlDefine_1.EDragSourceKind.Shop, this, i.pointerPosition))
        };
        this.Agt = i =>
        {
            void 0 !== i && DangoBrawlUtil_1.DangoBrawlUtil.IsValidDragInput(i) && !DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() && this.wTv?.OnPointerDrag(i.pointerPosition)
        };
        this.ER1 = i =>
        {
            this.bzt = !1, void 0 !== i && DangoBrawlUtil_1.DangoBrawlUtil.IsValidDragInput(i) && !DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() && this.wTv?.OnPointerEndDrag(i.pointerPosition)
        };
        this.ki1 = i =>
        {
            var e = this.wTv?.GetContext();
            t = this.wTv?.GetInputPlatform();
            this.jOS || t === DangoBrawlDefine_1.EInputPlatform.Mobile || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockHoverEffect() || (this.HOS?.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Hover, !0); this.MyUid <= 0) || (e?.SetHoveredItem(DangoBrawlDefine_1.EDragSourceKind.Shop; this.MyUid); this.$OS(!0))
        };
        this.sHm = i =>
        {
            var e = this.wTv?.GetContext();
            this.jOS || (this.HOS?.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Hover, !1), e?.ClearHoveredItemIfMatch(DangoBrawlDefine_1.EDragSourceKind.Shop; this.MyUid), (e = e?.GetSelection())?.Source === DangoBrawlDefine_1.EDragSourceKind.Shop && e.Id === this.MyUid) || this.$OS(!1)
        };
        this.WOS = i =>
        {
            var e;
            this.NOS || (0 < (e = this.MyUid) && void 0 !== this.HOS && (this.HOS.IsShowing ? this.m7?.RegisterLineOwner(e, this) : this.m7?.UnregisterLineOwner(e, this)); this.HOS?.RefreshAnglesAndPartners())
        };
        this.KOS = () =>
        {
            this.HOS?.RebuildShowing()
        };
        this.QOS = (i, e) =>
        {
            this.HOS?.RebuildShowing()
        };
        this.XOS = (i, e) =>
        {
            this.HOS?.RebuildShowing()
        }
    }
    get jOS()
    {
        return this.IsRefreshFxPlaying?.() ?? !1
    }
    get wTv()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()
    }
    get m7()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()
    }
    get YOS()
    {
        return this.GetTexture(10)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UITexture], [4, UE.UIDraggableComponent], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UITexture]]
    }
    OnStart()
    {
        this.yWe();
        this.zOS()
    }
    OnBeforeDestroy()
    {
        this.JOS();
        this.Nmt();
        this.ZOS();
        this.jyr()
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.KOS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.QOS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.QOS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.XOS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.KOS);
        var i = this.GetExtendToggle(0);
        i = (void 0 !== i && (i.OnPointEnterCallBack.Bind(this.ki1), i.OnPointExitCallBack.Bind(this.sHm)); this.GetDraggable(4));
        void 0 !== i && (i.OnPointerUpCallBack.Bind(this.GFo), i.OnPointerBeginDragCallBack.Bind(this.MR1), i.OnPointerDragCallBack.Bind(this.Agt), i.OnPointerEndDragCallBack.Bind(this.ER1))
    }
    Nmt()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.KOS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.QOS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.QOS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.XOS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.KOS);
        var i = this.GetExtendToggle(0);
        i = (void 0 !== i && (i.OnPointEnterCallBack.Unbind(), i.OnPointExitCallBack.Unbind()); this.GetDraggable(4));
        void 0 !== i && (i.OnPointerUpCallBack.Unbind(), i.OnPointerBeginDragCallBack.Unbind(), i.OnPointerDragCallBack.Unbind(), i.OnPointerEndDragCallBack.Unbind())
    }
    BindData(i, e, t)
    {
        i <= 0 || (this.ETt = i; this.wVi = e; this.Wim = t; e = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(i, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0); this.hki(e); this.YYl(e); this.Kbe(); this.qGt(); this.eqS(); this.kyr(); this.SetSelected(!1))
    }
    eqS()
    {
        this.ZOS();
        var i = this.GetItem(8);
        e = this.GetItem(7);
        void 0 === i || void 0 === e ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[ShopSlotIcon] InitCombineLines template or container null itemId=" + this.ETt) : (this.HOS = new DangoBrawlCombineGuideLineHost_1.DangoBrawlCombineGuideLineHost(this, DangoBrawlDefine_1.EDragSourceKind.Shop; this.Wim, i, e); this.m7?.RegisterLineOwner(this.MyUid, this); this.HOS.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Always, !DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode(!1)))
    }
    ZOS()
    {
        this.m7?.UnregisterLineOwner(this.HOS?.GetCachedUid() ?? 0, this);
        this.HOS?.Destroy();
        this.HOS = void 0
    }
    kyr()
    {
        this.jyr();
        var i = this.GetRootItem();
        void 0 !== i && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(i); this.$pt.BindOnStartSequenceEvent(this.$jm); this.$pt.BindOnEndSequenceEvent(this.vK1))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    SetSelected(i)
    {
        i ? this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.ItemDrop) : this.aui && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.ItemUnSelect);
        this.$OS(i);
        this.aui = i
    }
    $OS(i)
    {
        var e;
        i && (e = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(this.ETt, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0); this.obv(e));
        this.GetItem(5).SetUIActive(i)
    }
    MTv()
    {
        return this.GetItem(2).GetHeight()
    }
    hki(t)
    {
        var s = this.GetItem(2);
        r = this.GetItem(1);
        a = this.MTv();
        s.SetUIActive(!1);
        for (let e = 0; e < t.length; e++)
        {
            var n;
            h = t[e];
            h = new UE.Vector(h.ColIndex * a, -h.RowIndex * a, 0);
            let i = e < this.Twf.length ? this.Twf[e] : void 0;
            void 0 === i && (n = LguiUtil_1.LguiUtil.CopyItem(s, r); i = n; this.Twf.push(i));
            i.SetUIActive(!0);
            i.SetUIRelativeLocation(h)
        }
        for (let i = t.length; i < this.Twf.length; i++) this.Twf[i].SetUIActive(!1)
    }
    obv(e)
    {
        var t = this.GetItem(6);
        s = this.GetItem(5);
        r = this.MTv();
        t.SetUIActive(!1);
        for (let i = 0; i < e.length; i++)
        {
            var a = e[i];
            const h = new UE.Vector2D(a.ColIndex * r, -a.RowIndex * r);
            a = i < this.RTv.length ? this.RTv[i] : void 0;
            if (void 0 === a)
            {
                var n = LguiUtil_1.LguiUtil.CopyItem(t, s);
                n.SetUIActive(!0);
                const o = new DangoBrawlGeneralStar_1.DangoBrawlGeneralStar;
                o.CreateThenShowByActorAsync(n.GetOwner()).then(() =>
                {
                    o.SetUiRelativeLocation(h);
                    o.SetStarVisible(!1)
                });
                this.RTv.push(o)
            }
            else a.GetRootItem()?.SetUIActive(!0);
            a.SetUiRelativeLocation(h);
            a.SetStarVisible(!1)
        }
        for (let i = e.length; i < this.RTv.length; i++) this.RTv[i].GetRootItem()?.SetUIActive(!1)
    }
    qGt()
    {
        var i = this.GetTexture(3)?.GetOwner()?.GetComponentByClass(UE.UIEffectShadow.StaticClass());
        void 0 !== i && i.IsValid() && (i.shadowOffset = DangoBrawlUtil_1.DangoBrawlUtil.GetShadowOffset(DangoBrawlDefine_1.EDangoBrawlRotate.Direction0))
    }
    Kbe()
    {
        var i = this.GetTexture(3);
        e = this.GetDraggable(4);
        if (void 0 !== i && void 0 !== e)
        {
            e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ETt);
            if (void 0 !== e)
            {
                const s = this.ETt;
                var t = e.IconShopScale;
                i = (i.SetRelativeScale3D(new UE.Vector(t, t, t)); this.YOS?.SetRelativeScale3D(new UE.Vector(t, t, t)), e.IconRaycast);
                i && ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LGUIVertsData, (i, e) =>
                {
                    void 0 !== i && i.IsValid() && s === this.ETt && (i = void 0 === i.SourceAsset ? "" : UE.KismetSystemLibrary.GetPathName(i.SourceAsset); this.SetTextureByPath(i; this.GetTexture(3), void 0; i =>
                    {
                        i && s === this.ETt && this.GetTexture(3)?.SetSizeFromTexture()
                    }); this.SetTextureByPath(i; this.YOS, void 0; i =>
                    {
                        i && s === this.ETt && this.YOS?.SetSizeFromTexture()
                    }))
                })
            }
        }
    }
    YYl(i)
    {
        let e = 0;
        t = 0;
        for (const r of i) r.ColIndex > e && (e = r.ColIndex), r.RowIndex > t && (t = r.RowIndex);
        var i = this.MTv();
        s = this.GetRootItem();
        s?.SetWidth((e + 1) * i), s?.SetHeight((t + 1) * i)
    }
    ApplyLayerMode(i)
    {
        this.HOS?.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Always, !i)
    }
    tbv()
    {
        var i = this.Wim?.ShopServerData?.MyShopInfo?.DEs;
        if (!(void 0 === i || this.wVi < 0 || this.wVi >= i.length)) return i[this.wVi]
    }
    q9v()
    {
        var i = this.Wim?.ShopServerData?.MyShopInfo?.DEs;
        if (!(void 0 === i || this.wVi < 0 || this.wVi >= i.length))
        {
            i = i[this.wVi]?.mOs;
            if (void 0 !== i) return [i._z0, i.v9n]
        }
    }
    OnSell()
    {
        this.ZOS();
        this.jyr()
    }
    k9a(i)
    {
        let e = !1;
        switch (this.wTv?.GetInputPlatform())
        {
            case DangoBrawlDefine_1.EInputPlatform.Pc:
                e = 0 === i?.mouseButtonType;
                break;
            case DangoBrawlDefine_1.EInputPlatform.Mobile:
                e = i?.pointerID === InputMappingsDefine_1.touchIdMappings.Touch1
        }!e || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding(this.MyUid) || this.wTv?.GetContext().ToggleSelection(DangoBrawlDefine_1.EDragSourceKind.Shop; this.MyUid)
    }
    zOS()
    {
        this.JOS();
        this.VOS = TimerSystem_1.GameplayTimerSystem.Forever(this.WOS, TimerSystem_1.MIN_TIME)
    }
    JOS()
    {
        void 0 !== this.VOS && (TimerSystem_1.GameplayTimerSystem.Remove(this.VOS); this.VOS = void 0)
    }
    get MyUid()
    {
        return this.q9v()?.[0] ?? 0
    }
    get MyConfigId()
    {
        return this.q9v()?.[1] ?? 0
    }
    get MyType()
    {
        return DangoBrawlDefine_1.EDangoBrawlTemplateType.Item
    }
    get MyItemData()
    {}
    GetDraggableRootItem()
    {
        return this.GetRootItem()
    }
    SetDraggableRotation(i)
    {}
    SetDraggableActive(i)
    {}
    OnMoving()
    {}
    OnDragSourceBegin()
    {
        this.OnDragBegin?.();
        this.NOS = !0;
        this.HOS?.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Always, !1)
    }
    OnDragSourceEnd()
    {
        this.NOS = !1, 0 < this.MyUid && (this.m7?.RegisterLineOwner(this.MyUid, this); this.HOS?.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Always, !DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode(!1)));
        this.OnDragEnd?.()
    }
    GetOwnerUid()
    {
        return this.MyUid
    }
    GetOwnerConfigId()
    {
        return this.MyConfigId
    }
    GetOwnerRootItem()
    {
        return this.GetRootItem()
    }
    NotifyAsPartner(i, e)
    {
        this.HOS?.SetPartnerReason(i, e)
    }
    RefreshLineAngles()
    {
        this.HOS?.RefreshAngles()
    }
}
exports.DangoBrawlPnlShopSlotIcon = DangoBrawlPnlShopSlotIcon;
//# sourceMappingURL=DangoBrawlPnlShopSlotIcon.js.map
