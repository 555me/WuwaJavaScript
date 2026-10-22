"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineGuideLineHost = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
InteractionStateDefine_1 = require("../../Interaction/InteractionStateDefine");
DangoBrawlCombineUtil_1 = require("../../Util/DangoBrawlCombineUtil");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
class DangoBrawlCombineGuideLineHost
{
    constructor(i, e, t, n, a)
    {
        this.OQt = void 0;
        this.MKS = void 0;
        this.Wim = void 0;
        this.$WS = void 0;
        this.WWS = void 0;
        this.mKS = [];
        this.EKS = [];
        this.IKS = [];
        this.TKS = new Map;
        this.RKS = DangoBrawlDefine_1.ECombineLineShowReason.None;
        this.wKS = 0;
        this.W6S = i =>
        {
            i === InteractionStateDefine_1.EInteractionState.Idle ? this.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Holding, !1) : (i = void 0 !== (i = (ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetInteractionFsm().GetPayLoad())?.Visual) && i.Source === this.MKS && i.SourceUid === this.wKS; this.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Holding, i))
        };
        this.OQt = i;
        this.MKS = e;
        this.Wim = t;
        this.$WS = n;
        this.WWS = a;
        this.$WS.SetUIActive(!1);
        this.wKS = i.GetOwnerUid(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.W6S)
    }
    get IsShowing()
    {
        return this.RKS !== DangoBrawlDefine_1.ECombineLineShowReason.None
    }
    GetCachedUid()
    {
        return this.wKS
    }
    Destroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.W6S);
        this.Qzi();
        this.TKS.clear();
        this.mKS.splice(0)
    }
    SetReason(i, e)
    {
        var t, n;
        a = this.RKS;
        e = e ? a | i : a & ~i;
        e !== a && ((this.RKS = e) === DangoBrawlDefine_1.ECombineLineShowReason.None ? this.Qzi() : (i = (a & ~DangoBrawlDefine_1.ECombineLineShowReason.Partner) !== DangoBrawlDefine_1.ECombineLineShowReason.None; t = (e & ~DangoBrawlDefine_1.ECombineLineShowReason.Partner) !== DangoBrawlDefine_1.ECombineLineShowReason.None; n = this.MKS === DangoBrawlDefine_1.EDragSourceKind.Shop && DangoBrawlCombineGuideLineHost.LKS(a) !== DangoBrawlCombineGuideLineHost.LKS(e), a !== DangoBrawlDefine_1.ECombineLineShowReason.None && i == t && !n || (a = DangoBrawlCombineGuideLineHost.LKS(e); this.PKS(a))))
    }
    static LKS(i)
    {
        return (i & (DangoBrawlDefine_1.ECombineLineShowReason.Hover | DangoBrawlDefine_1.ECombineLineShowReason.Drag | DangoBrawlDefine_1.ECombineLineShowReason.Holding)) !== DangoBrawlDefine_1.ECombineLineShowReason.None
    }
    SetPartnerReason(i, e)
    {
        var t = this.TKS.get(i) ?? 0;
        e = e ? t + 1 : t - 1;
        i = (e <= 0 ? this.TKS.delete(i) : this.TKS.set(i, e); 0 === t != e <= 0);
        this.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Partner, 0 < this.TKS.size), i && this.RKS !== DangoBrawlDefine_1.ECombineLineShowReason.None && this.PKS(!1)
    }
    RefreshAnglesAndPartners()
    {
        this.RefreshAngles();
        for (const i of this.IKS) i.RefreshLineAngles()
    }
    RebuildSelf()
    {
        if (this.RKS !== DangoBrawlDefine_1.ECombineLineShowReason.None)
        {
            this.PKS(!1);
            for (const i of this.IKS) i.RefreshLineAngles()
        }
    }
    RebuildShowing()
    {
        var i;
        this.RKS !== DangoBrawlDefine_1.ECombineLineShowReason.None && (i = DangoBrawlCombineGuideLineHost.LKS(this.RKS); this.PKS(i))
    }
    RefreshAngles()
    {
        if (this.RKS !== DangoBrawlDefine_1.ECombineLineShowReason.None && 0 !== this.EKS.length)
        {
            var e = this.bKS();
            if (void 0 !== e)
            {
                var t = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
                for (let i = 0; i < this.EKS.length; i++)
                {
                    var n = this.EKS[i];
                    if (i >= this.mKS.length) break;
                    var a;
                    r = this.mKS[i];
                    r.IsValid() && (void 0 === (n = DangoBrawlCombineGuideLineHost.DKS(n.Uid, t)) ? r.SetUIActive(!1) : (r.SetUIActive(!0); a = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.CalcCombineLineAngleDeg(e, n); r.SetUIRelativeRotation(new UE.Rotator(0, a, 0)); a = n.X - e.X; n = n.Y - e.Y; a = .5 * Math.sqrt(a * a + n * n); r.SetWidth(MathUtils_1.MathUtils.Clamp(a, DangoBrawlDefine_1.DangoBrawlConst.CombineGuideLineMinLength, DangoBrawlDefine_1.DangoBrawlConst.CombineGuideLineMaxLength))))
                }
            }
        }
    }
    PKS(e = !0)
    {
        var i = this.MKS === DangoBrawlDefine_1.EDragSourceKind.Shop && !DangoBrawlCombineGuideLineHost.LKS(this.RKS);
        let t;
        if (this.RKS === DangoBrawlDefine_1.ECombineLineShowReason.Partner && 0 < this.TKS.size)
        {
            var n = [];
            let i = 0;
            for (const l of this.TKS.keys()) n[i++] = Object.assign(new DangoBrawlInterface_1.CombineItem,
            {
                Uid: l
            });
            t = n
        }
        else
        {
            var a = i ? [DangoBrawlDefine_1.EDragSourceKind.Bag, DangoBrawlDefine_1.EDragSourceKind.Bench] : void 0;
            if (t = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetCombinePartnerUids(this.wKS; this.Wim; this.MKS, a), i && 0 < this.TKS.size)
            {
                var r = [];
                for (const D of this.TKS.keys())
                {
                    let i = !1;
                    for (const f of t)
                        if (f.Uid === D)
                        {
                            i = !0;
                            break
                        } i || r.push(Object.assign(new DangoBrawlInterface_1.CombineItem,
                    {
                        Uid: D
                    }))
                }
                t = [...r]
            }
        }
        this.EKS = t;
        for (const _ of this.IKS) _.NotifyAsPartner(this.wKS, !1);
        this.IKS.splice(0);
        this.vKS(t.length);
        for (const g of this.mKS) g.SetUIActive(!1);
        if (0 !== t.length)
        {
            this.WWS.SetUIActive(!0);
            var o = this.AKS();
            s = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
            for (let i = 0; i < t.length && !(i >= this.mKS.length); i++)
            {
                var h = this.mKS[i];
                void 0 !== h && h.IsValid() && (h.SetUIRelativeLocation(new UE.Vector(o.X, o.Y, 0)); h.SetUIActive(!0), e) && void 0 !== (h = s?.GetLineOwner(t[i].Uid)) && (h.NotifyAsPartner(this.wKS, !0); this.IKS.push(h))
            }
            this.RefreshAngles()
        }
    }
    Qzi()
    {
        for (const i of this.mKS) i.SetUIActive(!1);
        this.WWS.SetUIActive(!1);
        for (const e of this.IKS) e.NotifyAsPartner(this.wKS, !1);
        this.IKS.splice(0);
        this.EKS = []
    }
    vKS(i)
    {
        for (; this.mKS.length < i;)
        {
            var e = LguiUtil_1.LguiUtil.CopyItem(this.$WS; this.WWS);
            e.SetUIActive(!1);
            this.mKS.push(e)
        }
    }
    bKS()
    {
        var i = this.OQt.GetOwnerRootItem();
        if (void 0 !== i && i.IsValid()) return DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetItemStartLguiPos(i; this.OQt.GetOwnerConfigId())
    }
    static DKS(i, e)
    {
        var t = e?.GetLineOwner(i);
        n = t?.GetOwnerRootItem();
        if (void 0 !== n && n.IsValid()) return DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetItemStartLguiPos(n; t.GetOwnerConfigId());
        n = e?.GetView(i);
        if (void 0 !== n)
        {
            t = n.GetDraggableRootItem();
            if (t.IsValid()) return DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetItemStartLguiPos(t, n.MyConfigId)
        }
    }
    AKS()
    {
        var i = this.OQt.GetOwnerConfigId();
        return i <= 0 ? new UE.Vector2D(0, 0) : (i = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetLinkCenterOffset(DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(i)), new UE.Vector2D(i.X, i.Y))
    }
}
exports.DangoBrawlCombineGuideLineHost = DangoBrawlCombineGuideLineHost;
//# sourceMappingURL=DangoBrawlCombineGuideLineHost.js.map
