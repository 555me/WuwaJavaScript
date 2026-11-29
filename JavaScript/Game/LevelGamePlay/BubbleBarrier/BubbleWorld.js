"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BubbleWorld = void 0;
const CommonDefine_1 = require("../../../Core/Define/CommonDefine");
BubbleBarrierDefine_1 = require("./BubbleBarrierDefine");
BubbleBarrierUtils_1 = require("./BubbleBarrierUtils");
class BubbleWorld
{
    constructor()
    {
        this.roS = new Int8Array(1024);
        this.ooS = new Int8Array(1024);
        this.noS = new Int8Array(1024);
        this.Ubg = new Float64Array(1024);
        this.xbg = new Float64Array(1024);
        this.prS = new Float64Array(1024);
        this.lRe = new Uint8Array(1024);
        this.RenderHandle = new Int32Array(1024);
        this.soS = new Map;
        this.aoS = new Int32Array(1024);
        this.v4i = 0;
        this.hoS = new Int32Array(1024);
        this.loS = new Int32Array(1024);
        this._oS = 0;
        this.MatchResult = new Int32Array(1024);
        this.MatchResultCount = 0;
        this.MatchDepth = new Int32Array(1024);
        this.DisconnectResult = new Int32Array(1024);
        this.DisconnectResultCount = 0;
        this.kG = 10;
        this.Znl = 0;
        this.uoS = 0;
        this.coS = BubbleBarrierUtils_1.BubbleBarrierUtils.PackKey(0, 0, 0);
        this.doS = 0;
        this.moS = 0;
        this.goS = 0;
        this.foS = 0;
        this.CoS = 0;
        this.poS = 0;
        this.voS = 0;
        this.yoS = !0
    }
    get Count()
    {
        return this.v4i
    }
    get GridScale()
    {
        return this.kG
    }
    get BubbleRadius()
    {
        return this.Znl
    }
    get RemainNonCoreCount()
    {
        return this.soS.has(this.coS) ? this.v4i - 1 : this.v4i
    }
    get CoreSlot()
    {
        return this.soS.get(this.coS) ?? -1
    }
    Reset(t, i, e, r)
    {
        this.kG = t;
        this.Znl = t / Math.SQRT2;
        t = 2 * this.Znl;
        this.uoS = t * t;
        this.coS = BubbleBarrierUtils_1.BubbleBarrierUtils.PackKey(i, e, r);
        this.soS.clear();
        this.v4i = 0;
        this.yoS = !0
    }
    GetColor(t)
    {
        return this.lRe[t]
    }
    GetKey(t)
    {
        return this.aoS[t]
    }
    GetSlot(t)
    {
        return this.soS.get(t) ?? -1
    }
    GetLocalX(t)
    {
        return this.Ubg[t]
    }
    GetLocalY(t)
    {
        return this.xbg[t]
    }
    GetLocalZ(t)
    {
        return this.prS[t]
    }
    GetNeighborSlot(t, i)
    {
        i *= CommonDefine_1.THREE;
        t = BubbleBarrierUtils_1.BubbleBarrierUtils.PackKey(this.roS[t] + BubbleBarrierDefine_1.neighborOffsets[i]; this.ooS[t] + BubbleBarrierDefine_1.neighborOffsets[1 + i]; this.noS[t] + BubbleBarrierDefine_1.neighborOffsets[2 + i]);
        return this.soS.get(t) ?? -1
    }
    IsEnclosed(t)
    {
        var i = this.roS[t];
        e = this.ooS[t];
        r = this.noS[t];
        for (let t = 0; t < CommonDefine_1.TWELVE; t++)
        {
            var s = t * CommonDefine_1.THREE;
            s = BubbleBarrierUtils_1.BubbleBarrierUtils.PackKey(i + BubbleBarrierDefine_1.neighborOffsets[s], e + BubbleBarrierDefine_1.neighborOffsets[1 + s], r + BubbleBarrierDefine_1.neighborOffsets[2 + s]);
            if (!this.soS.has(s)) return !1
        }
        return !0
    }
    Add(t, i, e, r)
    {
        var s, h, a;
        return !BubbleBarrierUtils_1.BubbleBarrierUtils.IsValidCoord(t, i, e) || 1024 <= this.v4i || (s = BubbleBarrierUtils_1.BubbleBarrierUtils.PackKey(t, i, e); this.soS.has(s)) ? -1 : (h = this.v4i++; this.roS[h] = t; this.ooS[h] = i; this.noS[h] = e; a = this.kG; this.Ubg[h] = t * a; this.xbg[h] = i * a; this.prS[h] = e * a; this.lRe[h] = r; this.RenderHandle[h] = -1; this.aoS[h] = s; this.soS.set(s, h); this.SoS(t * a, i * a, e * a), h)
    }
    RemoveAt(t)
    {
        var i = this.v4i - 1;
        if (this.soS.delete(this.aoS[t]); this.v4i = i; this.yoS = !0; t === i) return -1;
        this.roS[t] = this.roS[i];
        this.ooS[t] = this.ooS[i];
        this.noS[t] = this.noS[i];
        this.Ubg[t] = this.Ubg[i];
        this.xbg[t] = this.xbg[i];
        this.prS[t] = this.prS[i];
        this.lRe[t] = this.lRe[i];
        this.RenderHandle[t] = this.RenderHandle[i];
        var e = this.aoS[i];
        return this.aoS[t] = e;
        this.soS.set(e, t), i
    }
    SoS(t, i, e)
    {
        var r;
        this.yoS ? this.MoS() : (t - (r = 2 * this.Znl) < this.doS && (this.doS = t - r), i - r < this.moS && (this.moS = i - r), e - r < this.goS && (this.goS = e - r), t + r > this.foS && (this.foS = t + r), i + r > this.CoS && (this.CoS = i + r), e + r > this.poS && (this.poS = e + r), t -= BubbleBarrierUtils_1.BubbleBarrierUtils.UnpackX(this.coS) * this.kG, i -= BubbleBarrierUtils_1.BubbleBarrierUtils.UnpackY(this.coS) * this.kG, e -= BubbleBarrierUtils_1.BubbleBarrierUtils.UnpackZ(this.coS) * this.kG, (t = Math.sqrt(t * t + i * i + e * e) + r) * t > this.voS && (this.voS = t * t))
    }
    MoS()
    {
        var n = this.v4i;
        t = 2 * this.Znl;
        if (0 === n) this.doS = this.moS = this.goS = 0;
        this.foS = this.CoS = this.poS = 0;
        this.voS = 0;
        else
        {
            let i = 1 / 0;
            e = 1 / 0;
            r = 1 / 0;
            s = -1 / 0;
            h = -1 / 0;
            a = -1 / 0;
            var b = BubbleBarrierUtils_1.BubbleBarrierUtils.UnpackX(this.coS) * this.kG;
            B = BubbleBarrierUtils_1.BubbleBarrierUtils.UnpackY(this.coS) * this.kG;
            u = BubbleBarrierUtils_1.BubbleBarrierUtils.UnpackZ(this.coS) * this.kG;
            let l = 0;
            var o = this.Ubg;
            _ = this.xbg;
            f = this.prS;
            for (let t = 0; t < n; t++)
            {
                var v = o[t];
                D = _[t];
                m = f[t];
                v = (i = v < i ? v : i; e = D < e ? D : e; r = m < r ? m : r; s = v > s ? v : s; h = D > h ? D : h; a = m > a ? m : a, v - b);
                D = D - B;
                m = m - u;
                v = v * v + D * D + m * m;
                l = v > l ? v : l
            }
            this.doS = i - t;
            this.moS = e - t;
            this.goS = r - t;
            this.foS = s + t;
            this.CoS = h + t;
            this.poS = a + t;
            t = Math.sqrt(l) + t;
            this.voS = t * t
        }
        this.yoS = !1
    }
    EoS(t, i, e, r, s, h)
    {
        var t = BubbleBarrierUtils_1.BubbleBarrierUtils.UnpackX(this.coS) * this.kG - t;
        i = BubbleBarrierUtils_1.BubbleBarrierUtils.UnpackY(this.coS) * this.kG - i;
        e = BubbleBarrierUtils_1.BubbleBarrierUtils.UnpackZ(this.coS) * this.kG - e;
        a = t * t + i * i + e * e;
        return a <= this.voS || !((t = t * r + i * s + e * h) < 0) && a - t * t <= this.voS
    }
    IoS(i, e, r, s, h, a)
    {
        let l = 0;
        n = 1 / 0;
        for (let t = 0; t < CommonDefine_1.THREE; t++)
        {
            var b = 0 === t ? i : 1 === t ? e : r;
            B = 0 === t ? s : 1 === t ? h : a;
            u = 0 === t ? this.doS : 1 === t ? this.moS : this.goS;
            o = 0 === t ? this.foS : 1 === t ? this.CoS : this.poS;
            if (0 === B)
            {
                if (b < u || o < b) return -1
            }
            else
            {
                B = 1 / B;
                let t = (u - b) * B;
                i = (o - b) * B;
                t > i && (u = t; t = i; i = u);
                l = t > l ? t : l;
                n = i < n ? i : n
            }
        }
        return n < l ? -1 : n
    }
    Raycast(r, s, h, a, l, n, t)
    {
        t.Hit = !1;
        t.HitSlot = -1;
        t.AttachKey = -1;
        var b = this.v4i;
        if (0 !== b && (this.yoS && this.MoS(); this.EoS(r, s, h, a, l, n)))
        {
            var B = this.IoS(r, s, h, a, l, n);
            if (!(B < 0))
            {
                var u, o;
                _ = this.uoS;
                f = this.Ubg;
                v = this.xbg;
                D = this.prS;
                let i = B + 2 * this.Znl;
                e = -1;
                for (let t = 0; t < b; t++)
                {
                    var m = f[t] - r;
                    U = v[t] - s;
                    c = D[t] - h;
                    C = m * a + U * l + c * n;
                    m = m * m + U * U + c * c;
                    C < 0 && _ < m || (U = C * C - (m - _)) < 0 || 0 <= (c = C - Math.sqrt(U)) && c < i && (i = c; e = t)
                } - 1 !== e && (t.Hit = !0; t.HitSlot = e; B = r + a * (t.HitT = i) - f[e]; u = s + l * i - v[e]; o = h + n * i - D[e]; this.ToS(e, B, u, o, t))
            }
        }
    }
    ToS(t, i, e, r, s)
    {
        var h = this.roS[t];
        a = this.ooS[t];
        l = this.noS[t];
        let n = -1 / 0;
        b = -1;
        B = 0;
        u = 0;
        o = 0;
        for (let t = 0; t < CommonDefine_1.TWELVE; t++)
        {
            var _, f, v;
            D = t * CommonDefine_1.THREE;
            m = i * BubbleBarrierDefine_1.neighborDirs[D] + e * BubbleBarrierDefine_1.neighborDirs[1 + D] + r * BubbleBarrierDefine_1.neighborDirs[2 + D];
            m <= n || (_ = h + BubbleBarrierDefine_1.neighborOffsets[D]; f = a + BubbleBarrierDefine_1.neighborOffsets[1 + D]; D = l + BubbleBarrierDefine_1.neighborOffsets[2 + D]; v = BubbleBarrierUtils_1.BubbleBarrierUtils.PackKey(_, f, D); this.soS.has(v)) || (n = m; b = v; B = _; u = f; o = D)
        }
        s.AttachKey = b;
        s.AttachX = B;
        s.AttachY = u;
        s.AttachZ = o
    }
    FloodFillMatch(t)
    {
        var i = ++this._oS;
        e = this.loS;
        r = this.hoS;
        s = this.MatchResult;
        h = this.MatchDepth;
        a = this.DisconnectResult;
        l = this.lRe[t];
        let n = 0;
        b = 0;
        B = (r[b] = t, a[b] = 0, b++, e[t] = i, 0);
        for (s[B] = t, h[B] = 0, B++; n < b;)
        {
            var u = r[n];
            o = a[n];
            _ = (n++; this.roS[u]);
            f = this.ooS[u];
            v = this.noS[u];
            for (let t = 0; t < CommonDefine_1.TWELVE; t++)
            {
                var D = t * CommonDefine_1.THREE;
                D = BubbleBarrierUtils_1.BubbleBarrierUtils.PackKey(_ + BubbleBarrierDefine_1.neighborOffsets[D], f + BubbleBarrierDefine_1.neighborOffsets[1 + D], v + BubbleBarrierDefine_1.neighborOffsets[2 + D]);
                D = this.soS.get(D);
                void 0 !== D && e[D] !== i && this.lRe[D] === l && (e[D] = i, r[b] = D, a[b] = o + 1, b++, s[B] = D, h[B] = o + 1, B++)
            }
        }
        return this.MatchResultCount = B
    }
    CollectDisconnected()
    {
        var t = this.CoreSlot;
        if (this.DisconnectResultCount = 0, -1 === t) return 0;
        var i = ++this._oS;
        e = this.loS;
        r = this.hoS;
        let s = 0;
        h = 0;
        for (e[r[h++] = t] = i; s < h;)
        {
            var a = r[s++];
            l = this.roS[a];
            n = this.ooS[a];
            b = this.noS[a];
            for (let t = 0; t < CommonDefine_1.TWELVE; t++)
            {
                var B = t * CommonDefine_1.THREE;
                B = BubbleBarrierUtils_1.BubbleBarrierUtils.PackKey(l + BubbleBarrierDefine_1.neighborOffsets[B], n + BubbleBarrierDefine_1.neighborOffsets[1 + B], b + BubbleBarrierDefine_1.neighborOffsets[2 + B]);
                B = this.soS.get(B);
                void 0 !== B && e[B] !== i && (e[B] = i, r[h++] = B)
            }
        }
        var u = this.v4i;
        let o = 0;
        var _ = this.DisconnectResult;
        for (let t = 0; t < u; t++) e[t] !== i && (_[o++] = t);
        return this.DisconnectResultCount = o
    }
    SimulateMatch(t, i, e, r)
    {
        t = this.Add(t, i, e, r);
        return -1 === t ? this.MatchResultCount = 0 : (i = this.FloodFillMatch(t); this.RemoveAt(t), i)
    }
}
exports.BubbleWorld = BubbleWorld;
//# sourceMappingURL=BubbleWorld.js.map
