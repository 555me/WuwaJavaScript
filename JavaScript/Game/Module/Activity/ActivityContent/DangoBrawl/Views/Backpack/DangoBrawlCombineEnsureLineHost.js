"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineEnsureLineHost = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
InteractionStateDefine_1 = require("../../Interaction/InteractionStateDefine");
DangoBrawlCombineUtil_1 = require("../../Util/DangoBrawlCombineUtil");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlCombineEnsureLineItem_1 = require("./DangoBrawlCombineEnsureLineItem");
class DangoBrawlCombineEnsureLineHost
{
    constructor(e, t, i, n, r)
    {
        this.Wim = void 0;
        this.pkS = void 0;
        this.vkS = void 0;
        this.ykS = void 0;
        this.dB = 0;
        this.SkS = new Map;
        this.MkS = new Map;
        this.EkS = !1;
        this.IkS = (e, t) =>
        {
            this.TkS()
        };
        this.RkS = (e, t) =>
        {
            this.TkS()
        };
        this.wVv = (e, t) =>
        {
            this.TkS()
        };
        this.wkS = e =>
        {
            e === InteractionStateDefine_1.EInteractionState.Idle && this.EkS && (this.EkS = !1; this.LkS())
        };
        this.Pgt = (e, t) =>
        {
            var i = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.DraggingUid ?? -1;
            if (!(i <= 0))
            {
                i = this.MkS.get(i);
                if (void 0 !== i)
                    for (const r of i)
                    {
                        var n = this.SkS.get(r);
                        void 0 !== n && n.GetRootItem()?.SetUIActive(!1)
                    }
            }
        };
        this.Wim = e;
        this.pkS = t;
        this.vkS = i;
        this.ykS = n;
        this.dB = r;
        this.pkS.SetUIActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.IkS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.RkS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.wkS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt);
        this.LkS()
    }
    Destroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.IkS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.RkS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.wkS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt);
        this.PkS()
    }
    TkS()
    {
        (this.EkS = !0) === ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetInteractionFsm()?.IsIdle() && (this.EkS = !1; this.LkS())
    }
    async LkS()
    {
        var e = this.bkS();
        this.MkS.clear();
        for (const r of e)
            for (const o of r.MemberUids)
            {
                let e = this.MkS.get(o);
                void 0 === e && (e = []; this.MkS.set(o, e)), e.push(r.MainUid)
            }
        const t = new Set(e.map(e => e.MainUid));
        for (const s of [...this.SkS.keys()].filter(e => !t.has(e))) this.SkS.get(s)?.Destroy();
        this.SkS.delete(s);
        var i = [];
        for (const a of e)
        {
            const f = a;
            var n = this.SkS.get(a.MainUid);
            if (void 0 !== n) n.GetRootItem()?.SetUIActive(!0), n.Refresh(f);
            else
            {
                n = LguiUtil_1.LguiUtil.CopyItem(this.pkS; this.vkS);
                n.SetUIActive(!0);
                const v = new DangoBrawlCombineEnsureLineItem_1.DangoBrawlCombineEnsureLineItem;
                this.SkS.set(a.MainUid, v), i.push(v.CreateThenShowByActorAsync(n.GetOwner(); this.Wim).then(() =>
                {
                    v.Refresh(f)
                }))
            }
        }
        await Promise.all(i)
    }
    PkS()
    {
        for (const e of this.SkS.values()) e.Destroy();
        this.SkS.clear();
        this.MkS.clear()
    }
    DkS(e, t)
    {
        var
        {
            RowSize: i,
            ColSize: n
        } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(e.MyPanelPosList);
        n = n * this.dB;
        i = i * this.dB;
        r = t.X + e.MyLeftTopPos.ColIndex * this.dB;
        t = t.Y - e.MyLeftTopPos.RowIndex * this.dB;
        e = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetLinkCenterOffset(DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(e.MyConfigId));
        return new UE.Vector2D(r + .5 * n + e.X, t - .5 * i + e.Y)
    }
    bkS()
    {
        var e = this.Wim.BagpackData;
        if (void 0 === e) return [];
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
        if (void 0 === t) return [];
        var i = e.GetItemList();
        n = [];
        r = this.ykS.GetLGUISpaceAbsolutePosition();
        for (const d of t)
        {
            var o = d.NeedItems;
            if (!(void 0 === o || o.length < 2))
            {
                var s = d.MainItemId;
                for (const C of 0 < s ? this.AkS(o, s, i) : this.UkS(o, i))
                    if (!(void 0 === C || C.length < 2))
                    {
                        var a = DangoBrawlCombineEnsureLineHost.BkS(C, s);
                        if (void 0 !== a)
                        {
                            var f = 0 < s ? DangoBrawlCombineEnsureLineHost.xkS(a, C) : DangoBrawlCombineEnsureLineHost.kkS(C);
                            if (0 !== f.length)
                            {
                                var v = [];
                                l = [];
                                _ = new Map;
                                for (let e = 0; e < C.length; e++)
                                {
                                    var h = C[e];
                                    v[e] = h.MyUid, l[e] = Object.assign(new DangoBrawlInterface_1.CombineItem,
                                    {
                                        Uid: h.MyUid,
                                        Source: DangoBrawlDefine_1.EDragSourceKind.Bag
                                    }), _.set(h.MyUid; this.DkS(h, new UE.Vector2D(r.X, r.Y)))
                                }
                                var c = Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineRowData,
                                {
                                    SourceItems: l,
                                    ResultItemId: d.ResultItemId,
                                    ComposeId: d.Id,
                                    CanCombine: !0
                                });
                                DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.IsBlockedByUniqueWeapon(this.Wim, c) || n.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineLineCluster,
                                {
                                    Row: c,
                                    MainUid: a.MyUid,
                                    MemberUids: v,
                                    Edges: f,
                                    UidToLgui: _
                                }))
                            }
                        }
                    }
            }
        }
        n.sort((e, t) =>
        {
            return (this.SkS.has(e.MainUid) ? 0 : 1) - (this.SkS.has(t.MainUid) ? 0 : 1)
        });
        var u = [];
        g = new Map;
        for (const B of n)
        {
            let e = g.get(B.MainUid);
            void 0 === e && (e = [], g.set(B.MainUid, e), u.push(B.MainUid)), e.push(B)
        }
        var D = [];
        m = new Set;
        w = new Set;
        for (const b of u)
            if (!m.has(b) && !w.has(b))
            {
                let t = void 0;
                i = void 0;
                for (const S of g.get(b) ?? [])
                {
                    let e = !1;
                    for (const I of S.MemberUids)
                        if (I !== S.MainUid && w.has(I))
                        {
                            e = !0;
                            break
                        } if (!e)
                    {
                        t = S;
                        break
                    }
                    i ??= S
                }
                var E = t ?? i;
                if (void 0 !== E)
                {
                    m.add(E.MainUid);
                    for (const M of E.MemberUids) M !== E.MainUid && w.add(M);
                    D.push(E)
                }
            } return [...D]
    }
    UkS(n, r)
    {
        const o = [];
        s = [];
        a = new Set;
        f = e =>
        {
            if (e >= n.length) DangoBrawlCombineEnsureLineHost.GkS(s) && o.push([...s]);
            else
            {
                var t = n[e];
                for (const i of r) i.MyConfigId !== t || a.has(i.MyUid) || (a.add(i.MyUid), s.push(i), f(e + 1), s.splice(s.length - 1, 1), a.delete(i.MyUid))
            }
        };
        return f(0), o
    }
    AkS(e, t, i)
    {
        var n = [];
        r = [];
        let o = !1;
        for (const f of e) o || f !== t ? r.push(f) : o = !0;
        if (o)
            for (const v of i)
                if (v.MyConfigId === t)
                {
                    var s = [v];
                    a = new Set([v.MyUid]);
                    let t = !0;
                    for (const l of r)
                    {
                        let e = void 0;
                        for (const _ of i)
                            if (_.MyConfigId === l && !a.has(_.MyUid) && DangoBrawlCombineEnsureLineHost.OkS(v, _))
                            {
                                e = _;
                                break
                            } if (void 0 === e)
                        {
                            t = !1;
                            break
                        }
                        a.add(e.MyUid), s.push(e)
                    }
                    t && n.push(s)
                } return n
    }
    static GkS(t)
    {
        if (0 === t.length) return !1;
        let e = t[0];
        for (const r of t) DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.IsMoreTopLeft(r.MyLeftTopPos, e.MyLeftTopPos) && (e = r);
        var i = new Set([e.MyUid]);
        n = [e];
        for (let e = 0; e < n.length; e++)
            for (const o of t) !i.has(o.MyUid) && DangoBrawlCombineEnsureLineHost.OkS(n[e], o) && (i.add(o.MyUid), n.push(o));
        return i.size === t.length
    }
    static xkS(e, t)
    {
        var i = [];
        for (const n of t) n.MyUid !== e.MyUid && i.push([e.MyUid, n.MyUid]);
        return [...i]
    }
    static BkS(t, e)
    {
        if (!(0 < e))
        {
            let e = void 0;
            for (const i of t) void 0 !== e && !DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.IsMoreTopLeft(i.MyLeftTopPos, e.MyLeftTopPos) || (e = i);
            return e
        }
        for (const n of t)
            if (n.MyConfigId === e) return n
    }
    static qkS(e)
    {
        var t = [];
        for (const i of e.MyPanelPosList) t.push(new DangoBrawlInterface_1.PanelPos(e.MyLeftTopPos.RowIndex + i.RowIndex, e.MyLeftTopPos.ColIndex + i.ColIndex));
        return t
    }
    static OkS(e, t)
    {
        var e = DangoBrawlCombineEnsureLineHost.qkS(e);
        i = DangoBrawlCombineEnsureLineHost.qkS(t);
        for (const n of e)
            for (const r of i)
                if (Math.abs(n.RowIndex - r.RowIndex) + Math.abs(n.ColIndex - r.ColIndex) === 1) return !0;
        return !1
    }
    static kkS(i)
    {
        var n = [];
        for (let t = 0; t < i.length; t++)
            for (let e = t + 1; e < i.length; e++) DangoBrawlCombineEnsureLineHost.OkS(i[t], i[e]) && n.push([i[t].MyUid, i[e].MyUid]);
        return [...n]
    }
}
exports.DangoBrawlCombineEnsureLineHost = DangoBrawlCombineEnsureLineHost;
//# sourceMappingURL=DangoBrawlCombineEnsureLineHost.js.map
