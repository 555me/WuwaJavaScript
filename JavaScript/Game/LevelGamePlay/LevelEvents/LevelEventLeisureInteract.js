"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventLeisureInteract = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RouletteController_1 = require("../../Module/Roulette/RouletteController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    SKILL_ID_FIX_HOOK_1 = 100020,
    SKILL_ID_FIX_HOOK_2 = 100021,
    SKILL_ID_XA_KITE = 210130,
    SKILL_ID_XA_CHARACTER_DIR = 210330,
    hardCodePoseId = new Map([
        [IAction_1.ELeisureInteract.FailurePose, 300002],
        [IAction_1.ELeisureInteract.GameplayPose1, 300003],
        [IAction_1.ELeisureInteract.GameplayPose2, 300004],
        [IAction_1.ELeisureInteract.GameplayPose3, 300005],
        [IAction_1.ELeisureInteract.WindProtagonistParkour1, 300601],
        [IAction_1.ELeisureInteract.WindProtagonistParkour2, 300602],
        [IAction_1.ELeisureInteract.WindProtagonistParkour3, 300603],
        [IAction_1.ELeisureInteract.WindProtagonistParkour4, 300604],
        [IAction_1.ELeisureInteract.WindProtagonistParkour5, 300605],
        [IAction_1.ELeisureInteract.PainCoveringHead, 700104],
        [IAction_1.ELeisureInteract.QiuyuanLongPressQinggong, 1411907],
        [IAction_1.ELeisureInteract.QiuyuanQinggongEnd, 1411908],
        [IAction_1.ELeisureInteract.QiuyuanQinggongExploration1, 1411909],
        [IAction_1.ELeisureInteract.QiuyuanQinggongExploration2, 1411910],
        [IAction_1.ELeisureInteract.QiuyuanQinggongStraight, 1411911],
        [IAction_1.ELeisureInteract.QiuyuanQinggongHovering, 1411912],
        [IAction_1.ELeisureInteract.QiuyuanQinggongExploration3, 1411917],
        [IAction_1.ELeisureInteract.QiuyuanQinggongExploration4, 1411918],
        [IAction_1.ELeisureInteract.LandSlide, 300704],
        [IAction_1.ELeisureInteract.LandSlideEnd, 300705],
        [IAction_1.ELeisureInteract.MoneHackingDoor, 1209501],
        [IAction_1.ELeisureInteract.SunPalaceInteract, 800004],
        [IAction_1.ELeisureInteract.MotorBounce, 10001033]
    ]),
    hardCodeMotorSkillId = new Map([
        [10001033, 10001033],
        [10001034, 10001034]
    ]),
    tmpRotator = Rotator_1.Rotator.Create();
