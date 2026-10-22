"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Graph = exports.vector2Space = exports.vector3Space = void 0;
const Vector_1 = require("../Utils/Math/Vector");
Vector2D_1 = require("../Utils/Math/Vector2D");
exports.vector3Space = {
    DistSquared(t, e)
    {
        return Vector_1.Vector.DistSquared(t, e)
    },
    DistSquaredPointToSegment(t, e, r)
    {
        var s = r.X - e.X;
        i = r.Y - e.Y;
        r = r.Z - e.Z;
        o = t.X - e.X;
        h = t.Y - e.Y;
        t = t.Z - e.Z;
        e = s * s + i * i + r * r;
        let n = 0;
        0 < e && (n = (o * s + h * i + t * r) / e; n = Math.max(0, Math.min(1, n)));
        e = o - s * n;
        o = h - i * n;
        s = t - r * n;
        return e * e + o * o + s * s
    }
};
exports.vector2Space = {
    DistSquared(t, e)
    {
        return Vector2D_1.Vector2D.DistSquared(t, e)
    },
    DistSquaredPointToSegment(t, e, r)
    {
        var s = r.X - e.X;
        r = r.Y - e.Y;
        i = t.X - e.X;
        t = t.Y - e.Y;
        e = s * s + r * r;
        let o = 0;
        0 < e && (o = (i * s + t * r) / e; o = Math.max(0, Math.min(1, o)));
        e = i - s * o;
        i = t - r * o;
        return e * e + i * i
    }
};
class Graph
{
    constructor(t; e = !1)
    {
        this.F9y = t;
        this.N9y = e;
        this.YYv = new Map;
        this.V9y = []
    }
    get IsDirected()
    {
        return this.N9y
    }
    get NodeCount()
    {
        return this.YYv.size
    }
    get EdgeCount()
    {
        return this.V9y.length
    }
    AddNode(t, e)
    {
        this.YYv.has(t) || this.YYv.set(t,
        {
            Id: t,
            Location: e,
            OutNeighbors: new Set,
            Neighbors: new Set
        })
    }
    AddEdge(t, e, r)
    {
        var s = this.YYv.get(e);
        i = this.YYv.get(r);
        s && i && e !== r && (this.V9y.push(
        {
            Id: t,
            From: e,
            To: r
        }), s.OutNeighbors.add(r), s.Neighbors.add(r), i.Neighbors.add(e); this.N9y || i.OutNeighbors.add(e))
    }
    GetNode(t)
    {
        return this.YYv.get(t)
    }
    GetNodeLocation(t)
    {
        return this.YYv.get(t)?.Location
    }
    GetNeighborNodeIds(t)
    {
        t = this.YYv.get(t);
        return t ? [...this.N9y ? t.OutNeighbors : t.Neighbors] : []
    }
    HasEdge(t, e)
    {
        t = this.YYv.get(t);
        return !!t && (this.N9y ? t.OutNeighbors : t.Neighbors).has(e)
    }
    GetNodeIdAtLocation(t, e)
    {
        let r = void 0;
        s = e * e;
        for (const o of this.YYv.values())
        {
            var i = this.F9y.DistSquared(t, o.Location);
            i <= s && (s = i; r = o.Id)
        }
        return r
    }
    GetNearestNodeId(t)
    {
        let e = void 0;
        r = Number.MAX_VALUE;
        for (const i of this.YYv.values())
        {
            var s = this.F9y.DistSquared(t, i.Location);
            s < r && (r = s; e = i.Id)
        }
        return e
    }
    GetNearestNodeDistSquared(t)
    {
        var e = this.GetNearestNodeId(t);
        if (void 0 !== e) return this.F9y.DistSquared(t; this.YYv.get(e).Location)
    }
    GetCurrentEdge(t)
    {
        let e = void 0;
        r = Number.MAX_VALUE;
        for (const o of this.V9y)
        {
            var s = this.YYv.get(o.From)?.Location;
            i = this.YYv.get(o.To)?.Location;
            s && i && (s = this.F9y.DistSquaredPointToSegment(t, s, i)) < r && (r = s; e = [o.From, o.To])
        }
        return e
    }
    CollectConnectedNodeIds(t)
    {
        var e = new Set;
        if (this.YYv.has(t))
        {
            var r = [t];
            for (e.add(t); 0 < r.length;)
            {
                var s = r.shift();
                s = this.YYv.get(s);
                if (s)
                    for (const i of this.N9y ? s.OutNeighbors : s.Neighbors) e.has(i) || (e.add(i), r.push(i))
            }
        }
        return e
    }
    IsFullyConnected()
    {
        var t;
        return 0 === this.YYv.size || (t = this.YYv.keys().next().value; this.CollectConnectedNodeIds(t).size === this.YYv.size)
    }* GetAllNodes()
    {
        yield* this.YYv.values()
    }
    GetAllEdges()
    {
        return this.V9y
    }
}
exports.Graph = Graph;
//# sourceMappingURL=Graph.js.map
