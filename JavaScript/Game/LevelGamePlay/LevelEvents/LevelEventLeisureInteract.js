"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventLeisureInteract = void 0;
const Log_1 = require("../../../Core/Common/Log");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
RouletteController_1 = require("../../Module/Roulette/RouletteController");
LevelGeneralBase_1 = require("../LevelGeneralBase");
SKILL_ID_FIX_HOOK_1 = 100020;
SKILL_ID_FIX_HOOK_2 = 100021;
SKILL_ID_XA_KITE = 210130;
SKILL_ID_XA_CHARACTER_DIR = 210330;
SKILL_ID_FOX_AUTO_JUMP = 391577016;
hardCodePoseId = new Map([[IAction_1.ELeisureInteract.FailurePose, 300002], [IAction_1.ELeisureInteract.GameplayPose1, 300003], [IAction_1.ELeisureInteract.GameplayPose2, 300004], [IAction_1.ELeisureInteract.GameplayPose3, 300005], [IAction_1.ELeisureInteract.WindProtagonistParkour1, 300601], [IAction_1.ELeisureInteract.WindProtagonistParkour2, 300602], [IAction_1.ELeisureInteract.WindProtagonistParkour3, 300603], [IAction_1.ELeisureInteract.WindProtagonistParkour4, 300604], [IAction_1.ELeisureInteract.WindProtagonistParkour5, 300605], [IAction_1.ELeisureInteract.PainCoveringHead, 700104], [IAction_1.ELeisureInteract.QiuyuanLongPressQinggong, 1411907], [IAction_1.ELeisureInteract.QiuyuanQinggongEnd, 1411908], [IAction_1.ELeisureInteract.QiuyuanQinggongExploration1, 1411909], [IAction_1.ELeisureInteract.QiuyuanQinggongExploration2, 1411910], [IAction_1.ELeisureInteract.QiuyuanQinggongStraight, 1411911], [IAction_1.ELeisureInteract.QiuyuanQinggongHovering, 1411912], [IAction_1.ELeisureInteract.QiuyuanQinggongExploration3, 1411917], [IAction_1.ELeisureInteract.QiuyuanQinggongExploration4, 1411918], [IAction_1.ELeisureInteract.LandSlide, 300704], [IAction_1.ELeisureInteract.LandSlideEnd, 300705], [IAction_1.ELeisureInteract.MoneHackingDoor, 1209501], [IAction_1.ELeisureInteract.SunPalaceInteract, 800004], [IAction_1.ELeisureInteract.MotorBounce, 10001033]]);
hardCodeMotorSkillId = new Map([[10001033, 10001033], [10001034, 10001034]]);
tmpRotator = Rotator_1.Rotator.Create();
class LevelEventLeisureInteract extends LevelGeneralBase_1.LevelEventBase
{
    constructor()
    {
        super(...arguments);
        this.QYs = void 0;
        this.IXi = void 0;
        this.KYs = 0
    }
    ExecuteInGm(e, t, i)
    {
        switch (e.Option.Type)
        {
            case IAction_1.ELeisureInteract.SitDown:
            case IAction_1.ELeisureInteract.SitOnGround:
                return void this.FinishExecute(!0)
        }
        this.ExecuteNew(e, t, i)
    }
    ExecuteNew(e, t, i)
    {
        var o = e;
        if (o)
            if (Global_1.Global.BaseCharacter)
            {
                var n = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity;
                s = n.GetComponent(31);
                const a = n.GetComponent(215);
                var c = n.GetComponent(68);
                const I = n.CheckGetComponent(252);
                switch (o.Option.Type)
                {
                    case IAction_1.ELeisureInteract.CustomSkill:
                        s.PlayCustomCommonSkill(o.Option.SkillId);
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.SitDown:
                    case IAction_1.ELeisureInteract.SitOnGround:
                    {
                        let e = !1;
                        o.Option.Type === IAction_1.ELeisureInteract.SitDown && o.Option?.OnlyAllowForwardStandUp && (e = !0);
                        var r = this.aic(t, o.SceneEntity);
                        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 37, " LevelEventLeisureInteract, 尝试坐下时交互实体不存在"), void this.FinishExecute(!1);
                        if (r.GetComponent(219)?.IsOtherPlayerSummoned()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 80, "LevelEventLeisureInteract, 尝试坐下的召唤物椅子非本玩家召唤, 拦截", ["ChairEntityId", r.Id]), void this.FinishExecute(!1);
                        var _ = this.Kul(o.Option.Type);
                        r = s.EnterSitDownAction(r, _, e);
                        this.FinishExecute(r)
                    }
                    break;
                    case IAction_1.ELeisureInteract.Manipulate:
                        Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 32, "[LevelEventLeisureInteract]控物动作已废弃");
                        break;
                    case IAction_1.ELeisureInteract.Catapult:
                    case IAction_1.ELeisureInteract.SuperCatapult:
                    {
                        let e = 0;
                        switch (t.Type)
                        {
                            case 5:
                                e = t.TriggerEntityId;
                                break;
                            case 1:
                                e = t.EntityId
                        }
                        var _ = EntitySystem_1.EntitySystem.Get(e);
                        s.StartCatapult(_, o.Option);
                        this.FinishExecute(!0)
                    }
                    break;
                    case IAction_1.ELeisureInteract.MotorBounce:
                        r = I?.VehicleEntity?.GetComponent(289);
                        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 73, "LevelEventLeisureInteract, 尝试执行时载具跳弹时", ["VehicleEntity", I?.VehicleEntity?.Id]), void this.FinishExecute(!1);
                        r.StartBounce(
                        {
                            SkillId: hardCodeMotorSkillId.get(o.Option.SkillType ?? 10001033),
                            Time: o.Option.Time,
                            Height: o.Option.Height,
                            CurvePath: o.Option.MotionCurve
                        });
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.MotorCatapult:
                    {
                        _ = I?.VehicleEntity?.GetComponent(289);
                        if (!_) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 73, "LevelEventLeisureInteract, 尝试执行时载具大跳时，缺失Vehicle", ["VehicleEntity", I?.VehicleEntity?.Id]), void this.FinishExecute(!1);
                        let e = 0;
                        switch (t.Type)
                        {
                            case 5:
                                e = t.TriggerEntityId;
                                break;
                            case 1:
                                e = t.EntityId
                        }
                        r = EntitySystem_1.EntitySystem.Get(e);
                        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 73, "LevelEventLeisureInteract, 尝试执行时载具大跳时，缺失目标Entity", ["entityId", e], ["context.Type", t.Type]), void this.FinishExecute(!1);
                        _.StartCatapult(r, o.Option.Param, o.Option.SkillType);
                        this.FinishExecute(!0);
                        break
                    }
                    case IAction_1.ELeisureInteract.Bounce:
                        s.StartBounce(o.Option);
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.StandControl:
                        s.PlayCustomCommonSkill(400202);
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.StandControl2:
                        a.AddTag(1334991742);
                        s.PlayCustomCommonSkill(400202);
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.Soar:
                        _ = n.GetComponent(46);
                        9 === this.BaseContext?.Type && a.TagContainer.UpdateExactTag(2, 283451623, -1), ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(1015, 0, "LeisureInteract行为触发翱翔"), RouletteController_1.RouletteController.ExploreSkillSetRequest(1015), _.BeginSkillAsync(SKILL_ID_XA_CHARACTER_DIR,
                        {
                            Reason: "LeisureInteract行为触发翱翔"
                        }).then(() =>
                        {
                            9 === this.BaseContext?.Type && a.TagContainer.UpdateExactTag(2, 283451623, 1);
                            this.FinishExecute(!0)
                        });
                        break;
                    case IAction_1.ELeisureInteract.Soar2:
                        r = n.GetComponent(46);
                        9 === this.BaseContext?.Type && a.TagContainer.UpdateExactTag(2, 283451623, -1), RouletteController_1.RouletteController.ExploreSkillSetRequest(1015), c?.SwitchCurrentSoarType(1), r.BeginSkillAsync(SKILL_ID_XA_CHARACTER_DIR,
                        {
                            Reason: "LeisureInteract行为触发遨游"
                        }).then(() =>
                        {
                            9 === this.BaseContext?.Type && a.TagContainer.UpdateExactTag(2, 283451623, 1);
                            this.FinishExecute(!0)
                        });
                        break;
                    case IAction_1.ELeisureInteract.Glide:
                        n.GetComponent(197).TrySetGlide();
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.HookLock:
                        n.GetComponent(113)?.CanActivateFixHook() ? (_ = a.HasTag(-1958756056) ? SKILL_ID_FIX_HOOK_2 : SKILL_ID_FIX_HOOK_1; n.GetComponent(46).BeginSkillAsync(_,
                        {
                            Reason: "LeisureInteract行为触发定点钩锁"
                        }).then(() =>
                        {
                            this.FinishExecute(!0)
                        })) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 40, " LevelEventLeisureInteract, 没有可用定点钩锁"); this.FinishExecute(!1));
                        break;
                    case IAction_1.ELeisureInteract.KiteHook:
                        a.HasTag(-1526637662) ? n.GetComponent(46).BeginSkillAsync(SKILL_ID_XA_KITE,
                        {
                            Reason: "LeisureInteract行为触发风筝钩锁"
                        }).then(() =>
                        {
                            this.FinishExecute(!0)
                        }) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 40, " LevelEventLeisureInteract, 没有可用风筝钩索点"); this.FinishExecute(!1));
                        break;
                    case IAction_1.ELeisureInteract.GetUp:
                        if (s.IsSitDown)
                        {
                            if (s.IsSummonedChairLeaveBlocked())
                            {
                                Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 80, "LevelEventLeisureInteract, 召唤椅尚未落位到已坐下态, 禁止起身");
                                this.FinishExecute(!1);
                                break
                            }
                            s.PreLeaveSitDownAction()
                        }
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.FailurePose:
                        r = n.GetComponent(3);
                        tmpRotator.Set(o.Option.Rot.Y ?? 0, o.Option.Rot.Z ?? 0, o.Option.Rot.X ?? 0);
                        r.SetActorRotation(tmpRotator.ToUeRotator(), "LeisureInteract行为触发失败姿势", !1), r.ClearInput();
                        n.GetComponent(46).BeginSkillAsync(hardCodePoseId.get(o.Option.Type),
                        {
                            Reason: "LeisureInteract行为触发失败姿势"
                        }).then(() =>
                        {
                            this.FinishExecute(!0)
                        });
                        break;
                    case IAction_1.ELeisureInteract.GameplayPose1:
                    case IAction_1.ELeisureInteract.GameplayPose2:
                    case IAction_1.ELeisureInteract.GameplayPose3:
                    case IAction_1.ELeisureInteract.WindProtagonistParkour1:
                    case IAction_1.ELeisureInteract.WindProtagonistParkour2:
                    case IAction_1.ELeisureInteract.WindProtagonistParkour3:
                    case IAction_1.ELeisureInteract.WindProtagonistParkour4:
                    case IAction_1.ELeisureInteract.WindProtagonistParkour5:
                    case IAction_1.ELeisureInteract.PainCoveringHead:
                    case IAction_1.ELeisureInteract.QiuyuanLongPressQinggong:
                    case IAction_1.ELeisureInteract.QiuyuanQinggongEnd:
                    case IAction_1.ELeisureInteract.QiuyuanQinggongExploration1:
                    case IAction_1.ELeisureInteract.QiuyuanQinggongExploration2:
                    case IAction_1.ELeisureInteract.QiuyuanQinggongStraight:
                    case IAction_1.ELeisureInteract.QiuyuanQinggongHovering:
                    case IAction_1.ELeisureInteract.QiuyuanQinggongExploration3:
                    case IAction_1.ELeisureInteract.QiuyuanQinggongExploration4:
                    case IAction_1.ELeisureInteract.MoneHackingDoor:
                    case IAction_1.ELeisureInteract.LandSlide:
                    case IAction_1.ELeisureInteract.LandSlideEnd:
                    case IAction_1.ELeisureInteract.SunPalaceInteract:
                        s.PlayCustomCommonSkill(hardCodePoseId.get(o.Option.Type));
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.FaithJump:
                        s.PlayFaithJumpSkill();
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.Swing:
                        n.GetComponent(343)?.StartRoleSwing(o.Option.SwingDa, o.Option.EntityId);
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.SwingGetUp:
                        n?.GetComponent(343)?.ExitLoopSwing();
                        this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.MotorEnterSlide:
                    {
                        _ = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(o.Option.EntityId)?.Entity?.GetComponent(360);
                        if (!_)
                        {
                            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 40, " LevelEventLeisureInteract, 没有可用滑轨");
                            this.FinishExecute(!1);
                            break
                        }
                        const I = n.GetComponent(252);
                        if (!(I && I.IsOnVehicle && I.IsDriver && I.IsVehicleType("Motorcycle")))
                        {
                            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 40, " LevelEventLeisureInteract, 无法进入滑轨");
                            this.FinishExecute(!1);
                            break
                        }
                        r = I?.VehicleEntity?.GetComponent(359);
                        if (!r)
                        {
                            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 40, " LevelEventLeisureInteract, 无法进入滑轨，缺少摩托样条移动组件");
                            this.FinishExecute(!1);
                            break
                        }
                        r.IsInNotAllowedSkill() && (I?.VehicleEntity?.GetComponent(47))?.StopGroup1Skill("LeisureInteract上滑轨，停止当前技能");
                        o.Option.EnterMode === IAction_1.EMotorEnterSlideMode.Direct ? r.TryDirectlyEnterSpecifiedRail(_) : r.TryJumpToSpecifiedRail(_);
                        this.FinishExecute(!0);
                        break
                    }
                    case IAction_1.ELeisureInteract.MotorSoar:
                        r = I?.VehicleEntity?.GetComponent(276);
                        r ? r.SetMotorSubState(5) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 6, " LevelEventLeisureInteract, 无法起飞，缺少摩托移动组件");
                        break;
                    case IAction_1.ELeisureInteract.FoxAutoJump:
                    {
                        _ = o.Option;
                        r = n.GetComponent(46);
                        const L = n.GetComponent(294)?.SpecialSkill;
                        if (!r || !L || !_.LandPosition)
                        {
                            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 43, "FoxAutoJump: SkillComponent或SpecialSkill或LandPosition不存在", ["skillComp", !!r], ["foxSkill", !!L], ["LandPosition", _.LandPosition]);
                            this.FinishExecute(!1);
                            break
                        }
                        const l = L.SetTemporaryJumpTarget(_.LandPosition.X ?? 0, _.LandPosition.Y ?? 0, _.LandPosition.Z ?? 0);
                        r.BeginSkillAsync(SKILL_ID_FOX_AUTO_JUMP,
                        {
                            Reason: "LeisureInteract行为触发狐狸自动跳跃"
                        }).then(e =>
                        {
                            L.ClearTemporaryJumpTarget(l);
                            this.FinishExecute(e)
                        }; e =>
                        {
                            L.ClearTemporaryJumpTarget(l), Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 43, "FoxAutoJump: BeginSkillAsync异常", ["reason", String(e)]);
                            this.FinishExecute(!1)
                        });
                        break
                    }
                    case IAction_1.ELeisureInteract.FoxPushBox:
                        _ = n.GetComponent(294)?.SpecialSkill;
                        _ ? (r = o.Option, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 43, "FoxPushBox: SetPushBoxData", ["entityId", r.EntityId], ["splineId", r.SplineEntityId], ["radius", r.CollisionRadius]); _.SetPushBoxData(r.EntityId, r.SplineEntityId, r.CollisionRadius, r.SendEntityEventOnSplineFinish ?? ""); this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 43, "FoxPushBox: SpecialSkill不存在"); this.FinishExecute(!1));
                        break;
                    case IAction_1.ELeisureInteract.FoxPickUp:
                        _ = o.Option;
                        r = n.GetComponent(294)?.SpecialSkill;
                        r ? (r.SetPickUpData(_.DataTableIndex, !_.MouthOpen); this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 43, "FoxPickUp: SpecialSkill不存在"); this.FinishExecute(!1));
                        break;
                    case IAction_1.ELeisureInteract.FoxPutDown:
                        r = n.GetComponent(294)?.SpecialSkill;
                        r ? (r.ClearPickUpData(); this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 43, "FoxPutDown: SpecialSkill不存在"); this.FinishExecute(!1));
                        break;
                    case IAction_1.ELeisureInteract.FoxReversePush:
                        _ = n.GetComponent(294)?.SpecialSkill;
                        _ ? (r = o.Option, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 43, "FoxReversePush: SetReversePushData", ["splineId", r.SplineEntityId], ["seqEntityId", r.SeqEntityId], ["sliderTag", r.SliderTag], ["radius", r.Radius]); _.SetReversePushData(r.SplineEntityId, r.SeqEntityId, r.SliderTag, r.Radius); this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 43, "FoxReversePush: SpecialSkill不存在"); this.FinishExecute(!1));
                        break;
                    case IAction_1.ELeisureInteract.ParticipateGroupPatrol:
                        _ = o.Option;
                        r = ControllerHolder_1.ControllerHolder.MonsterGroupPatrolController.TryParticipateGroupPatrol(_.GroupAiEntityId, n);
                        this.FinishExecute(r)
                }
                this.QYs = void 0;
                this.IXi = void 0;
                this.KYs = 0
            }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 37, " LevelEventLeisureInteract, 尝试执行时主角未创建");
        this.QYs = e;
        this.IXi = t;
        this.KYs = i;
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 58, " LevelEventLeisureInteract, 坐下参数为空")
    }
    OnTick(e)
    {
        Global_1.Global.BaseCharacter && this.QYs && this.IXi && this.ExecuteNew(this.QYs; this.IXi; this.KYs)
    }
    Kul(e)
    {
        switch (e)
        {
            case IAction_1.ELeisureInteract.SitDown:
                return 1;
            case IAction_1.ELeisureInteract.SitOnGround:
                return 2
        }
        return 0
    }
    aic(e, t)
    {
        return t ? (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t))?.Entity : 1 === e.Type ? EntitySystem_1.EntitySystem.Get(e.EntityId) : void 0
    }
}
exports.LevelEventLeisureInteract = LevelEventLeisureInteract;
//# sourceMappingURL=LevelEventLeisureInteract.js.map
