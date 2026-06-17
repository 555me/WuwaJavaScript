"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PointInPolygonTest = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
class PointInPolygonTest
{

    constructor()
    {

        this.$Ri = "/Game/Aki/Data/PathLine/Pathline_EdgeWall/BP_BasePathLine_Edgewall.BP_BasePathLine_Edgewall_C";
        this.IsSplineInit = !1;
        this.YRi = new BinSet;
        this.JRi = new Array;
        this.zRi = Vector2D_1.Vector2D.Create()
    }
    InitSpline()
    {

        var t = this.$Ri;
        this.IsSplineInit || ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Class; t =>
        {

            this.zwe(t);
            this.IsSplineInit = !0;
            this.Zwe(this.JRi, 30; this.YRi)
        }, 100, "Ui.MapUi")
    }
    zwe(t)
    {

        t = ActorSystem_1.ActorSystem.Get(t, MathUtils_1.MathUtils.DefaultTransformDouble);
        let e = void 0;
        t.IsA(UE.BP_BasePathLine_Edgewall_C.StaticClass()) && (r = (e = t).OriginalLocation; r = UE.KismetMathLibrary.Conv_VectorToVectorDouble(r), t.D_K2_SetActorLocationAndRotation(r, Rotator_1.Rotator.ZeroRotator, !1, void 0, !1));
        var i = e.Spline;
        r = i.GetNumberOfSplinePoints();
        this.JRi.slice(0, r);
        for (let t = 0; e = r; t < e; t++)
        {

            var s = i.D_GetLocationAtSplinePoint(t, 1);
            this.JRi.push(new Vector2D_1.Vector2D(s.X, s.Y))
        }
        t.K2_DestroyActor()
    }
    eBe(t, e, i, r, s)
    {

        let o = i;
        a = r;
        r < i && (o = r; a = i), s.Bins[t].MinX > o && (s.Bins[t].MinX = o), s.Bins[t].MaxX < a && (s.Bins[t].MaxX = a), s.Bins[t].EdgeSet[e].MinX = o, s.Bins[t].EdgeSet[e].MaxX = a
    }
    BinTest(t)
    {

        if (!this.IsSplineInit) return !0;
        this.zRi.Set(t.X, t.Y);
        var e = this.zRi;
        t = this.YRi;
        i = this.JRi;
        if (e.Y < t.MinY || e.Y >= t.MaxY || e.X < t.MinX || e.X >= t.MaxX) return !1;
        var r = Math.floor((e.Y - t.MinY) * t.InvDeltaY);
        t = t.Bins[r];
        if (e.X < t.MinX || e.X > t.MaxX) return !1;
        var s, o, a;
        h = t.EdgeSet;
        l = t.Count;
        let n = 0;
        c = !1;
        for (let t = 0; t < l; t++, n++)
        {

            if (e.X < h[n].MinX)
            {

                do {

                    !h[n].FullCross && (s = h[n].Id, e.Y <= i[s].Y == e.Y <= i[(s + 1) % i.length].Y) || (c = !c), n += 1
                } while (++t < l);
                return c
            }
            e.X < h[n].MaxX && (o = i[a = h[n].Id]; a = i[(a + 1) % i.length], h[n].FullCross || e.Y <= o.Y != e.Y <= a.Y) && o.X - (o.Y - e.Y) * (a.X - o.X) / (a.Y - o.Y) >= e.X && (c = !c)
        }
        return c
    }
    Zwe(e, t, o)
    {

        var i = new Array(t);
        o.BinNum = t;
        o.Bins = new Array(t);
        o.MinX = o.MaxX = e[0].X;
        o.MinY = o.MaxY = e[0].Y;
        for (let t = 1; t < e.length; t++)
        {

            var r = e[t];
            o.MinX > r.X ? o.MinX = r.X : o.MaxX < r.X && (o.MaxX = r.X), o.MinY > r.Y ? o.MinY = r.Y : o.MaxY < r.Y && (o.MaxY = r.Y)
        }
        o.MinY -= MathUtils_1.MathUtils.SmallNumber * (o.MaxY - o.MinY), o.MaxY += MathUtils_1.MathUtils.SmallNumber * (o.MaxY - o.MinY);
        o.DeltaY = (o.MaxY - o.MinY) / t;
        o.InvDeltaY = 1 / o.DeltaY;
        let a = e[e.length - 1];
        h = void 0;
        l = void 0;
        n = void 0;
        for (let t = 0; t < e.length; t++)
        {

            if (h = e[t], a.Y !== h.Y)
            {

                n = a.Y < h.Y ? (l = h, a) : (l = a, h);
                var s = Math.floor((n.Y - o.MinY) * o.InvDeltaY);
                c = (l.Y - o.MinY) * o.InvDeltaY;
                let e = Math.floor(c);
                c - e == 0 && (e -= 1);
                for (let t = s; t <= e; t++) i[t] = (i[t] ?? 0) + 1
            }
            a = h
        }
        for (let e = 0; e < t; e++)
        {

            o.Bins[e] = new Bin;
            var _ = new Array(i[e]);
            for (let t = 0; t < i[e]; t++) _[t] = new Edge;
            o.Bins[e].EdgeSet = _, o.Bins[e].MinX = o.MaxX, o.Bins[e].MaxX = o.MinX, o.Bins[e].Count = 0
        }
        a = e[e.length - 1];
        let u = e.length - 1;
        for (let t = 0; t < e.length; t++)
        {

            if (h = e[t], a.Y !== h.Y)
            {

                var v = ((n = a.Y < h.Y ? (l = h, a) : (l = a, h)).Y - o.MinY) * o.InvDeltaY;
                d = Math.floor(v);
                f = (l.Y - o.MinY) * o.InvDeltaY;
                let e = Math.floor(f);
                i = (f - e == 0 && (e -= 1), n.X);
                var M = o.DeltaY * (l.X - n.X) / (l.Y - n.Y);
                let r = i;
                s = !1;
                for (let t = d; t < e; t++; i = r)
                {

                    r = n.X + (t + 1 - v) * M;
                    var U = o.Bins[t].Count;
                    o.Bins[t].Count++, o.Bins[t].EdgeSet[U].Id = u, o.Bins[t].EdgeSet[U].FullCross = s;
                    this.eBe(t, U, i, r, o);
                    s = !0
                }
                i = r;
                r = l.X;
                f = o.Bins[e].Count++;
                o.Bins[e].EdgeSet[f].Id = u, o.Bins[e].EdgeSet[f].FullCross = !1;
                this.eBe(e, f, i, r, o)
            }
            a = h;
            u = t
        }
        for (let t = 0; t < o.BinNum; t++) o.Bins[t].EdgeSet.sort((t, e) => t.MinX === e.MinX ? 0 : t.MinX < e.MinX ? -1 : 1)
    }
}
exports.PointInPolygonTest = PointInPolygonTest;
class Edge
{

    constructor()
    {

        this.Id = 0;
        this.FullCross = !1;
        this.MinX = 0;
        this.MaxX = 0
    }
}
class Bin
{

    constructor()
    {

        this.EdgeSet = void 0;
        this.MinX = 0;
        this.MaxX = 0;
        this.Count = 0
    }
}
class BinSet
{

    constructor()
    {

        this.BinNum = 0;
        this.MinX = 0;
        this.MaxX = 0;
        this.MaxY = 0;
        this.DeltaY = 0;
        this.InvDeltaY = 0;
        this.Bins = void 0;
        this.MinY = 0
    }
}
//# sourceMappingURL=PointInPolygonTest.js.map
