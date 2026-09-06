"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BowTrapController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../GlobalData");
WuWaGoRole_1 = require("../../Model/Role/WuWaGoRole");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
WuWaGoUtil_1 = require("../../WuWaGoUtil");
GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
MAX_SHOOT_DISTANCE = 100;
arrowSequenceTagName = "关卡.Common.状态.完成";
ARROW_SEQUENCE_TOTAL_DISTANCE_METER = 20;
DEFAULT_BOW_DELAY_MS = 0;
DEFAULT_GRID_SIZE_METER = 3;
SECOND_TO_MILLISECOND = 1e3;
CENTIMETER_TO_METER = 100;
class BowTrapController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.wBi = !1;
        this.UW0 = 0
    }
    get Gp0()
    {
        return this.Entity
    }
    OnCreate()
    {
        return !!super.OnCreate() && (this.RegisterAttachedGridMoveParticipant(), !0)
    }
    OnDestroy()
    {
        super.OnDestroy();
        this.UnregisterAttachedGridMoveParticipant();
        this.wBi = !0;
        this.NA0()
    }
    OnRollbackRestore()
    {
        this.UW0++;
        this.NA0()
    }
    async OnExecuteAction()
    {
        var t = this.GameData.Round;
        this.Gp0.CanShootInRound(t) && (this.Gp0.MarkShotInRound(t), await this.Op0())
    }
    async Op0()
    {
        this.Gp0.SetState("关卡.Common.状态.常态");
        this.Gp0.SetState("关卡.Common.状态.激活");
        var t;
        e = this.Gp0.Direction;
        r = Vector_1.Vector.Create();
        a = Vector_1.Vector.Create();
        i = (r.DeepCopy(this.Entity.Coordinate), a.DeepCopy(this.Entity.Coordinate), WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(a), r.Z -= .5, --a.Z, Vector_1.Vector.Create());
        o = {
            HitWall: !1,
            TargetDistanceMeter: ARROW_SEQUENCE_TOTAL_DISTANCE_METER
        };
        _ = this.VA0();
        s = (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "弓箭陷阱射击", ["trapId";
this.Entity.Id], ["direction", e]), Vector_1.Vector.Create());
        for (let t = 0; t < MAX_SHOOT_DISTANCE; t++)
        {
            s.DeepCopy(a), s.SubtractionEqual(r);
            var l = s.GetAbsMax() * _;
            if (l > ARROW_SEQUENCE_TOTAL_DISTANCE_METER) break;
            if (this.Pgy(a, l, o)) break;
            if (this.zSv(a, e, i))
            {
                o.HitWall = !0;
                o.TargetDistanceMeter = l + _ / 2, Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "弓箭命中墙面", ["trapId";
this.Entity.Id], ["wallPosition", i], ["targetDistanceMeter", o.TargetDistanceMeter]);
                break
            }
            a.AdditionEqual(e)
        }
        o.HitRole ? (await this.jA0(o.TargetDistanceMeter, !0), await this.fk0(o.HitRole)) : (t = this.ntv(o.TargetDistanceMeter); this.jA0(o.TargetDistanceMeter, o.HitWall), await this.D50(t))
    }
    zSv(t, e, r)
    {
        return t.Addition(e, r), r.Z += 1, void 0 !== this.GameData.GetGrid(r)
    }
    Pgy(t, e, r)
    {
        var a = this.GameData.GetGrid(t);
        return a ? !!a.IsOccupied && (a = this.GameData.AllUnits.get(a.OccupiedUnitId)) instanceof WuWaGoRole_1.WuWaGoRole && (r.HitRole = a; r.TargetDistanceMeter = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "弓箭命中目标", ["trapId";
this.Entity.Id], ["targetId", a.Id], ["position", t], ["targetDistanceMeter", r.TargetDistanceMeter]), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "弓箭路径中存在断格，继续向后探测", ["trapId";
this.Entity.Id], ["position", t], ["travelDistanceMeter", e]), !1)
    }
    async fk0(t)
    {
        await this.GameMode.GetRoleController(t.Id)?.TakeAttack(!1)
    }
    async D50(t)
    {
        await TimerSystem_1.TimerSystem.Wait(t)
    }
    async jA0(t, e)
    {
        var r, a;
        i = this.UW0;
        o = this.$A0();
        o && (r = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(arrowSequenceTagName), (r = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(r)) ? (o.PlayExtraEffect(r, !1); this.WA0(o, r, !1), o.PauseActiveTagSequence(r); o.SetActiveTagSequencePlaybackProgress(r, 0); a = this.JSv(t), 0 < (t = this.xcv(t)) && (this.stv(o, r), o.PlayActiveTagSequenceTo(r, a, !1), await TimerSystem_1.TimerSystem.Wait(t)); this.wBi || i !== this.UW0 ? this.NA0() : (e && this.ZSv(o, r), o.StopExtraEffect(r); this.WA0(o, r, !0))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "弓箭陷阱射击Tag未配置", ["tagName", arrowSequenceTagName]))
    }
    VA0()
    {
        var t = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.SingleGridSize;
        return !t || t <= 0 ? DEFAULT_GRID_SIZE_METER : t / 100
    }
    ntv(t)
    {
        var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.ArrowNoHitWaitMs;
        return void 0 !== e && 0 < e ? e : this.xcv(t)
    }
    xcv(t)
    {
        return this.Bcv() + this.kcv(t)
    }
    Bcv()
    {
        var t = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.BowDelayMs;
        return void 0 !== t && isFinite(t) && 0 <= t ? t / WuWaGoUtil_1.WuWaGoUtil.GetMontagePlayRate() : DEFAULT_BOW_DELAY_MS
    }
    kcv(t)
    {
        t = Math.max(t, 0);
        if (!(t <= 0))
        {
            var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.BowFlySpeed;
            if (void 0 !== e && isFinite(e) && 0 < e) return t * CENTIMETER_TO_METER / (e * WuWaGoUtil_1.WuWaGoUtil.GetMontagePlayRate()) * SECOND_TO_MILLISECOND;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "弓箭陷阱飞行速度未配置，飞行时长使用0兜底", ["trapId";
this.Entity.Id], ["targetDistanceMeter", t], ["flySpeed", e])
        }
        return 0
    }
    $A0()
    {
        return this.Gp0.EntityHandle?.Entity?.GetComponent(222)
    }
    JSv(t)
    {
        return Math.min(Math.max(t / ARROW_SEQUENCE_TOTAL_DISTANCE_METER, 0), 1)
    }
    stv(t, e)
    {
        var r = t.GetActiveTagSequenceDurationTime(e);
        void 0 === r || r <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "弓箭陷阱无法获取Sequence时长，使用默认播放速率兜底", ["trapId";
this.Entity.Id], ["tagName", arrowSequenceTagName]) : t.SetActiveTagSequenceDurationTime(e, r / WuWaGoUtil_1.WuWaGoUtil.GetMontagePlayRate())
    }
    ZSv(t, e)
    {
        var r = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.BowHitFx.ToAssetPathName();
        r && (t = this.eMv(t, e)) && EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t.D_GetTransform(), r, "WuWaGo.BowTrap.ArrowEnd", new EffectContext_1.EffectContext(void 0, t), 3)
    }
    eMv(t, e)
    {
        var r = t.GetRefActorsInSceneInteractionByTag(e);
        if (r)
            for (let t = 0; e = r.Num(); t < e; t++)
            {
                var a = r.Get(t);
                if (a?.IsValid()) return a
            }
    }
    NA0()
    {
        var t;
        e = this.$A0();
        e && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(arrowSequenceTagName); t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t)) && (e.StopExtraEffect(t); this.WA0(e, t, !0))
    }
    WA0(r, t, a)
    {
        var i = r.GetRefActorsInSceneInteractionByTag(t);
        if (i)
            for (let t = 0; e = i.Num(); t < e; t++)
            {
                var o;
                _ = i.Get(t);
                _?.IsValid() && ((o = r.GetActorInSceneInteractionOriginalRelTransform(_)) && (_.D_K2_SetActorRelativeLocation(o.GetLocation(), !1, void 0, !1), _.K2_SetActorRelativeRotation(o.Rotator(), !1, void 0, !1)); _.SetActorHiddenInGame(a); _.SetActorEnableCollision(!a))
            }
    }
}
exports.BowTrapController = BowTrapController;
//# sourceMappingURL=BowTrapController.js.map