class LevelEventLeisureInteract extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.QYs = void 0, this.IXi = void 0, this.KYs = 0
    }
    ExecuteInGm(e, t, i) {
        switch (e.Option.Type) {
            case IAction_1.ELeisureInteract.SitDown:
            case IAction_1.ELeisureInteract.SitOnGround:
                return void this.FinishExecute(!0)
        }
        this.ExecuteNew(e, t, i)
    }
    ExecuteNew(e, t, i) {
        var o = e;
        if (o)
            if (Global_1.Global.BaseCharacter) {
                var n = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity,
                    c = n.GetComponent(31);
                const a = n.GetComponent(209);
                var s = n.GetComponent(66);
                const I = n.CheckGetComponent(246);
                switch (o.Option.Type) {
                    case IAction_1.ELeisureInteract.CustomSkill:
                        c.PlayCustomCommonSkill(o.Option.SkillId), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.SitDown:
                    case IAction_1.ELeisureInteract.SitOnGround: {
                        let e = !1;
                        o.Option.Type === IAction_1.ELeisureInteract.SitDown && o.Option
                            ?.OnlyAllowForwardStandUp && (e = !0);
                        var r = this.aic(t, o.SceneEntity);
                        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 36,
                            " LevelEventLeisureInteract, 尝试坐下时交互实体不存在"), void this.FinishExecute(!1);
                        var _ = this.Kul(o.Option.Type);
                        c.EnterSitDownAction(r, _, e), this.FinishExecute(!0)
                    }
                    break;
                    case IAction_1.ELeisureInteract.Manipulate:
                        Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 31,
                            "[LevelEventLeisureInteract]控物动作已废弃");
                        break;
                    case IAction_1.ELeisureInteract.Catapult:
                    case IAction_1.ELeisureInteract.SuperCatapult: {
                        let e = 0;
                        switch (t.Type) {
                            case 5:
                                e = t.TriggerEntityId;
                                break;
                            case 1:
                                e = t.EntityId
                        }
                        var r = EntitySystem_1.EntitySystem.Get(e);
                        c.StartCatapult(r, o.Option), this.FinishExecute(!0)
                    }
                    break;
                    case IAction_1.ELeisureInteract.MotorBounce:
                        _ = I?.VehicleEntity?.GetComponent(282);
                        if (!_) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72,
                            "LevelEventLeisureInteract, 尝试执行时载具跳弹时", ["VehicleEntity", I?.VehicleEntity
                                ?.Id
                            ]), void this.FinishExecute(!1);
                        _.StartBounce({
                            SkillId: hardCodeMotorSkillId.get(o.Option.SkillType ?? 10001033),
                            Time: o.Option.Time,
                            Height: o.Option.Height,
                            CurvePath: o.Option.MotionCurve
                        }), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.MotorCatapult: {
                        r = I?.VehicleEntity?.GetComponent(282);
                        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72,
                            "LevelEventLeisureInteract, 尝试执行时载具大跳时，缺失Vehicle", ["VehicleEntity", I
                                ?.VehicleEntity?.Id
                            ]), void this.FinishExecute(!1);
                        let e = 0;
                        switch (t.Type) {
                            case 5:
                                e = t.TriggerEntityId;
                                break;
                            case 1:
                                e = t.EntityId
                        }
                        _ = EntitySystem_1.EntitySystem.Get(e);
                        if (!_) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72,
                            "LevelEventLeisureInteract, 尝试执行时载具大跳时，缺失目标Entity", ["entityId", e], [
                                "context.Type", t.Type
                            ]), void this.FinishExecute(!1);
                        r.StartCatapult(_, o.Option.Param, o.Option.SkillType), this.FinishExecute(!0);
                        break
                    }
                    case IAction_1.ELeisureInteract.Bounce:
                        c.StartBounce(o.Option), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.StandControl:
                        c.PlayCustomCommonSkill(400202), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.StandControl2:
                        a.AddTag(1334991742);
                        c.PlayCustomCommonSkill(400202), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.Soar:
                        r = n.GetComponent(45);
                        9 === this.BaseContext?.Type && a.TagContainer.UpdateExactTag(2, 283451623, -1),
                            ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(1015, 0,
                                "LeisureInteract行为触发翱翔"), RouletteController_1.RouletteController
                            .ExploreSkillSetRequest(1015), r.BeginSkillAsync(SKILL_ID_XA_CHARACTER_DIR, {
                                Reason: "LeisureInteract行为触发翱翔"
                            })
                            .then(() => {
                                9 === this.BaseContext?.Type && a.TagContainer.UpdateExactTag(2, 283451623,
                                    1), this.FinishExecute(!0)
                            });
                        break;
                    case IAction_1.ELeisureInteract.Soar2:
                        _ = n.GetComponent(45);
                        9 === this.BaseContext?.Type && a.TagContainer.UpdateExactTag(2, 283451623, -1),
                            RouletteController_1.RouletteController.ExploreSkillSetRequest(1015), s
                            ?.SwitchCurrentSoarType(1), _.BeginSkillAsync(SKILL_ID_XA_CHARACTER_DIR, {
                                Reason: "LeisureInteract行为触发遨游"
                            })
                            .then(() => {
                                9 === this.BaseContext?.Type && a.TagContainer.UpdateExactTag(2, 283451623,
                                    1), this.FinishExecute(!0)
                            });
                        break;
                    case IAction_1.ELeisureInteract.Glide:
                        n.GetComponent(192)
                            .TrySetGlide(), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.HookLock:
                        n.GetComponent(110)
                            ?.CanActivateFixHook() ? (r = a.HasTag(-1958756056) ? SKILL_ID_FIX_HOOK_2 :
                                SKILL_ID_FIX_HOOK_1, n.GetComponent(45)
                                .BeginSkillAsync(r, {
                                    Reason: "LeisureInteract行为触发定点钩锁"
                                })
                                .then(() => {
                                    this.FinishExecute(!0)
                                })) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                                " LevelEventLeisureInteract, 没有可用定点钩锁"), this.FinishExecute(!1));
                        break;
                    case IAction_1.ELeisureInteract.KiteHook:
                        a.HasTag(-1526637662) ? n.GetComponent(45)
                            .BeginSkillAsync(SKILL_ID_XA_KITE, {
                                Reason: "LeisureInteract行为触发风筝钩锁"
                            })
                            .then(() => {
                                this.FinishExecute(!0)
                            }) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                                " LevelEventLeisureInteract, 没有可用风筝钩索点"), this.FinishExecute(!1));
                        break;
                    case IAction_1.ELeisureInteract.GetUp:
                        c.IsSitDown && c.PreLeaveSitDownAction(), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.FailurePose:
                        _ = n.GetComponent(3);
                        tmpRotator.Set(o.Option.Rot.Y ?? 0, o.Option.Rot.Z ?? 0, o.Option.Rot.X ?? 0), _
                            .SetActorRotation(tmpRotator.ToUeRotator(), "LeisureInteract行为触发失败姿势", !1), _
                            .ClearInput(), n.GetComponent(45)
                            .BeginSkillAsync(hardCodePoseId.get(o.Option.Type), {
                                Reason: "LeisureInteract行为触发失败姿势"
                            })
                            .then(() => {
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
                        c.PlayCustomCommonSkill(hardCodePoseId.get(o.Option.Type)), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.FaithJump:
                        c.PlayFaithJumpSkill(), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.Swing:
                        n.GetComponent(336)
                            ?.StartRoleSwing(o.Option.SwingDa, o.Option.EntityId), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.SwingGetUp:
                        n?.GetComponent(336)
                            ?.ExitLoopSwing(), this.FinishExecute(!0);
                        break;
                    case IAction_1.ELeisureInteract.MotorEnterSlide: {
                        r = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(o.Option.EntityId)
                            ?.Entity?.GetComponent(352);
                        if (!r) {
                            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                                " LevelEventLeisureInteract, 没有可用滑轨"), this.FinishExecute(!1);
                            break
                        }
                        const I = n.GetComponent(246);
                        if (!(I && I.IsOnVehicle && I.IsDriver && I.IsVehicleType("Motorcycle"))) {
                            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                                " LevelEventLeisureInteract, 无法进入滑轨"), this.FinishExecute(!1);
                            break
                        }
                        _ = I?.VehicleEntity?.GetComponent(351);
                        if (!_) {
                            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                                " LevelEventLeisureInteract, 无法进入滑轨，缺少摩托样条移动组件"), this.FinishExecute(!1);
                            break
                        }
                        _.IsInNotAllowedSkill() && (I?.VehicleEntity?.GetComponent(46))
                            ?.StopGroup1Skill("LeisureInteract上滑轨，停止当前技能"), o.Option.EnterMode === IAction_1
                            .EMotorEnterSlideMode.Direct ? _.TryDirectlyEnterSpecifiedRail(r) : _
                            .TryJumpToSpecifiedRail(r), this.FinishExecute(!0);
                        break
                    }
                    case IAction_1.ELeisureInteract.MotorSoar:
                        _ = I?.VehicleEntity?.GetComponent(269);
                        _ ? _.SetMotorSubState(5) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 6,
                            " LevelEventLeisureInteract, 无法起飞，缺少摩托移动组件")
                }
                this.QYs = void 0, this.IXi = void 0, this.KYs = 0
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 36,
                " LevelEventLeisureInteract, 尝试执行时主角未创建"), this.QYs = e, this.IXi = t, this.KYs = i;
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 57, " LevelEventLeisureInteract, 坐下参数为空")
    }
    OnTick(e) {
        Global_1.Global.BaseCharacter && this.QYs && this.IXi && this.ExecuteNew(this.QYs, this.IXi, this.KYs)
    }
    Kul(e) {
        switch (e) {
            case IAction_1.ELeisureInteract.SitDown:
                return 1;
            case IAction_1.ELeisureInteract.SitOnGround:
                return 2
        }
        return 0
    }
    aic(e, t) {
        return t ? (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t))
            ?.Entity : 1 === e.Type ? EntitySystem_1.EntitySystem.Get(e.EntityId) : void 0
    }
}
exports.LevelEventLeisureInteract = LevelEventLeisureInteract;
//# sourceMappingURL=LevelEventLeisureInteract.js.map
