"use strict";
var __decorate = this && this.__decorate || function (e, t, i, r)
{
    var s;
    h = arguments.length;
    o = h < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, r);
    else
        for (var n = e.length - 1; 0 <= n; n--)(s = e[n]) && (o = (h < 3 ? s(o) : 3 < h ? s(t, i, o) : s(t, i)) || o);
    return 3 < h && o && Object.defineProperty(t, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BubbleBarrierComponent = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
BubbleBarrierDefine_1 = require("./BubbleBarrierDefine");
BubbleBarrierUtils_1 = require("./BubbleBarrierUtils");
BubbleRendererFactory_1 = require("./BubbleRendererFactory");
BubbleRotationSolver_1 = require("./BubbleRotationSolver");
BubbleWorld_1 = require("./BubbleWorld");
let BubbleBarrierComponent = class BubbleBarrierComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.pDe = void 0;
        this.hiS = new BubbleWorld_1.BubbleWorld;
        this.liS = void 0;
        this._iS = void 0;
        this.uiS = void 0;
        this.ac = 0;
        this.ciS = BubbleBarrierDefine_1.DEFAULT_ROTATE_DURATION_SEC;
        this.uUm = BubbleBarrierDefine_1.DEFAULT_ROTATE_ANGLE;
        this.diS = new BubbleRotationSolver_1.BubbleRotationSolver;
        this.miS = void 0;
        this.sBr = void 0;
        this.Ob0 = void 0;
        this.giS = 0;
        this.fiS = BubbleBarrierDefine_1.DEFAULT_CORE_CHARGE_MAX;
        this.CiS = BubbleBarrierDefine_1.DEFAULT_ELIMINATE_CASCADE_DELAY;
        this.piS = new Set;
        this.viS = new Set;
        this.yiS = !0;
        this.SiS = {
            Hit: !1,
            HitSlot: -1,
            HitT: 0,
            AttachKey: -1,
            AttachX: 0,
            AttachY: 0,
            AttachZ: 0
        };
        this.MiS = {
            MatchCount: 0,
            DisconnectCount: 0,
            RemainCount: 0
        };
        this.EiS = void 0
    }
    OnCreate(e)
    {
        return e ? (this.pDe = e; this.uUm = e.RotateAngle ?? BubbleBarrierDefine_1.DEFAULT_ROTATE_ANGLE; this.ciS = e.RotateDuration ?? BubbleBarrierDefine_1.DEFAULT_ROTATE_DURATION_SEC; this.CiS = e.EliminateCascadeDelay ?? BubbleBarrierDefine_1.DEFAULT_ELIMINATE_CASCADE_DELAY; this.EiS = {
            OnBubbleAttached: e =>
            {
                this.IiS(e);
                this.TiS(e)
            },
            RemoveBatch: (e, t, i, r) =>
            {
                this.RiS(e, t, i, r)
            }
        }, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[BubbleBarrier] 缺少初始化参数"), !1)
    }
    OnInit()
    {
        var e = this.pDe;
        t = BubbleBarrierUtils_1.BubbleBarrierUtils.LoadLevelJson(e.JsonPath);
        if (!t) return !1;
        if (!this.LiS()) return !1;
        if (this.liS = BubbleRendererFactory_1.BubbleRendererFactory.Create(e.RendererType), !this.liS.Initialize(this._iS; this.uiS, e)) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[BubbleBarrier] 表现层初始化失败", ["rendererType", e.RendererType ?? 0]), !1;
        var i = void 0 !== e.BubbleRadius ? e.BubbleRadius * Math.SQRT2 : t.Scale;
        r = (BubbleBarrierUtils_1.BubbleBarrierUtils.PopulateWorld(this.hiS, t, i); this.hiS);
        let s = 0;
        for (let e = 0; e < r.Count; e++) r.IsEnclosed(e) || (this.IiS(e), s++);
        return this.ac = 1, Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 73, "[BubbleBarrier] 初始化完成", ["total", r.Count], ["shellInstances", s], ["scale", i], ["rendererType", e.RendererType ?? 0]), !0
    }
    OnEnd()
    {
        return this.liS?.Destroy();
        this.liS = void 0;
        this._iS && (ActorSystem_1.ActorSystem.Put("BubbleBarrier.End"; this._iS); this._iS = void 0);
        this.uiS = void 0;
        this.piS.clear();
        this.viS.clear(), !(this.ac = 0)
    }
    OnTick(e)
    {
        2 === this.ac && this.wiS(e);
        this.liS?.Tick(e)
    }
    get BarrierState()
    {
        return this.ac
    }
    get RemainCount()
    {
        return this.hiS.RemainNonCoreCount
    }
    UpdateAimPreview(e, t, i)
    {
        if (1 !== this.ac) return this.ClearAimPreview(), !1;
        e = this.biS(e, t);
        if (!e.Hit || e.AttachKey < 0) return this.ClearAimPreview(), e.Hit;
        var t = this.hiS.GridScale;
        r = (this.liS?.ShowGhost(e.AttachX * t, e.AttachY * t, e.AttachZ * t); this.yiS ? this.viS : this.piS);
        s = (r.clear(); this.hiS);
        if (s.SimulateMatch(e.AttachX, e.AttachY, e.AttachZ, i) >= CommonDefine_1.THREE)
            for (let e = 1; e < s.MatchResultCount; e++)
            {
                var h = s.RenderHandle[s.MatchResult[e]]; -
                1 !== h && r.add(h)
            }
        return this.PiS(r), !0
    }
    ClearAimPreview()
    {
        this.liS?.HideGhost();
        var e = this.yiS ? this.piS : this.viS;
        if (0 < e.size)
        {
            for (const t of e) this.liS?.SetBlink(t, !1);
            e.clear()
        }
    }
    Fire(e, t, i)
    {
        if (2 === this.ac || 4 === this.ac) return !1;
        this.ClearAimPreview();
        var r = this.biS(e, t);
        if (!r.Hit) return !1;
        if (3 === this.ac) this.DiS();
        else
        {
            if (r.AttachKey < 0) return !1;
            this.AiS(r.AttachX, r.AttachY, r.AttachZ, i; this.MiS);
            0 === this.hiS.RemainNonCoreCount ? (this.ac = 3; this.UiS()) : this.NRm(e, t, r.HitT)
        }
        return !0
    }
    get LastSettleResult()
    {
        return this.MiS
    }
    AiS(e, t, i, r, s)
    {
        BubbleBarrierUtils_1.BubbleBarrierUtils.Settle(this.hiS, e, t, i, r, s; this.EiS)
    }
    RiS(t, i, r, s)
    {
        BubbleBarrierUtils_1.BubbleBarrierUtils.SortSlotsDesc(t, i, r);
        for (let e = 0; e < r; e++)
        {
            var h = i ? i[e] * this.CiS : 0;
            this.xiS(t[e], s, h)
        }
    }
    NRm(e, t, i)
    {
        var r, s, h, o, n;
        this.uiS && (s = this.hiS; o = this.uiS.D_K2_GetComponentToWorld(); n = 0 <= (h = s.CoreSlot) ? s.GetLocalX(h) : 0; r = 0 <= h ? s.GetLocalY(h) : 0; s = 0 <= h ? s.GetLocalZ(h) : 0; h = UE.KismetMathLibrary.D_TransformLocation(o, new UE.VectorDouble(n, r, s)); this.diS.Start(h.X, h.Y, h.Z, e.X + t.X * i, e.Y + t.Y * i, e.Z + t.Z * i, t.X, t.Y, t.Z; this.uUm; this.ciS)) && (o = this.diS; this.sBr = new UE.Vector(o.AxisX, o.AxisY, o.AxisZ); n = this.uiS.K2_GetComponentLocation(); this.Ob0 = new UE.Vector(n.X - h.X, n.Y - h.Y, n.Z - h.Z); this.miS = this.uiS.K2_GetComponentRotation(); this.ac = 2)
    }
    wiS(e)
    {
        var t = this.diS;
        e = t.Tick(e);
        i = UE.KismetMathLibrary.RotatorFromAxisAndAngle(this.sBr, e);
        i = UE.KismetMathLibrary.ComposeRotators(this.miS, i);
        e = UE.KismetMathLibrary.RotateAngleAxis(this.Ob0, e; this.sBr);
        e = new UE.Vector(t.PivotX + e.X, t.PivotY + e.Y, t.PivotZ + e.Z);
        this.uiS.K2_SetWorldLocationAndRotation(e, i, !1, void 0, !1), t.IsFinished && (this.ac = 1)
    }
    UiS()
    {
        this.giS = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 73, "[BubbleBarrier] 杂色清空，进入核心阶段")
    }
    DiS()
    {
        this.giS++;
        var e, t;
        i = this.hiS;
        r = i.CoreSlot;
        0 <= r && -1 !== (e = i.RenderHandle[r]) && (t = 1 + this.giS * BubbleBarrierDefine_1.CORE_CHARGE_SCALE_STEP; this.liS?.SetBubbleScale(e; i.GetLocalX(r); i.GetLocalY(r); i.GetLocalZ(r), t));
        this.giS >= this.fiS && (0 <= r && this.xiS(r, 0, 0); this.ac = 4, Log_1.Log.CheckInfo()) && Log_1.Log.Info("LevelPlay", 73, "[BubbleBarrier] 核心爆炸，本轮结束")
    }
    LiS()
    {
        return this._iS = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble);
        this._iS ? (this.uiS = this._iS.AddComponentByClass(UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[BubbleBarrier] 屏障 Actor 创建失败"), !1)
    }
    IiS(e)
    {
        var t;
        i = this.hiS; -
        1 === i.RenderHandle[e] && (t = this.liS.CreateBubble(e; i.GetLocalX(e); i.GetLocalY(e); i.GetLocalZ(e); i.GetColor(e)), i.RenderHandle[e] = t)
    }
    TiS(t)
    {
        var i = this.hiS;
        for (let e = 0; e < CommonDefine_1.TWELVE; e++)
        {
            var r;
            s = i.GetNeighborSlot(t, e); -
            1 !== s && (-1 !== (r = i.RenderHandle[s]) && i.IsEnclosed(s)) && (this.liS.ReleaseBubble(r; i.GetLocalX(s); i.GetLocalY(s); i.GetLocalZ(s)), i.RenderHandle[s] = -1)
        }
    }
    xiS(e, t, i)
    {
        var r = this.hiS;
        s = r.RenderHandle[e];
        h = r.GetLocalX(e);
        o = r.GetLocalY(e);
        n = r.GetLocalZ(e); -
        1 !== r.RemoveAt(e) && -1 !== (r = r.RenderHandle[e]) && this.liS.OnSlotHandleMoved(r, e);
        this.BiS(h, o, n), -1 !== s && this.liS.EliminateBubble(s, h, o, n, i)
    }
    BiS(e, t, i)
    {
        var r = this.hiS;
        s = r.GridScale;
        h = Math.round(e / s);
        o = Math.round(t / s);
        n = Math.round(i / s);
        for (let e = 0; e < CommonDefine_1.TWELVE; e++)
        {
            var a = this.kiS(h, o, n, e); -
            1 !== a && -1 === r.RenderHandle[a] && this.IiS(a)
        }
    }
    kiS(e, t, i, r)
    {
        r *= CommonDefine_1.THREE;
        return this.hiS.GetSlot(BubbleBarrierUtils_1.BubbleBarrierUtils.PackKey(e + BubbleBarrierDefine_1.neighborOffsets[r], t + BubbleBarrierDefine_1.neighborOffsets[1 + r], i + BubbleBarrierDefine_1.neighborOffsets[2 + r]))
    }
    biS(e, t)
    {
        var i;
        r = this.SiS;
        return this.uiS ? (i = this.uiS.K2_GetComponentToWorld(); e = UE.KismetMathLibrary.InverseTransformLocation(i, e); i = UE.KismetMathLibrary.InverseTransformDirection(i, t); t = Math.sqrt(i.X * i.X + i.Y * i.Y + i.Z * i.Z); this.hiS.Raycast(e.X, e.Y, e.Z, i.X * (e = 1e-8 < t ? 1 / t : 0), i.Y * e, i.Z * e, r)) : (r.Hit = !1; r.AttachKey = -1), r
    }
    PiS(e)
    {
        var t = this.yiS ? this.piS : this.viS;
        for (const i of t) e.has(i) || this.liS?.SetBlink(i, !1);
        for (const r of e) t.has(r) || this.liS?.SetBlink(r, !0);
        t.clear();
        this.yiS = !this.yiS
    }
};
BubbleBarrierComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(390)], BubbleBarrierComponent);
exports.BubbleBarrierComponent = BubbleBarrierComponent;
//# sourceMappingURL=BubbleBarrierComponent.js.map
