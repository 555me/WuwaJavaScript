"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.JellyfishBarrierRippleAbility = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../../Core/Common/Log");
Quat_1 = require("../../../../../../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../../../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../../Common/Event/EventSystem");
EffectSystem_1 = require("../../../../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../../../../GlobalData");
LevelEntityAbilityBase_1 = require("../../../../../../../LevelEntityAbility/LevelEntityAbilityBase");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
JellyfishFollowDefine_1 = require("./JellyfishFollowDefine");
LOG_PREFIX = "[JellyfishBarrierRippleAbility]";
class JellyfishBarrierRippleAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.KvE = new Map;
        this.QvE = new Set;
        this.XvE = new Map;
        this.Z4r = !1;
        this.YvE = !1;
        this.Wnr = Vector_1.Vector.Create();
        this.zvE = Vector_1.Vector.Create();
        this.cz = Vector_1.Vector.Create();
        this.Wse = Vector_1.Vector.Create();
        this.JvE = Vector_1.Vector.Create();
        this.ZvE = Vector_1.Vector.Create();
        this.eSE = Vector_1.Vector.Create();
        this.tSE = Vector_1.Vector.Create();
        this.e7o = Quat_1.Quat.Create();
        this.Jpe = (t, i) =>
        {
            i.Entity?.GetComponent(226) && this.QvE.add(i.Id)
        };
        this.zpe = (t, i) =>
        {
            this.KvE.delete(i.Id);
            this.QvE.delete(i.Id);
            this.XvE.delete(i.Id)
        }
    }
    ShouldActivate(t)
    {
        return JellyfishBarrierRippleAbility.iSE(t)
    }
    ShouldDeactivate(t)
    {
        return !JellyfishBarrierRippleAbility.iSE(t)
    }
    static iSE(t)
    {
        var i = ControllerHolder_1.ControllerHolder.BlackboardController;
        return i.GetBooleanValueByEntity(t.Id, "IsInMoving") || (i.GetBooleanValueByEntity(t.Id, "NeedBack") ?? !1)
    }
    OnActivated(t)
    {
        this.YvE = !1;
        this.XvE.clear();
        this.rSE();
        this.sPy()
    }
    OnDeactivated(t)
    {
        this.ht()
    }
    OnDestroy(t)
    {
        this.ht()
    }
    OnTick(t, i)
    {
        if (this.oSE(i); this.nSE(); 0 === this.KvE.size) this.YvE = !1;
        else
        {
            var i = t.GetComponent(1);
            e = i?.Owner;
            if (i && e && !e.bHidden)
            {
                var s = i.ActorLocationProxy;
                if (this.YvE)
                {
                    s.Subtraction(this.Wnr; this.zvE);
                    e = this.zvE.SizeSquared();
                    if (0 < e && e <= JellyfishFollowDefine_1.BARRIER_MAX_STEP_DISTANCE * JellyfishFollowDefine_1.BARRIER_MAX_STEP_DISTANCE)
                        for (var [r, h] of this.KvE) this.sSE(t, r, h, s);
                    this.Wnr.DeepCopy(s)
                }
                else this.Wnr.DeepCopy(s);
                this.YvE = !0
            }
            else this.YvE = !1
        }
    }
    sSE(t, i, e, s)
    {
        var r, h;
        this.XvE.has(i) || ((h = e.IsValid() ? e.DetectBox : void 0) ? e.bHidden || JellyfishBarrierRippleAbility.aSE(i) || (this.JvE.FromUeVector(h.D_K2_GetComponentLocation()); this.ZvE.FromUeVector(h.GetRightVector()); this.Wnr.Subtraction(this.JvE; this.cz); r = this.cz.DotProduct(this.ZvE), s.Subtraction(this.JvE; this.cz), 0 < r == 0 < (s = this.cz.DotProduct(this.ZvE))) || (this.zvE.Multiply(r / (r - s); this.Wse); this.Wnr.Addition(this.Wse; this.Wse); s = h.GetScaledBoxExtent(); this.eSE.FromUeVector(h.GetForwardVector()); this.tSE.FromUeVector(h.GetUpVector()); this.Wse.Subtraction(this.JvE; this.cz), Math.abs(this.cz.DotProduct(this.eSE)) > s.X) || Math.abs(this.cz.DotProduct(this.tSE)) > s.Z || (0 === (h = e.RippleEffect.ToAssetPathName()).length ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Jellyfish", 10, LOG_PREFIX + " 屏障波纹蓝图未配置RippleEffect", ["BarrierEntityId", i]); this.XvE.set(i, JellyfishFollowDefine_1.BARRIER_RIPPLE_COOLDOWN_MS)) : (0 < r ? this.cz.DeepCopy(this.ZvE) : this.ZvE.UnaryNegation(this.cz); this.cz.ToOrientationQuat(this.e7o); s = new UE.TransformDouble(this.e7o.ToUeQuat(); this.Wse.ToUeVector(), Vector_1.Vector.OneVectorDouble), EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, s, h, LOG_PREFIX); this.XvE.set(i, JellyfishFollowDefine_1.BARRIER_RIPPLE_COOLDOWN_MS), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Jellyfish", 10, LOG_PREFIX + " 水母穿过屏障，播放波纹", ["EntityId", t.Id], ["BarrierEntityId", i], ["Effect", h]))) : (this.KvE.delete(i); this.QvE.add(i)))
    }
    static aSE(t)
    {
        t = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(t)?.Entity?.GetComponent(1)?.Owner;
        return !t || t.bHidden
    }
    oSE(t)
    {
        for (var [i, e] of this.XvE)
        {
            e = e - t;
            e <= 0 ? this.XvE.delete(i) : this.XvE.set(i, e)
        }
    }
    rSE()
    {
        this.KvE.clear();
        this.QvE.clear();
        for (const t of ModelManager_1.ModelManager.CreatureModel?.GetAllEntities() ?? []) t.Entity?.GetComponent(226) && this.QvE.add(t.Id);
        this.nSE()
    }
    nSE()
    {
        for (const e of this.QvE)
        {
            var t;
            i = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(e)?.Entity?.GetComponent(226);
            i ? (t = i.GetInteractionMainActor())?.IsValid() ? (this.QvE.delete(e), (t = t.GetActorByKey(JellyfishFollowDefine_1.BARRIER_RIPPLE_ACTOR_KEY))?.IsA(UE.BP_JellyfishBarrierRipple_C.StaticClass()) && this.KvE.set(e, t)) : i.GetIsSceneInteractionLoadCompleted() && this.QvE.delete(e) : this.QvE.delete(e)
        }
    }
    sPy()
    {
        this.Z4r || (this.Z4r = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CreateEntity; this.Jpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.zpe))
    }
    rPy()
    {
        this.Z4r && (this.Z4r = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CreateEntity; this.Jpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.zpe))
    }
    ht()
    {
        this.rPy();
        this.KvE.clear();
        this.QvE.clear();
        this.XvE.clear();
        this.YvE = !1
    }
}
exports.JellyfishBarrierRippleAbility = JellyfishBarrierRippleAbility;
//# sourceMappingURL=JellyfishBarrierRippleAbility.js.map
