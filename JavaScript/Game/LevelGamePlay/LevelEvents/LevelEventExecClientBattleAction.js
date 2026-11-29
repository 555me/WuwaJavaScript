"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventExecClientBattleAction = void 0;
const Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
InputEnums_1 = require("../../Input/InputEnums");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
FollowUtils_1 = require("../../NewWorld/Character/Common/Component/Abilities/Follow/FollowUtils");
InputFunctionMotorcycle_1 = require("../../NewWorld/Character/Common/Component/Input/InputLayerFunction/InputFunctionMotorcycle");
InputFunctionVisionSkill1_1 = require("../../NewWorld/Character/Common/Component/Input/InputLayerFunction/InputFunctionVisionSkill1");
LevelGamePlayUtils_1 = require("../LevelGamePlayUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
HOOK_VISION_ID = 1001;
MOTORCYCLE_LOG_REPORT_SKILL_ID = 10001002;
class LevelEventExecClientBattleAction extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, t)
    {
        var n = e;
        if (n) switch (n.ClientBattleOption.Type)
        {
            case "SendTagEventToControlCharacter":
                LevelEventExecClientBattleAction.HandleSendTagEvent(n.ClientBattleOption, () =>
                {
                    this.FinishExecute(!0)
                }, () =>
                {
                    this.FinishExecute(!1)
                });
                break;
            case "TriggerHookPointSkill":
                LevelEventExecClientBattleAction.HandleHookPointSkill(n.ClientBattleOption, () =>
                {
                    this.FinishExecute(!0)
                }, () =>
                {
                    this.FinishExecute(!1), Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[LevelEventExecClientBattleAction] HandleHookPointSkill执行失败", ["ActionGuid";
this.ActionGuid])
                });
                break;
            case "TriggerMotorSkill":
                LevelEventExecClientBattleAction.HandleMotorSkill(n.ClientBattleOption, () =>
                {
                    this.FinishExecute(!0)
                }, () =>
                {
                    this.FinishExecute(!1), Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[LevelEventExecClientBattleAction] HandleMotorSkill执行失败", ["ActionGuid";
this.ActionGuid])
                }, t);
                break;
            case "FollowShooterSkill":
                LevelEventExecClientBattleAction.HandleFollowShooterSkill(n.ClientBattleOption, () =>
                {
                    this.FinishExecute(!0)
                }, () =>
                {
                    this.FinishExecute(!1)
                });
                break;
            case "GroupAiCommunicate":
                LevelEventExecClientBattleAction.HandleGroupAiCommunicate(n.ClientBattleOption, () =>
                {
                    this.FinishExecute(!0)
                }, () =>
                {
                    this.FinishExecute(!1)
                });
                break;
            case "MonsterNpcInteract":
                LevelEventExecClientBattleAction.HandleMonsterNpcInteract(n.ClientBattleOption, () =>
                {
                    this.FinishExecute(!0)
                }, () =>
                {
                    this.FinishExecute(!1)
                });
                break;
            case "ChangeAnimalEmotionBubble":
                LevelEventExecClientBattleAction.HandleChangeAnimalEmotionBubble(n.ClientBattleOption, () =>
                {
                    this.FinishExecute(!0)
                }, () =>
                {
                    this.FinishExecute(!1)
                });
                break;
            case "RoboSoldierSpecialHookSkill":
                LevelEventExecClientBattleAction.HandleRobotSpecialHookSkill(n.ClientBattleOption, () =>
                {
                    this.FinishExecute(!0)
                }, () =>
                {
                    this.FinishExecute(!1), Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[LevelEventExecClientBattleAction] HandleRoboSoldierSpecialHookSkill执行失败", ["ActionGuid";
this.ActionGuid])
                })
        }
        else this.FinishExecute(!1)
    }
    static HandleGroupAiCommunicate(e, t, n)
    {
        if ("AddTag" === e.Option.Type)
        {
            var l = e.Option.Tags;
            if (l && 0 < l.length)
                for (const a of l)
                {
                    var o = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(a);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGroupAiSyncTagAdded, e.GroupEntityId, o)
                }
        }
        else if ("RemoveTag" === e.Option.Type)
        {
            l = e.Option.Tags;
            if (l && 0 < l.length)
                for (const v of l)
                {
                    var i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(v);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGroupAiSyncTagRemoved, e.GroupEntityId, i)
                }
        }
        t?.()
    }
    static HandleMonsterNpcInteract(e, t, n)
    {
        if ("MonsterNpcInteract" === e.Type && "TriggerHook" === e.Config.Type)
        {
            var l = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.Config.HookEntityId);
            o = l?.Entity?.GetComponent(94);
            if (!o) return void n?.();
            var i = o.GetHookInteractType();
            a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.MonsterNpcEntityId);
            switch (i)
            {
                case "KiteHook":
                    (a?.Entity?.GetComponent(43))?.EnterKiteOnlyMonster(o, t, n);
                    break;
                case "FixedPointHook":
                    var v = a?.Entity?.GetComponent(61);
                    v && (v.InteractingTarget = o, v.ForceLockTarget(o, "LevelEventExecClientBattleAction")), (a?.Entity?.GetComponent(46))?.BeginSkill(210001,
                    {
                        Reason: "HandleMonsterNpcInteract行为触发怪物定点钩索",
                        Target: l?.Entity
                    });
                    break;
                default:
                    n?.()
            }
        }
        t?.()
    }
    static HandleChangeAnimalEmotionBubble(e, t, n)
    {
        if ("ChangeAnimalEmotionBubble" === e.Type && e.AnimalEntityIds)
            for (const o of e.AnimalEntityIds)
            {
                var l = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o)?.Entity?.GetComponent(357);
                l && l.UpdateAnimalEmotionPair(e.MontagePath, e.EmotionName)
            }
        t?.()
    }
    static HandleSendTagEvent(e, t, n)
    {
        e = e.EventTags;
        if (e && 0 !== e.length)
        {
            var l = (Global_1.Global.BaseCharacter?.GetEntityNoBlueprint())?.GetComponent(20);
            if (l)
            {
                for (const i of e)
                {
                    var o = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(i);
                    if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 32, "[LevelEventExecClientBattleAction.HandleSendTagEvent] Tag事件标签未找到", ["TagName", i]), void n?.();
                    l.SendGameplayEventToActor(o)
                }
                t?.()
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 32, "[LevelEventExecClientBattleAction.HandleSendTagEvent] 角色未找到能力组件"), n?.()
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 32, "[LevelEventExecClientBattleAction.HandleSendTagEvent] Tag事件标签未配置"), n?.()
    }
    static HandleHookPointSkill(e, t, n)
    {
        var l;
        e = e.HookEntityId;
        o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)?.Entity?.GetComponent(94);
        o ? (l = ModelManager_1.ModelManager.ExploreModel.GetActiveExploreComponent()) ? l.ForceLockTarget(o, "LevelEventExecClientBattleAction") ? (this.JNf && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId; this.JNf), ModelManager_1.ModelManager.ExploreModel.IsPlayerDrivingMotorcycle ? this.zXm(t, n) : ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId !== HOOK_VISION_ID ? (this.JNf = () =>
        {
            this.mQ1(t, n)
        }, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeSelectedExploreId; this.JNf)) : this.mQ1(t, n)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[LevelEventExecClientBattleAction] 与当前目标相同", ["PbDataId", e]), n?.()) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[LevelEventExecClientBattleAction] 未找到已经激活的探索组件"), n?.()) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[LevelEventExecClientBattleAction] 行为传入的实体未找到钩锁组件", ["PbDataId", e]), n?.())
    }
    static HandleRobotSpecialHookSkill(e, t, n)
    {
        var l;
        e = e.HookEntityId;
        o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)?.Entity?.GetComponent(94);
        (o ? (l = ModelManager_1.ModelManager.ExploreModel.GetActiveExploreComponent()) ? (l.ForceLockTarget(o, "LevelEventExecClientBattleAction.HandleRobotSpecialHookSkill"), (l = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.GetComponent(71)) ? (l.ForcePushPressEvent(InputEnums_1.EInputAction.幻象1, Time_1.Time.WorldTimeSeconds), t) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[LevelEventExecClientBattleAction] 机兵钩锁特殊交互: 玩家角色未找到CharacterInputComponent"), n)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[LevelEventExecClientBattleAction] 机兵钩锁特殊交互: 未找到已经激活的探索组件"), n) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[LevelEventExecClientBattleAction] 机兵钩锁特殊交互: 行为传入的实体未找到钩锁组件", ["PbDataId", e]), n))?.()
    }
    static HandleMotorSkill(e, t, n, l)
    {
        (this.ZNf(e.MotorSkillId) ? (e.MotorSkillId === MOTORCYCLE_LOG_REPORT_SKILL_ID && (e = ModelManager_1.ModelManager.CreatureModel.GetPbDataIdByEntity(LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, l))) && ControllerHolder_1.ControllerHolder.LevelPlayController.LogReportMotorcycleLevelPlay(e, 1, !0, 2), t) : n)?.()
    }
    static ZNf(e)
    {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "LevelEventExecClientBattleAction释放摩托车技能失败, 玩家角色未找到CharacterActorComponent"), !1;
        t = t.Entity.GetComponent(254);
        if (!t || !t.VehicleEntity?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "LevelEventExecClientBattleAction释放摩托车技能失败, 未找到载具实体"), !1;
        if ("Motorcycle" !== t.VehicleType) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 73, `LevelEventExecClientBattleAction释放摩托车技能失败, EVehicleType${t.VehicleType}不是Motorcycle`), !1;
        var n = t.VehicleEntity.GetComponent(45);
        if (!n) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "LevelEventExecClientBattleAction释放摩托车技能失败, 玩家角色绑定的载具未找到BaseSkillComponent"), !1;
        let l = !1;
        return (l = n && n.CurrentSkill?.SkillId !== e ? n.BeginSkill(e,
        {
            Reason: "ExecClientBattleAction行为触发"
        }) : l) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 80, "LevelEventExecClientBattleAction释放摩托车技能失败", ["SkillId", e]), t.VehicleEntity.GetComponent(63)?.CancelLockTarget("LevelEventExecClientBattleAction.DoUseMotorSkill", !1)), !0
    }
    static HandleFollowShooterSkill(e, t, n)
    {
        var e = e.SkillId;
        l = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        o = FollowUtils_1.FollowUtils.GetPlayerFollowShooter(l);
        (o?.IsInit && FollowUtils_1.FollowUtils.IsFollowShooterEnable(l) && (l = o.Entity?.GetComponent(46)) && l.CurrentSkill?.SkillId !== e && l.BeginSkill(e,
        {
            Reason: "ExecClientBattleAction行为触发"
        }) ? t : n)?.()
    }
}
exports.LevelEventExecClientBattleAction = LevelEventExecClientBattleAction, (_a = LevelEventExecClientBattleAction).JNf = void 0;
LevelEventExecClientBattleAction.mQ1 = (l, e) =>
{
    _a.JNf && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeSelectedExploreId, _a.JNf) && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId, _a.JNf); _a.JNf = void 0);
    const o = (0, InputFunctionVisionSkill1_1.getVisionSkill1SkillId)();
    void 0 === o ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 49, "[LevelEventExecClientBattleAction.UseHookSkill] 技能释放失败，技能Id为空"), (Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity)?.CheckGetComponent(62)?.CancelLockTarget("LevelEventExecClientBattleAction.UseHookSkill", !1)) : TimerSystem_1.GameplayTimerSystem.Next(() =>
    {
        var e = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity;
        t = e?.GetComponent(46);
        let n = !1;
        (n = t && t.CurrentSkill?.SkillId !== o ? t.BeginSkill(o,
        {
            Reason: "ExecClientBattleAction行为触发"
        }) : n) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 32, "[LevelEventExecClientBattleAction.UseHookSkill] 技能释放失败", ["SkillId", o]), e?.CheckGetComponent(62)?.CancelLockTarget("LevelEventExecClientBattleAction.UseHookSkill", !1)), l?.()
    })
};
LevelEventExecClientBattleAction.zXm = (e, t) =>
{
    _a.JNf && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeSelectedExploreId, _a.JNf) && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId, _a.JNf); _a.JNf = void 0);
    const n = (0, InputFunctionMotorcycle_1.getVisionSkill1SkillId)(!0);
    void 0 !== n && TimerSystem_1.GameplayTimerSystem.Next(() =>
    {
        (_a.ZNf(n) ? e : t)?.()
    })
};
//# sourceMappingURL=LevelEventExecClientBattleAction.js.map
