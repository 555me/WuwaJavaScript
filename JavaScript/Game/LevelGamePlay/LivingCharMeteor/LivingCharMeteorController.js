"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LivingCharMeteorController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
class LivingCharMeteorController extends ControllerBase_1.ControllerBase
{
    static OnClear()
    {
        return this.qFt(), !0
    }
    static OnLeaveLevel()
    {
        return this.qFt(), !0
    }
    static WakeUp()
    {
        this.Wyv || (this.Wyv = !0; this.c$e(); this.P9v())
    }
    static GetTargetActorsWithAutoWake(e)
    {
        this.WakeUp();
        this.Kyv();
        this.GetTargetActors(e)
    }
    static GetTargetActors(e)
    {
        e.Empty();
        var t = this.Qyv;
        if (this.A9v(t, !0))
        {
            0 === t.length && 0 < this.Xyv.size && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石索敌失败：候选陨石均未通过筛选", ["candidateCount";
this.Xyv.size]);
            this.U9v(t);
            for (const i of t) e.Add(i.Actor)
        }
        t.length = 0
    }
    static A9v(e, t)
    {
        if (e.length = 0, !this.Wyv) return t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石索敌失败：Controller未唤醒");
        this.D9v(), !1;
        var i = Global_1.Global.CharacterController;
        if (!i?.IsValid()) return t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石索敌失败：玩家Controller无效");
        this.x9v();
        this.D9v(), !1;
        if (0 === this.Xyv.size) t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石索敌失败：候选陨石为空");
        this.D9v();
        else
        {
            i.GetViewportSize(this.B9v; this.k9v);
            var r = (0, puerts_1.$unref)(this.B9v);
            o = (0, puerts_1.$unref)(this.k9v);
            s = r / 2;
            n = o / 2;
            i = Global_1.Global.CharacterCameraManager?.D_GetCameraLocation();
            if (!i) return t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石索敌失败：玩家相机无效");
            this.x9v();
            this.D9v(), !1;
            this.Kxr.FromUeVector(i);
            for (const h of this.Xyv)
            {
                var a = this.gHp(h, r, o, s, n, t);
                a ? e.push(a) : this.G9v(h)
            }
            e.sort((e, t) => e.ScreenDistSquared - t.ScreenDistSquared || e.DistanceSquared - t.DistanceSquared)
        }
        return !0
    }
    static gHp(e, t, i, r, o; s = !0)
    {
        var n = this.Yyv(e, s);
        if (n)
        {
            var a = this.zyv(n, s);
            if (a)
            {
                if (this.Jyv(a.Location, t, i)) return i = (t = (0, puerts_1.$unref)(this.S$e)).X - r;
                r = t.Y - o;
                this.kRe.FromUeVector(a.Location);
                this.kRe.SubtractionEqual(this.Kxr),
                {
                    Entity: n,
                    Actor: a.Actor,
                    ScreenDistSquared: i * i + r * r,
                    DistanceSquared: this.kRe.SizeSquared()
                };
                s && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石候选过滤：Actor不在屏幕内", ["entityId", e])
            }
        }
    }
    static Yyv(e; t = !0)
    {
        var i = EntitySystem_1.EntitySystem.Get(e);
        if (i?.Valid && i.Active)
        {
            var r = i.GetComponent(0);
            if (r && !r.GetRemoveState() && this.Zyv(e))
            {
                r = i.GetComponent(148);
                if (r?.IsInState(3)) t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石候选过滤：实体处于Destroy状态", ["entityId", e]);
                this.Xyv.delete(e);
                else if (r?.IsInState(4)) t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石候选过滤：实体处于Completed状态", ["entityId", e]);
                else
                {
                    if (i.GetComponent(213)?.HasTag(this.eSv)) return i;
                    t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石候选过滤：缺少可成为GA目标Tag", ["entityId", e])
                }
            }
            else t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石候选过滤：实体数据无效或类型不匹配", ["entityId", e]);
            this.Xyv.delete(e)
        }
        else t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石候选过滤：实体无效或未激活", ["entityId", e]);
        this.Xyv.delete(e)
    }
    static U9v(e)
    {
        var t = this.q9v;
        t.clear();
        for (const r of e) t.add(r.Entity.Id);
        for (const o of this.t2) t.has(o) || this.G9v(o);
        for (const s of t)
        {
            var i = EntitySystem_1.EntitySystem.Get(s);
            i && this.Dwv(i)
        }
        this.t2.clear();
        for (const n of t) this.t2.add(n);
        t.clear()
    }
    static Dwv(e)
    {
        var t = e.GetComponent(213);
        t?.HasTag(this.xwv) || t?.AddTag(this.xwv);
        this.t2.add(e.Id)
    }
    static G9v(e)
    {
        var t = EntitySystem_1.EntitySystem.Get(e)?.GetComponent(213);
        t?.HasTag(this.xwv) && t.RemoveTag(this.xwv);
        this.t2.delete(e)
    }
    static D9v()
    {
        for (const e of this.t2) this.G9v(e);
        this.t2.clear()
    }
    static x9v()
    {
        for (const e of this.Xyv) this.G9v(e)
    }
    static zyv(e; t = !0)
    {
        var i = e.GetComponent(1)?.Owner;
        if (i?.IsValid())
        {
            var r = e.GetComponent(219);
            o = (r?.TryRefreshShowActor(), r?.CurLevelPrefabShowActor ?? i);
            if (o?.IsValid() && o.WasRecentlyRenderedOnScreen()) return {
                Actor: i,
                Location: r?.GetReferenceActor("Center")?.D_K2_GetActorLocation() ?? i.D_K2_GetActorLocation()
            };
            t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石候选过滤：Actor未在屏幕渲染", ["entityId", e.Id])
        }
        else t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 106, "活字陨石候选过滤：Actor无效", ["entityId", e.Id])
    }
    static Jyv(e, t, i)
    {
        return !!UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController, e; this.S$e) && 0 <= (e = (0, puerts_1.$unref)(this.S$e)).X && e.X <= t && 0 <= e.Y && e.Y <= i
    }
    static Zyv(e)
    {
        return "LivingCharMeteor" === (EntitySystem_1.EntitySystem.Get(e)?.GetComponent(0))?.GetPbModelConfig()?.EntityType
    }
    static c$e()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CreateEntity; this.Jpe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CreateEntity; this.Jpe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity; this.zpe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.zpe)
    }
    static m$e()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CreateEntity; this.Jpe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CreateEntity; this.Jpe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity; this.zpe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.zpe)
    }
    static tSv()
    {
        this.m$e();
        this.O9v();
        this.x9v();
        this.D9v();
        this.Xyv.clear();
        this.Wyv = !1;
        this.iSv = void 0
    }
    static Kyv()
    {
        this.rSv();
        this.iSv = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.tSv()
        }; this.oSv, void 0, "LivingCharMeteorController.Sleep")
    }
    static rSv()
    {
        var e = this.iSv;
        void 0 !== e && TimerSystem_1.GameplayTimerSystem.Has(e) && TimerSystem_1.GameplayTimerSystem.Remove(e);
        this.iSv = void 0
    }
    static P9v()
    {
        void 0 !== this.CMi && TimerSystem_1.GameplayTimerSystem.Has(this.CMi) || (this.CMi = TimerSystem_1.GameplayTimerSystem.Next(this.F9v, void 0, "LivingCharMeteorController.Tick"))
    }
    static O9v()
    {
        var e = this.CMi;
        void 0 !== e && TimerSystem_1.GameplayTimerSystem.Has(e) && TimerSystem_1.GameplayTimerSystem.Remove(e);
        this.CMi = void 0
    }
    static N9v()
    {
        var e = this.Qyv;
        this.A9v(e, !1) && this.U9v(e);
        e.length = 0
    }
    static qFt()
    {
        this.rSv();
        this.tSv()
    }
}(exports.LivingCharMeteorController = LivingCharMeteorController).Wyv = !1;
LivingCharMeteorController.iSv = void 0;
LivingCharMeteorController.CMi = void 0;
LivingCharMeteorController.Xyv = new Set, LivingCharMeteorController.S$e = (0, puerts_1.$ref)(void 0);
LivingCharMeteorController.B9v = (0, puerts_1.$ref)(0);
LivingCharMeteorController.k9v = (0, puerts_1.$ref)(0);
LivingCharMeteorController.Kxr = Vector_1.Vector.Create();
LivingCharMeteorController.kRe = Vector_1.Vector.Create();
LivingCharMeteorController.Qyv = [];
LivingCharMeteorController.q9v = new Set;
LivingCharMeteorController.t2 = new Set;
LivingCharMeteorController.eSv = 1118482621;
LivingCharMeteorController.xwv = -678750530;
LivingCharMeteorController.oSv = 6e4;
LivingCharMeteorController.Jpe = (e, t) =>
{
    "LivingCharMeteor" === e.GetPbModelConfig()?.EntityType && LivingCharMeteorController.Xyv.add(t.Id)
};
LivingCharMeteorController.zpe = (e, t) =>
{
    LivingCharMeteorController.G9v(t.Id), LivingCharMeteorController.Xyv.delete(t.Id)
};
LivingCharMeteorController.F9v = () =>
{
    LivingCharMeteorController.CMi = void 0, LivingCharMeteorController.Wyv && (LivingCharMeteorController.N9v(), LivingCharMeteorController.P9v())
};
//# sourceMappingURL=LivingCharMeteorController.js.map
