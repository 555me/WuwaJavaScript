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
        this.ORv || (this.ORv = !0; this.c$e(); this.Oay())
    }
    static GetTargetActorsWithAutoWake(e)
    {
        this.WakeUp();
        this.FRv();
        this.GetTargetActors(e)
    }
    static GetTargetActors(e)
    {
        e.Empty();
        var t = this.NRv;
        if (this.Fay(t, !0))
        {
            0 === t.length && 0 < this.VRv.size && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石索敌失败：候选陨石均未通过筛选", ["candidateCount";
this.VRv.size]);
            this.Nay(t);
            for (const i of t) e.Add(i.Actor)
        }
        t.length = 0
    }
    static Fay(e, t)
    {
        if (e.length = 0, !this.ORv) return t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石索敌失败：Controller未唤醒");
        this.Vay(), !1;
        var i = Global_1.Global.CharacterController;
        if (!i?.IsValid()) return t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石索敌失败：玩家Controller无效");
        this.Hay();
        this.Vay(), !1;
        if (0 === this.VRv.size) t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石索敌失败：候选陨石为空");
        this.Vay();
        else
        {
            i.GetViewportSize(this.jay; this.$ay);
            var r = (0, puerts_1.$unref)(this.jay);
            o = (0, puerts_1.$unref)(this.$ay);
            s = r / 2;
            n = o / 2;
            i = Global_1.Global.CharacterCameraManager?.D_GetCameraLocation();
            if (!i) return t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石索敌失败：玩家相机无效");
            this.Hay();
            this.Vay(), !1;
            this.Kxr.FromUeVector(i);
            for (const h of this.VRv)
            {
                var a = this.gHp(h, r, o, s, n, t);
                a ? e.push(a) : this.Kay(h)
            }
            e.sort((e, t) => e.ScreenDistSquared - t.ScreenDistSquared || e.DistanceSquared - t.DistanceSquared)
        }
        return !0
    }
    static gHp(e, t, i, r, o; s = !0)
    {
        var n = this.HRv(e, s);
        if (n)
        {
            var a = this.jRv(n, s);
            if (a)
            {
                if (this.$Rv(a.Location, t, i)) return i = (t = (0, puerts_1.$unref)(this.S$e)).X - r;
                r = t.Y - o;
                this.kRe.FromUeVector(a.Location);
                this.kRe.SubtractionEqual(this.Kxr),
                {
                    Entity: n,
                    Actor: a.Actor,
                    ScreenDistSquared: i * i + r * r,
                    DistanceSquared: this.kRe.SizeSquared()
                };
                s && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石候选过滤：Actor不在屏幕内", ["entityId", e])
            }
        }
    }
    static HRv(e; t = !0)
    {
        var i = EntitySystem_1.EntitySystem.Get(e);
        if (i?.Valid)
        {
            var r = i.GetComponent(0);
            if (r && !r.GetRemoveState() && this.WRv(e))
            {
                r = i.GetComponent(151);
                if (r?.IsInState(3)) t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石候选过滤：实体处于Destroy状态", ["entityId", e]);
                this.VRv.delete(e);
                else if (r?.IsInState(4)) t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石候选过滤：实体处于Completed状态", ["entityId", e]);
                else
                {
                    if (i.GetComponent(220)?.HasTag(this.KRv)) return i;
                    t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石候选过滤：缺少可成为GA目标Tag", ["entityId", e])
                }
            }
            else t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石候选过滤：实体数据无效或类型不匹配", ["entityId", e]);
            this.VRv.delete(e)
        }
        else t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石候选过滤：实体无效", ["entityId", e]);
        this.VRv.delete(e)
    }
    static Nay(e)
    {
        var t = this.Qay;
        t.clear();
        for (const r of e) t.add(r.Entity.Id);
        for (const o of this.t2) t.has(o) || this.Kay(o);
        for (const s of t)
        {
            var i = EntitySystem_1.EntitySystem.Get(s);
            i && this.Qkv(i)
        }
        this.t2.clear();
        for (const n of t) this.t2.add(n);
        t.clear()
    }
    static Qkv(e)
    {
        var t = e.GetComponent(220);
        t?.HasTag(this.Xkv) || t?.AddTag(this.Xkv);
        this.t2.add(e.Id)
    }
    static Kay(e)
    {
        var t = EntitySystem_1.EntitySystem.Get(e)?.GetComponent(220);
        t?.HasTag(this.Xkv) && t.RemoveTag(this.Xkv);
        this.t2.delete(e)
    }
    static Vay()
    {
        for (const e of this.t2) this.Kay(e);
        this.t2.clear()
    }
    static Hay()
    {
        for (const e of this.VRv) this.Kay(e)
    }
    static jRv(e; t = !0)
    {
        var i = e.GetComponent(1)?.Owner;
        if (i?.IsValid())
        {
            var r = e.GetComponent(226);
            o = (r?.TryRefreshShowActor(), r?.CurLevelPrefabShowActor ?? i);
            if (o?.IsValid() && o.WasRecentlyRenderedOnScreen()) return {
                Actor: i,
                Location: r?.GetReferenceActor("Center")?.D_K2_GetActorLocation() ?? i.D_K2_GetActorLocation()
            };
            t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石候选过滤：Actor未在屏幕渲染", ["entityId", e.Id])
        }
        else t && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 107, "活字陨石候选过滤：Actor无效", ["entityId", e.Id])
    }
    static $Rv(e, t, i)
    {
        return !!UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController, e; this.S$e) && 0 <= (e = (0, puerts_1.$unref)(this.S$e)).X && e.X <= t && 0 <= e.Y && e.Y <= i
    }
    static WRv(e)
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
    static QRv()
    {
        this.m$e();
        this.Xay();
        this.Hay();
        this.Vay();
        this.VRv.clear();
        this.ORv = !1;
        this.XRv = void 0
    }
    static FRv()
    {
        this.YRv();
        this.XRv = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.QRv()
        }, TimerSystem_1.MAX_TIME, void 0, "LivingCharMeteorController.Sleep")
    }
    static YRv()
    {
        var e = this.XRv;
        void 0 !== e && TimerSystem_1.GameplayTimerSystem.Has(e) && TimerSystem_1.GameplayTimerSystem.Remove(e);
        this.XRv = void 0
    }
    static Oay()
    {
        void 0 !== this.CMi && TimerSystem_1.GameplayTimerSystem.Has(this.CMi) || (this.CMi = TimerSystem_1.GameplayTimerSystem.Next(this.Yay, void 0, "LivingCharMeteorController.Tick"))
    }
    static Xay()
    {
        var e = this.CMi;
        void 0 !== e && TimerSystem_1.GameplayTimerSystem.Has(e) && TimerSystem_1.GameplayTimerSystem.Remove(e);
        this.CMi = void 0
    }
    static zay()
    {
        var e = this.NRv;
        this.Fay(e, !1) && this.Nay(e);
        e.length = 0
    }
    static qFt()
    {
        this.YRv();
        this.QRv()
    }
}(exports.LivingCharMeteorController = LivingCharMeteorController).ORv = !1;
LivingCharMeteorController.XRv = void 0;
LivingCharMeteorController.CMi = void 0;
LivingCharMeteorController.VRv = new Set, LivingCharMeteorController.S$e = (0, puerts_1.$ref)(void 0);
LivingCharMeteorController.jay = (0, puerts_1.$ref)(0), LivingCharMeteorController.$ay = (0, puerts_1.$ref)(0);
LivingCharMeteorController.Kxr = Vector_1.Vector.Create();
LivingCharMeteorController.kRe = Vector_1.Vector.Create();
LivingCharMeteorController.NRv = [];
LivingCharMeteorController.Qay = new Set;
LivingCharMeteorController.t2 = new Set;
LivingCharMeteorController.KRv = 1118482621;
LivingCharMeteorController.Xkv = -678750530;
LivingCharMeteorController.Jpe = (e, t) =>
{
    "LivingCharMeteor" === e.GetPbModelConfig()?.EntityType && LivingCharMeteorController.VRv.add(t.Id)
};
LivingCharMeteorController.zpe = (e, t) =>
{
    LivingCharMeteorController.Kay(t.Id), LivingCharMeteorController.VRv.delete(t.Id)
};
LivingCharMeteorController.Yay = () =>
{
    LivingCharMeteorController.CMi = void 0, LivingCharMeteorController.ORv && (LivingCharMeteorController.zay(), LivingCharMeteorController.Oay())
};
//# sourceMappingURL=LivingCharMeteorController.js.map
