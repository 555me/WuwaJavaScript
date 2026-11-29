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
        this.ThM = void 0;
        this.Wim = void 0;
        this.QaM = void 0;
        this.XaM = void 0;
        this.ChM = [];
        this.RhM = [];
        this.whM = [];
        this.LhM = new Map;
        this.PhM = DangoBrawlDefine_1.ECombineLineShowReason.None;
        this.bhM = 0;
        this.YeM = i =>
        {
            i === InteractionStateDefine_1.EInteractionState.Idle ? this.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Holding, !1) : (i = void 0 !== (i = (ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetInteractionFsm().GetPayLoad())?.Visual) && i.Source === this.ThM && i.SourceUid === this.bhM; this.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Holding, i))
        };
        this.OQt = i;
        this.ThM = e;
        this.Wim = t;
        this.QaM = n;
        this.XaM = a;
        this.QaM.SetUIActive(!1);
        this.bhM = i.GetOwnerUid(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM)
    }
    get IsShowing()
    {
        return this.PhM !== DangoBrawlDefine_1.ECombineLineShowReason.None
    }
    GetCachedUid()
    {
        return this.bhM
    }
    Destroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM);
        this.Qzi();
        this.LhM.clear();
        this.ChM.splice(0)
    }
    SetReason(i, e)
    {
        var t, n;
        a = this.PhM;
        e = e ? a | i : a & ~i;
        e !== a && ((this.PhM = e) === DangoBrawlDefine_1.ECombineLineShowReason.None ? this.Qzi() : (i = (a & ~DangoBrawlDefine_1.ECombineLineShowReason.Partner) !== DangoBrawlDefine_1.ECombineLineShowReason.None; t = (e & ~DangoBrawlDefine_1.ECombineLineShowReason.Partner) !== DangoBrawlDefine_1.ECombineLineShowReason.None; n = this.ThM === DangoBrawlDefine_1.EDragSourceKind.Shop && DangoBrawlCombineGuideLineHost.DhM(a) !== DangoBrawlCombineGuideLineHost.DhM(e), a !== DangoBrawlDefine_1.ECombineLineShowReason.None && i == t && !n || (a = DangoBrawlCombineGuideLineHost.DhM(e); this.AhM(a))))
    }
    static DhM(i)
    {
        return (i & (DangoBrawlDefine_1.ECombineLineShowReason.Hover | DangoBrawlDefine_1.ECombineLineShowReason.Drag | DangoBrawlDefine_1.ECombineLineShowReason.Holding)) !== DangoBrawlDefine_1.ECombineLineShowReason.None
    }
    SetPartnerReason(i, e)
    {
        var t = this.LhM.get(i) ?? 0;
        e = e ? t + 1 : t - 1;
        i = (e <= 0 ? this.LhM.delete(i) : this.LhM.set(i, e); 0 === t != e <= 0);
        this.SetReason(DangoBrawlDefine_1.ECombineLineShowReason.Partner, 0 < this.LhM.size), i && this.PhM !== DangoBrawlDefine_1.ECombineLineShowReason.None && this.AhM(!1)
    }
    RefreshAnglesAndPartners()
    {
        this.RefreshAngles();
        for (const i of this.whM) i.RefreshLineAngles()
    }
    RebuildSelf()
    {
        if (this.PhM !== DangoBrawlDefine_1.ECombineLineShowReason.None)
        {
            this.AhM(!1);
            for (const i of this.whM) i.RefreshLineAngles()
        }
    }
    RebuildShowing()
    {
        var i;
        this.PhM !== DangoBrawlDefine_1.ECombineLineShowReason.None && (i = DangoBrawlCombineGuideLineHost.DhM(this.PhM); this.AhM(i))
    }
    RefreshAngles()
    {
        if (this.PhM !== DangoBrawlDefine_1.ECombineLineShowReason.None && 0 !== this.RhM.length)
        {
            var e = this.UhM();
            if (void 0 !== e)
            {
                var t = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
                for (let i = 0; i < this.RhM.length; i++)
                {
                    var n = this.RhM[i];
                    if (i >= this.ChM.length) break;
                    var a;
                    r = this.ChM[i];
                    r.IsValid() && (void 0 === (n = DangoBrawlCombineGuideLineHost.BhM(n.Uid, t)) ? r.SetUIActive(!1) : (r.SetUIActive(!0); a = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.CalcCombineLineAngleDeg(e, n); r.SetUIRelativeRotation(new UE.Rotator(0, a, 0)); a = n.X - e.X; n = n.Y - e.Y; a = .5 * Math.sqrt(a * a + n * n); r.SetWidth(MathUtils_1.MathUtils.Clamp(a, DangoBrawlDefine_1.DangoBrawlConst.CombineGuideLineMinLength, DangoBrawlDefine_1.DangoBrawlConst.CombineGuideLineMaxLength))))
                }
            }
        }
    }
    AhM(e = !0)
    {
        var i = this.ThM === DangoBrawlDefine_1.EDragSourceKind.Shop && !DangoBrawlCombineGuideLineHost.DhM(this.PhM);
        let t;
        if (this.PhM === DangoBrawlDefine_1.ECombineLineShowReason.Partner && 0 < this.LhM.size)
        {
            var n = [];
            let i = 0;
            for (const l of this.LhM.keys()) n[i++] = Object.assign(new DangoBrawlInterface_1.CombineItem,
            {
                Uid: l
            });
            t = n
        }
        else
        {
            var a = i ? [DangoBrawlDefine_1.EDragSourceKind.Bag, DangoBrawlDefine_1.EDragSourceKind.Bench] : void 0;
            if (t = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetCombinePartnerUids(this.bhM; this.Wim; this.ThM, a), i && 0 < this.LhM.size)
            {
                var r = [];
                for (const D of this.LhM.keys())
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
        this.RhM = t;
        for (const _ of this.whM) _.NotifyAsPartner(this.bhM, !1);
        this.whM.splice(0);
        this.MhM(t.length);
        for (const g of this.ChM) g.SetUIActive(!1);
        if (0 !== t.length)
        {
            this.XaM.SetUIActive(!0);
            var o = this.xhM();
            s = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
            for (let i = 0; i < t.length && !(i >= this.ChM.length); i++)
            {
                var h = this.ChM[i];
                void 0 !== h && h.IsValid() && (h.SetUIRelativeLocation(new UE.Vector(o.X, o.Y, 0)); h.SetUIActive(!0), e) && void 0 !== (h = s?.GetLineOwner(t[i].Uid)) && (h.NotifyAsPartner(this.bhM, !0); this.whM.push(h))
            }
            this.RefreshAngles()
        }
    }
    Qzi()
    {
        for (const i of this.ChM) i.SetUIActive(!1);
        this.XaM.SetUIActive(!1);
        for (const e of this.whM) e.NotifyAsPartner(this.bhM, !1);
        this.whM.splice(0);
        this.RhM = []
    }
    MhM(i)
    {
        for (; this.ChM.length < i;)
        {
            var e = LguiUtil_1.LguiUtil.CopyItem(this.QaM; this.XaM);
            e.SetUIActive(!1);
            this.ChM.push(e)
        }
    }
    UhM()
    {
        var i = this.OQt.GetOwnerRootItem();
        if (void 0 !== i && i.IsValid()) return DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetItemStartLguiPos(i; this.OQt.GetOwnerConfigId())
    }
    static BhM(i, e)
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
    xhM()
    {
        var i = this.OQt.GetOwnerConfigId();
        return i <= 0 ? new UE.Vector2D(0, 0) : (i = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetLinkCenterOffset(DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(i)), new UE.Vector2D(i.X, i.Y))
    }
}
exports.DangoBrawlCombineGuideLineHost = DangoBrawlCombineGuideLineHost;
//# sourceMappingURL=DangoBrawlCombineGuideLineHost.js.map
