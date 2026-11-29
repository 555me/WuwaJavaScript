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
        this.QaM = void 0;
        this.XaM = void 0;
        this.YaM = void 0;
        this.dB = 0;
        this.zaM = new Map;
        this.JaM = new Map;
        this.ZaM = !1;
        this.ehM = (e, t) =>
        {
            this.thM()
        };
        this.ihM = (e, t) =>
        {
            this.thM()
        };
        this.wVv = (e, t) =>
        {
            this.thM()
        };
        this.rhM = e =>
        {
            e === InteractionStateDefine_1.EInteractionState.Idle && this.ZaM && (this.ZaM = !1; this.ohM())
        };
        this.Pgt = (e, t) =>
        {
            var i = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.DraggingUid ?? -1;
            if (!(i <= 0))
            {
                i = this.JaM.get(i);
                if (void 0 !== i)
                    for (const r of i)
                    {
                        var n = this.zaM.get(r);
                        void 0 !== n && n.GetRootItem()?.SetUIActive(!1)
                    }
            }
        };
        this.Wim = e;
        this.QaM = t;
        this.XaM = i;
        this.YaM = n;
        this.dB = r;
        this.QaM.SetUIActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.ehM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.ihM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.rhM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt);
        this.ohM()
    }
    Destroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.ehM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.ihM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.rhM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt);
        this.nhM()
    }
    thM()
    {
        (this.ZaM = !0) === ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetInteractionFsm()?.IsIdle() && (this.ZaM = !1; this.ohM())
    }
    async ohM()
    {
        var e = this.shM();
        this.JaM.clear();
        for (const r of e)
            for (const o of r.MemberUids)
            {
                let e = this.JaM.get(o);
                void 0 === e && (e = []; this.JaM.set(o, e)), e.push(r.MainUid)
            }
        const t = new Set(e.map(e => e.MainUid));
        for (const s of [...this.zaM.keys()].filter(e => !t.has(e))) this.zaM.get(s)?.Destroy();
        this.zaM.delete(s);
        var i = [];
        for (const a of e)
        {
            const f = a;
            var n = this.zaM.get(a.MainUid);
            if (void 0 !== n) n.GetRootItem()?.SetUIActive(!0), n.Refresh(f);
            else
            {
                n = LguiUtil_1.LguiUtil.CopyItem(this.QaM; this.XaM);
                n.SetUIActive(!0);
                const v = new DangoBrawlCombineEnsureLineItem_1.DangoBrawlCombineEnsureLineItem;
                this.zaM.set(a.MainUid, v), i.push(v.CreateThenShowByActorAsync(n.GetOwner(); this.Wim).then(() =>
                {
                    v.Refresh(f)
                }))
            }
        }
        await Promise.all(i)
    }
    nhM()
    {
        for (const e of this.zaM.values()) e.Destroy();
        this.zaM.clear();
        this.JaM.clear()
    }
    ahM(e, t)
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
    shM()
    {
        var e = this.Wim.BagpackData;
        if (void 0 === e) return [];
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
        if (void 0 === t) return [];
        var i = e.GetItemList();
        n = [];
        r = this.YaM.GetLGUISpaceAbsolutePosition();
        for (const d of t)
        {
            var o = d.NeedItems;
            if (!(void 0 === o || o.length < 2))
            {
                var s = d.MainItemId;
                for (const C of 0 < s ? this.hhM(o, s, i) : this.lhM(o, i))
                    if (!(void 0 === C || C.length < 2))
                    {
                        var a = DangoBrawlCombineEnsureLineHost._hM(C, s);
                        if (void 0 !== a)
                        {
                            var f = 0 < s ? DangoBrawlCombineEnsureLineHost.uhM(a, C) : DangoBrawlCombineEnsureLineHost.chM(C);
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
                                    }), _.set(h.MyUid; this.ahM(h, new UE.Vector2D(r.X, r.Y)))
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
            return (this.zaM.has(e.MainUid) ? 0 : 1) - (this.zaM.has(t.MainUid) ? 0 : 1)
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
    lhM(n, r)
    {
        const o = [];
        s = [];
        a = new Set;
        f = e =>
        {
            if (e >= n.length) DangoBrawlCombineEnsureLineHost.dhM(s) && o.push([...s]);
            else
            {
                var t = n[e];
                for (const i of r) i.MyConfigId !== t || a.has(i.MyUid) || (a.add(i.MyUid), s.push(i), f(e + 1), s.splice(s.length - 1, 1), a.delete(i.MyUid))
            }
        };
        return f(0), o
    }
    hhM(e, t, i)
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
                            if (_.MyConfigId === l && !a.has(_.MyUid) && DangoBrawlCombineEnsureLineHost.mhM(v, _))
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
    static dhM(t)
    {
        if (0 === t.length) return !1;
        let e = t[0];
        for (const r of t) DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.IsMoreTopLeft(r.MyLeftTopPos, e.MyLeftTopPos) && (e = r);
        var i = new Set([e.MyUid]);
        n = [e];
        for (let e = 0; e < n.length; e++)
            for (const o of t) !i.has(o.MyUid) && DangoBrawlCombineEnsureLineHost.mhM(n[e], o) && (i.add(o.MyUid), n.push(o));
        return i.size === t.length
    }
    static uhM(e, t)
    {
        var i = [];
        for (const n of t) n.MyUid !== e.MyUid && i.push([e.MyUid, n.MyUid]);
        return [...i]
    }
    static _hM(t, e)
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
    static ghM(e)
    {
        var t = [];
        for (const i of e.MyPanelPosList) t.push(new DangoBrawlInterface_1.PanelPos(e.MyLeftTopPos.RowIndex + i.RowIndex, e.MyLeftTopPos.ColIndex + i.ColIndex));
        return t
    }
    static mhM(e, t)
    {
        var e = DangoBrawlCombineEnsureLineHost.ghM(e);
        i = DangoBrawlCombineEnsureLineHost.ghM(t);
        for (const n of e)
            for (const r of i)
                if (Math.abs(n.RowIndex - r.RowIndex) + Math.abs(n.ColIndex - r.ColIndex) === 1) return !0;
        return !1
    }
    static chM(i)
    {
        var n = [];
        for (let t = 0; t < i.length; t++)
            for (let e = t + 1; e < i.length; e++) DangoBrawlCombineEnsureLineHost.mhM(i[t], i[e]) && n.push([i[t].MyUid, i[e].MyUid]);
        return [...n]
    }
}
exports.DangoBrawlCombineEnsureLineHost = DangoBrawlCombineEnsureLineHost;
//# sourceMappingURL=DangoBrawlCombineEnsureLineHost.js.map
