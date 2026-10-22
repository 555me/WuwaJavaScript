"use strict";
var __decorate = this && this.__decorate || function (e, t, l, o)
{
    var i;
    r = arguments.length;
    n = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, l) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, l, o);
    else
        for (var u = e.length - 1; 0 <= u; u--)(i = e[u]) && (n = (r < 3 ? i(n) : 3 < r ? i(t, l, n) : i(t, l)) || n);
    return 3 < r && n && Object.defineProperty(t, l, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletActionUpdateLiveTimePerformance = void 0;
const Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
BulletStaticFunction_1 = require("../BulletStaticMethod/BulletStaticFunction");
BulletUtil_1 = require("../BulletUtil");
BulletPool_1 = require("../Model/BulletPool");
BulletCollisionSystem_1 = require("../System/BulletCollisionSystem");
BulletActionUpdateLiveTime_1 = require("./BulletActionUpdateLiveTime");
BulletSpecialActionRegistry_1 = require("./BulletSpecialActionRegistry");
let BulletActionUpdateLiveTimePerformance = class BulletActionUpdateLiveTimePerformance extends BulletActionUpdateLiveTime_1.BulletActionUpdateLiveTime
{
    OnExecute()
    {
        super.OnExecute();
        var e = this.BulletInfo.Actor;
        e?.IsValid() && (e.K2_SetDeferedConcurrentUpdateTransform(!0); this.BulletInfo.DeferredConcurrentUpdateTransform = !0)
    }
    AfterTick(e)
    {
        super.AfterTick(e);
        this.BulletInfo.NeedDestroy || this.D5y()
    }
    D5y()
    {
        var e = this.BulletInfo.BulletDataMain;
        e.Logic.DestroyOnHitObstacle && BulletCollisionSystem_1.BulletCollisionSystem.CheckHitGround(this.BulletInfo, !1) ? this.A5y() : 0 < e.Execution.ReboundBitMask && this.U5y()
    }
    A5y()
    {
        var e = this.BulletInfo;
        t = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "[Performance] ProcessHitGround 触地销毁", ["BulletId", e.BulletRowName]), BulletPool_1.BulletPool.CreateBulletHitActorData());
        l = (t.Type = 4, BulletPool_1.BulletPool.CreateVector());
        l.FromUeVector(e.ActorComponent.ActorLocationProxy), BulletUtil_1.BulletUtil.SummonBullet(e, 2, void 0, !1), e.ActionLogicComponent?.ActionHitObstacles(t), BulletStaticFunction_1.BulletStaticFunction.BulletHitEffect(e, l.ToUeVector()), BulletPool_1.BulletPool.RecycleVector(l), BulletPool_1.BulletPool.RecycleBulletHitActorData(t), ControllerHolder_1.ControllerHolder.BulletController.DestroyBullet(e.BulletEntityId, !1)
    }
    U5y()
    {
        var e = this.BulletInfo;
        t = e.BulletDataMain;
        for (const i of ModelManager_1.ModelManager.BulletModel.GetAttackers())
            if (e.AttackerId !== i)
            {
                var l = ModelManager_1.ModelManager.BulletModel.GetBulletSetByAttacker(i);
                if (l)
                    for (const r of l)
                    {
                        var o = r.GetBulletInfo();
                        if (0 < (t.Execution.ReboundBitMask & o.BulletDataMain.Logic.ReboundChannel)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "[Performance] CheckRebound 弹反触发", ["BulletId", e.BulletRowName]), e.ActionLogicComponent?.ActionRebound(o), ControllerHolder_1.ControllerHolder.BulletController.DestroyBullet(e.BulletEntityId, !1), void EventSystem_1.EventSystem.EmitWithTarget(o.Attacker, EventDefine_1.EEventName.BulletRebound, e.Attacker, e.BulletInitParams.SkillId)
                    }
            }
    }
};
BulletActionUpdateLiveTimePerformance = __decorate([(0, BulletSpecialActionRegistry_1.BulletSpecialAction)(
{
    Type: 8,
    IsPersistentAction: !0,
    Bullets: [
    {
        ModelId: 391336,
        RowNames: ["80037001002", "80037103005", "80037103006", "80037103007", "80037103008", "80037103009", "80037103010", "80037103011", "80037103012", "80037103013", "80037103014", "80037103015", "80037103016", "80037103017", "80037103018", "80037103019", "80037103020", "80037103021", "80037103022", "80037103023", "80037103024", "80037103025", "80037103026", "80037103027", "80037103028", "80037103029", "80037103030", "80037103031", "80037103032", "80037103033", "80037103034", "80037103035", "80037103036", "80037103037", "80037103038", "80037103039", "80037103040", "80037103041", "80037103042", "80037103043", "80037103044", "80037001001", "80037001103"]
    }]
})], BulletActionUpdateLiveTimePerformance);
exports.BulletActionUpdateLiveTimePerformance = BulletActionUpdateLiveTimePerformance;
//# sourceMappingURL=BulletActionUpdateLiveTimePerformance.js.map
