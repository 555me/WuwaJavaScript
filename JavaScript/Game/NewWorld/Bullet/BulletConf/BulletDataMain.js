"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletDataMain = void 0;
const FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    BulletDataAimed_1 = require("./BulletDataAimed"),
    BulletDataBase_1 = require("./BulletDataBase"),
    BulletDataChild_1 = require("./BulletDataChild"),
    BulletDataExecution_1 = require("./BulletDataExecution"),
    BulletDataInteract_1 = require("./BulletDataInteract"),
    BulletDataLogic_1 = require("./BulletDataLogic"),
    BulletDataMove_1 = require("./BulletDataMove"),
    BulletDataObstacle_1 = require("./BulletDataObstacle"),
    BulletDataRender_1 = require("./BulletDataRender"),
    BulletDataScale_1 = require("./BulletDataScale"),
    BulletDataSummon_1 = require("./BulletDataSummon"),
    BulletDataTimeScale_1 = require("./BulletDataTimeScale"),
    TRACE_SIZE_MAX = 600;
class BulletDataMain {
    constructor(e, t, a) {
        this.Data = e, this.BulletRowName = t, this.BulletFName = e.子弹名称, this.BulletName = e.子弹名称?.toString(), this
            .Base = new BulletDataBase_1.BulletDataBase(e.基础设置), this.Logic = new BulletDataLogic_1.BulletDataLogic(
                e.逻辑设置.预设), this.Aimed = new BulletDataAimed_1.BulletDataAimed(e.瞄准设置), this.Move =
            new BulletDataMove_1.BulletDataMove(e.移动设置), this.Render = new BulletDataRender_1.BulletDataRender(e
                .表现效果设置), this.TimeScale = new BulletDataTimeScale_1.BulletDataTimeScale(e.时间膨胀), this.Execution =
            new BulletDataExecution_1.BulletDataExecution(e.执行逻辑), this.Scale = new BulletDataScale_1
            .BulletDataScale(e.缩放设置), this.Summon = new BulletDataSummon_1.BulletDataSummon(e.召唤实体), this.Children =
            new Array;
        var l = e.子子弹设置.Num();
        for (let t = 0; t < l; t++) {
            var i = e.子子弹设置.Get(t);
            this.Children.push(new BulletDataChild_1.BulletDataChild(i))
        }
        this.Obstacle = new BulletDataObstacle_1.BulletDataObstacle(e.障碍检测), this.Interact =
            new BulletDataInteract_1.BulletDataInteract(e.环境交互), this.IsPerformance = a, this.SimpleBullet =
            BulletDataMain.U8o(this)
    }
    static U8o(t) {
        var e = t.Base;
        return !(0 < e.SpecialParams.size || 0 !== e.BornPositionStandard || e.BlackboardKey !== BulletDataMain
            .A8o || !e.CenterOffset.IsZero() || !e.BornPositionRandom.IsZero() || !e.Rotator.IsNearlyZero() || !
            e.BornDistLimit.IsZero() || 0 < e.CollisionActiveDuration || 0 < e.CollisionActiveDelay || 2 !== e
            .HitType || e.DaHitTypePreset !== BulletDataMain.A8o || e.HitConditionTagId || e.BanHitTagId || -
            1 !== e.VictimCount || -1 !== e.HitCountPerVictim || -1 !== e.HitCountMax || 0 < e.Interval || e
            .ShareCounter || e.HitEffectWeakness === FNameUtil_1.FNameUtil.EMPTY || !e.AttackDirection
            .IsNearlyZero() || e.DestroyOnSkillEnd || e.BornRequireTagIds || e.BornForbidTagIds || e
            .ContinuesCollision || e.StickGround || e.IgnoreGradient || 0 !== e.SyncType || e.TagId || t.Aimed
            .AimedCtrlDir || 0 < t.Move.Speed || 1 !== t.Move.FollowType || 0 !== (e = t.Execution)
            .SendGameplayEventTagToAttackerOnStart.TagName.length || 0 !== e.SendGameplayEventTagToAttacker
            .TagName.length || 0 !== e.SendGameplayEventTagToVictim.TagName.length || 0 !== e
            .SendGameplayEventTagToAttackerOnEnd.TagName.length || 0 < e.SendGeIdToAttacker.length || 0 < e
            .SendGeIdToVictim.length || 0 < e.EnergyRecoverGeIds.length || 0 < e.SendGeIdToRoleInGame.length ||
            0 < e.GeIdApplyToVictim.length || e.GbDataList && 0 < e.GbDataList.length || (e = t.Scale)
            .SizeScale !== Vector_1.Vector.OneVectorProxy || e.ScaleCurve || e.ShapeSwitch || 0 < t.Summon
            .EntityId || 0 < t.Children.length || !t.Obstacle.Center.IsZero() || 0 < t.Obstacle.Radius || t
            .Interact.SceneInteract !== BulletDataMain.A8o)
    }
    CheckValid() {
        return !!this.Logic?.Data && (this.P8o(), !0)
    }
    P8o() {
        switch (this.Base.Shape) {
            case 0:
                this.Base.IsOversizeForTrace = this.Base.Size.GetMax() > TRACE_SIZE_MAX;
                break;
            case 1:
                this.Base.IsOversizeForTrace = this.Base.Size.X > TRACE_SIZE_MAX;
                break;
            case 2:
            case 3:
                this.Base.IsOversizeForTrace = this.Base.Size.X > TRACE_SIZE_MAX || this.Base.Size.Z >
                    TRACE_SIZE_MAX;
                break;
            case 6:
            case 7:
            case 8:
            case 9:
            case 4:
                break;
            default:
                this.Base.IsOversizeForTrace = this.Base.Size.GetMax() > TRACE_SIZE_MAX
        }
        return this.Base.IsOversizeForTrace
    }
    Preload() {
        this.Base.Preload(), this.Logic.Preload(), this.Move.Preload(), this.Execution.Preload(), this.Scale
            .Preload(), this.Obstacle.Preload()
    }
}(exports.BulletDataMain = BulletDataMain)
.A8o = "None";
//# sourceMappingURL=BulletDataMain.js.map
