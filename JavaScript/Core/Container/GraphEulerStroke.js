"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GraphEulerStroke = void 0;
const Log_1 = require("../Common/Log");
class GraphEulerStroke
{
    static Judge(e)
    {
        var r = GraphEulerStroke.AKy(e);
        let o = void 0;
        for (const d of r.NodeIds)
            if (0 < (r.Degree.get(d) ?? 0))
            {
                o = d;
                break
            } if (void 0 === o) return {
            Kind: 0,
            CanDrawInOneStroke: !0,
            Connected: !0,
            OddNodeIds: [],
            SuggestedStartId: void 0
        };
        var e = GraphEulerStroke.UKy(o, r.Adj, r.Degree);
        t = [];
        for (const n of r.NodeIds)(r.Degree.get(n) ?? 0) % 2 == 1 && t.push(n);
        return e ? 0 === t.length ?
        {
            Kind: 0,
            CanDrawInOneStroke: !0,
            Connected: !0,
            OddNodeIds: t,
            SuggestedStartId: o
        } : 2 === t.length ?
        {
            Kind: 1,
            CanDrawInOneStroke: !0,
            Connected: !0,
            OddNodeIds: t,
            SuggestedStartId: t[0]
        } :
        {
            Kind: 2,
            CanDrawInOneStroke: !1,
            Connected: !0,
            OddNodeIds: t,
            SuggestedStartId: o
        } :
        {
            Kind: 2,
            CanDrawInOneStroke: !1,
            Connected: !1,
            OddNodeIds: t,
            SuggestedStartId: o
        }
    }
    static TryGetSingleStroke(e)
    {
        var r;
        o = GraphEulerStroke.Judge(e);
        if (o.CanDrawInOneStroke) return void 0 === o.SuggestedStartId ? [] : (r = GraphEulerStroke.AKy(e); e = e.EdgeCount, GraphEulerStroke.xKy(o.SuggestedStartId, r.Adj, e).map(e => e.Node))
    }
    static DecomposeToStrokes(e)
    {
        var r = [];
        for (const o of GraphEulerStroke.BKy(e))
            for (const t of GraphEulerStroke.kKy(o.Degree, o.Adj, o.EdgeCount)) 2 <= t.length && r.push(t);
        return r
    }
    static SplitToEdges(e)
    {
        var r = [];
        for (const o of e.GetAllEdges()) o.From !== o.To && r.push([o.From, o.To]);
        return r
    }
    static StrokeToLocations(e, r)
    {
        var o = [];
        for (const d of r)
        {
            var t = e.GetNodeLocation(d);
            void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("Container", 73, "StrokeToLocations: NodeId has no location.", ["Graph", e], ["NodeId", d]) : o.push(t)
        }
        return o
    }
    static AKy(e)
    {
        var r = new Map;
        o = new Map;
        t = [];
        for (const d of e.GetAllNodes()) o.set(d.Id, []), r.set(d.Id, 0), t.push(d.Id);
        for (const n of e.GetAllEdges()) GraphEulerStroke.GKy(r, o, n);
        return {
            Degree: r,
            Adj: o,
            NodeIds: t
        }
    }
    static GKy(e, r, o)
    {
        o.From !== o.To && r.has(o.From) && r.has(o.To) && (r.get(o.From).push(
        {
            To: o.To,
            EdgeId: o.Id
        }), r.get(o.To).push(
        {
            To: o.From,
            EdgeId: o.Id
        }), e.set(o.From, (e.get(o.From) ?? 0) + 1), e.set(o.To, (e.get(o.To) ?? 0) + 1))
    }
    static UKy(e, r, o)
    {
        var t, d;
        n = new Set;
        a = [e];
        for (n.add(e); 0 < a.length;)
        {
            var i = a.pop();
            for (const s of r.get(i) ?? []) n.has(s.To) || (n.add(s.To), a.push(s.To))
        }
        for ([t, d] of o)
            if (0 < d && !n.has(t)) return !1;
        return !0
    }
    static BKy(e)
    {
        var r = GraphEulerStroke.AKy(e);
        o = new Set;
        t = [];
        for (const v of r.NodeIds)
            if (!o.has(v) && 0 !== (r.Degree.get(v) ?? 0))
            {
                var d = new Set;
                n = [v];
                for (o.add(v), d.add(v); 0 < n.length;)
                {
                    var a = n.pop();
                    for (const S of r.Adj.get(a) ?? []) o.has(S.To) || (o.add(S.To), d.add(S.To), n.push(S.To))
                }
                var i = new Map;
                s = new Map;
                f = new Set;
                let e = 0;
                for (const u of d)
                {
                    var c = r.Adj.get(u) ?? [];
                    i.set(u, c.slice()), s.set(u, r.Degree.get(u) ?? 0);
                    for (const p of c) f.has(p.EdgeId) || (f.add(p.EdgeId), e++)
                }
                t.push(
                {
                    Degree: s,
                    Adj: i,
                    EdgeCount: e
                })
            } return t
    }
    static kKy(e, r, o)
    {
        var t, d;
        n = new Map;
        for ([t, d] of r) n.set(t, d.slice());
        var a, i;
        s = [];
        for ([a, i] of e) i % 2 == 1 && s.push(a);
        var f, c;
        v = new Set;
        let S = -1;
        for (let e = 0; e + 1 < s.length; e += 2)
        {
            var u = s[e];
            p = s[e + 1];
            g = S;
            --S, v.add(g), n.get(u).push(
            {
                To: p,
                EdgeId: g
            }), n.get(p).push(
            {
                To: u,
                EdgeId: g
            })
        }
        let l = void 0;
        for ([f, c] of n)
            if (0 < c.length)
            {
                l = f;
                break
            } if (void 0 === l) return [];
        var r = o + v.size;
        I = GraphEulerStroke.xKy(l, n, r);
        k = [];
        let E = 0 < I.length ? [I[0].Node] : [];
        for (let e = 1; e < I.length; e++)
        {
            var w = I[e];
            void 0 !== w.ArrivedByEdgeId && v.has(w.ArrivedByEdgeId) ? (2 <= E.length && k.push(E); E = [w.Node]) : E.push(w.Node)
        }
        return 2 <= E.length && k.push(E), k
    }
    static xKy(e, o, r)
    {
        var t = new Set;
        d = new Map;
        for (const c of o.keys()) d.set(c, 0);
        for (var n = [
            {
                Node: e,
                ArrivedByEdgeId: void 0
            }]; a = []; 0 < n.length;)
        {
            var i = n[n.length - 1];
            s = o.get(i.Node) ?? [];
            let e = !1;
            r = d.get(i.Node) ?? 0;
            for (; r < s.length;)
            {
                var f = s[r];
                if (r += 1, !t.has(f.EdgeId))
                {
                    t.add(f.EdgeId), n.push(
                    {
                        Node: f.To,
                        ArrivedByEdgeId: f.EdgeId
                    });
                    e = !0;
                    break
                }
            }
            d.set(i.Node, r), e || a.push(n.pop())
        }
        return a.reverse(), a
    }
}
exports.GraphEulerStroke = GraphEulerStroke;
//# sourceMappingURL=GraphEulerStroke.js.map
