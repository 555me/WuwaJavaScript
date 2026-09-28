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
        this.XkS = void 0;
        this.Wim = void 0;
        this.pkS = void 0;
        this.vkS = void 0;
        this.NkS = [];
        this.YkS = [];
        this.zkS = [];
        this.JkS = new Map;
        this.ZkS = DangoBrawlDefine_1.ECombineLineShowReason.None;
        this.e2S = 0;
        this.vPS = i =>
        {
            i === InteractionStateDefine_1.EInteractionState.Idle ? this.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Holding, !1) : (i = void 0 !== (i = (ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetInteractionFsm().GetPayLoad())?.Visual) && i.Source === this.XkS && i.SourceUid === this.e2S; this.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Holding, i))
        };
        this.OQt = i;
        this.XkS = e;
        this.Wim = t;
        this.pkS = n;
        this.vkS = a;
        this.pkS.SetUIActive(!1);
        this.e2S = i.GetOwnerUid(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.vPS)
    }
    get IsShowing()
    {
        return this.ZkS !== DangoBrawlDefine_1.ECombineLineShowReason.None
    }
    GetCachedUid()
    {
        return this.e2S
    }
    Destroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.vPS);
        this.Qzi();
        this.JkS.clear();
        this.NkS.splice(0)
    }
    SetReason(i, e)
    {
        var t, n;
        a = this.ZkS;
        e = e ? a | i : a & ~i;
        e !== a && ((this.ZkS = e) === DangoBrawlDefine_1.ECombineLineShowReason.None ? this.Qzi() : (i = (a & ~DangoBrawlDefine_1.ECombineLineShowReason.Partner) !== DangoBrawlDefine_1.ECombineLineShowReason.None; t = (e & ~DangoBrawlDefine_1.ECombineLineShowReason.Partner) !== DangoBrawlDefine_1.ECombineLineShowReason.None; n = this.XkS === DangoBrawlDefine_1.EDragSourceKind.Shop && DangoBrawlCombineGuideLineHost.t2S(a) !== DangoBrawlCombineGuideLineHost.t2S(e), a !== DangoBrawlDefine_1.ECombineLineShowReason.None && i == t && !n || (a = DangoBrawlCombineGuideLineHost.t2S(e); this.i2S(a))))
    }
    static t2S(i)
    {
        return (i & (DangoBrawlDefine_1.ECombineLineShowReason.Hover | DangoBrawlDefine_1.ECombineLineShowReason.Drag | DangoBrawlDefine_1.ECombineLineShowReason.Holding)) !== DangoBrawlDefine_1.ECombineLineShowReason.None
    }
    SetPartnerReason(i, e)
    {
        var t = this.JkS.get(i) ?? 0;
        e = e ? t + 1 : t - 1;
        i = (e <= 0 ? this.JkS.delete(i) : this.JkS.set(i, e); 0 === t != e <= 0);
        this.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Partner, 0 < this.JkS.size), i && this.ZkS !== DangoBrawlDefine_1.ECombineLineShowReason.None && this.i2S(!1)
    }
    RefreshAnglesAndPartners()
    {
        this.RefreshAngles();
        for (const i of this.zkS) i.RefreshLineAngles()
    }
    RebuildSelf()
    {
        if (this.ZkS !== DangoBrawlDefine_1.ECombineLineShowReason.None)
        {
            this.i2S(!1);
            for (const i of this.zkS) i.RefreshLineAngles()
        }
    }
    RebuildShowing()
    {
        var i;
        this.ZkS !== DangoBrawlDefine_1.ECombineLineShowReason.None && (i = DangoBrawlCombineGuideLineHost.t2S(this.ZkS); this.i2S(i))
    }
    RefreshAngles()
    {
        if (this.ZkS !== DangoBrawlDefine_1.ECombineLineShowReason.None && 0 !== this.YkS.length)
        {
            var e = this.r2S();
            if (void 0 !== e)
            {
                var t = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
                for (let i = 0; i < this.YkS.length; i++)
                {
                    var n = this.YkS[i];
                    if (i >= this.NkS.length) break;
                    var a;
                    r = this.NkS[i];
                    r.IsValid() && (void 0 === (n = DangoBrawlCombineGuideLineHost.o2S(n.Uid, t)) ? r.SetUIActive(!1) : (r.SetUIActive(!0); a = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.CalcCombineLineAngleDeg(e, n); r.SetUIRelativeRotation(new UE.Rotator(0, a, 0)); a = n.X - e.X; n = n.Y - e.Y; a = .5 * Math.sqrt(a * a + n * n); r.SetWidth(MathUtils_1.MathUtils.Clamp(a, DangoBrawlDefine_1.DangoBrawlConst.CombineGuideLineMinLength, DangoBrawlDefine_1.DangoBrawlConst.CombineGuideLineMaxLength))))
                }
            }
        }
    }
    i2S(e = !0)
    {
        var i = this.XkS === DangoBrawlDefine_1.EDragSourceKind.Shop && !DangoBrawlCombineGuideLineHost.t2S(this.ZkS);
        let t;
        if (this.ZkS === DangoBrawlDefine_1.ECombineLineShowReason.Partner && 0 < this.JkS.size)
        {
            var n = [];
            let i = 0;
            for (const l of this.JkS.keys()) n[i++] = Object.assign(new DangoBrawlInterface_1.CombineItem,
            {
                Uid: l
            });
            t = n
        }
        else
        {
            var a = i ? [DangoBrawlDefine_1.EDragSourceKind.Bag, DangoBrawlDefine_1.EDragSourceKind.Bench] : void 0;
            if (t = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetCombinePartnerUids(this.e2S; this.Wim; this.XkS, a), i && 0 < this.JkS.size)
            {
                var r = [];
                for (const D of this.JkS.keys())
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
        this.YkS = t;
        for (const _ of this.zkS) _.NotifyAsPartner(this.e2S, !1);
        this.zkS.splice(0);
        this.WkS(t.length);
        for (const g of this.NkS) g.SetUIActive(!1);
        if (0 !== t.length)
        {
            this.vkS.SetUIActive(!0);
            var o = this.n2S();
            s = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
            for (let i = 0; i < t.length && !(i >= this.NkS.length); i++)
            {
                var h = this.NkS[i];
                void 0 !== h && h.IsValid() && (h.SetUIRelativeLocation(new UE.Vector(o.X, o.Y, 0)); h.SetUIActive(!0), e) && void 0 !== (h = s?.GetLineOwner(t[i].Uid)) && (h.NotifyAsPartner(this.e2S, !0); this.zkS.push(h))
            }
            this.RefreshAngles()
        }
    }
    Qzi()
    {
        for (const i of this.NkS) i.SetUIActive(!1);
        this.vkS.SetUIActive(!1);
        for (const e of this.zkS) e.NotifyAsPartner(this.e2S, !1);
        this.zkS.splice(0);
        this.YkS = []
    }
    WkS(i)
    {
        for (; this.NkS.length < i;)
        {
            var e = LguiUtil_1.LguiUtil.CopyItem(this.pkS; this.vkS);
            e.SetUIActive(!1);
            this.NkS.push(e)
        }
    }
    r2S()
    {
        var i = this.OQt.GetOwnerRootItem();
        if (void 0 !== i && i.IsValid()) return DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetItemStartLguiPos(i; this.OQt.GetOwnerConfigId())
    }
    static o2S(i, e)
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
    n2S()
    {
        var i = this.OQt.GetOwnerConfigId();
        return i <= 0 ? new UE.Vector2D(0, 0) : (i = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetLinkCenterOffset(DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(i)), new UE.Vector2D(i.X, i.Y))
    }
}
exports.DangoBrawlCombineGuideLineHost = DangoBrawlCombineGuideLineHost;
//# sourceMappingURL=DangoBrawlCombineGuideLineHost.js.map
