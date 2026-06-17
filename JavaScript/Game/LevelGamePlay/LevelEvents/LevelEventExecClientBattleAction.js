"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelEventExecClientBattleAction = void 0;
const Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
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

        var l = e;
        if (l) switch (l.ClientBattleOption.Type)
        {

            case "SendTagEventToControlCharacter":
                LevelEventExecClientBattleAction.HandleSendTagEvent(l.ClientBattleOption, () =>
                {

                    this.FinishExecute(!0)
                }, () =>
                {

                    this.FinishExecute(!1)
                });
                break;
            case "TriggerHookPointSkill":
                LevelEventExecClientBattleAction.HandleHookPointSkill(l.ClientBattleOption, () =>
                {

                    this.FinishExecute(!0)
                }, () =>
                {

                    this.FinishExecute(!1), Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79, "[LevelEventExecClientBattleAction] HandleHookPointSkill执行失败", ["ActionGuid";
this.ActionGuid])
                });
                break;
            case "TriggerMotorSkill":
                LevelEventExecClientBattleAction.HandleMotorSkill(l.ClientBattleOption, () =>
                {

                    this.FinishExecute(!0)
                }, () =>
                {

                    this.FinishExecute(!1), Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79, "[LevelEventExecClientBattleAction] HandleMotorSkill执行失败", ["ActionGuid";
this.ActionGuid])
                }, t);
                break;
            case "FollowShooterSkill":
                LevelEventExecClientBattleAction.HandleFollowShooterSkill(l.ClientBattleOption, () =>
                {

                    this.FinishExecute(!0)
                }, () =>
                {

                    this.FinishExecute(!1)
                })
        }
        else this.FinishExecute(!1)
    }
    static HandleSendTagEvent(e, t, l)
    {

        e = e.EventTags;
        if (e && 0 !== e.length)
        {

            var n = (Global_1.Global.BaseCharacter?.GetEntityNoBlueprint())?.GetComponent(20);
            if (n)
            {

                for (const i of e)
                {

                    var o = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(i);
                    if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 31, "[LevelEventExecClientBattleAction.HandleSendTagEvent] Tag事件标签未找到", ["TagName", i]), void l?.();
                    n.SendGameplayEventToActor(o)
                }
                t?.()
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 31, "[LevelEventExecClientBattleAction.HandleSendTagEvent] 角色未找到能力组件"), l?.()
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 31, "[LevelEventExecClientBattleAction.HandleSendTagEvent] Tag事件标签未配置"), l?.()
    }
    static HandleHookPointSkill(e, t, l)
    {

        var n;
        e = e.HookEntityId;
        o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)?.Entity?.GetComponent(92);
        o ? (n = ModelManager_1.ModelManager.ExploreModel.GetActiveExploreComponent()) ? n.ForceLockTarget(o, "LevelEventExecClientBattleAction") ? (this.JNf && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId; this.JNf), ModelManager_1.ModelManager.ExploreModel.IsPlayerDrivingMotorcycle ? this.zXm(t, l) : ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId !== HOOK_VISION_ID ? (this.JNf = () =>
        {

            this.mQ1(t, l)
        }, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeSelectedExploreId; this.JNf)) : this.mQ1(t, l)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79, "[LevelEventExecClientBattleAction] 与当前目标相同", ["PbDataId", e]), l?.()) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79, "[LevelEventExecClientBattleAction] 未找到已经激活的探索组件"), l?.()) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79, "[LevelEventExecClientBattleAction] 行为传入的实体未找到钩锁组件", ["PbDataId", e]), l?.())
    }
    static HandleMotorSkill(e, t, l, n)
    {

        (this.ZNf(e.MotorSkillId) ? (e.MotorSkillId === MOTORCYCLE_LOG_REPORT_SKILL_ID && (e = ModelManager_1.ModelManager.CreatureModel.GetPbDataIdByEntity(LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, n))) && ControllerHolder_1.ControllerHolder.LevelPlayController.LogReportMotorcycleLevelPlay(e, 1, !0, 2), t) : l)?.()
    }
    static ZNf(e)
    {

        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79, "LevelEventExecClientBattleAction释放摩托车技能失败, 玩家角色未找到CharacterActorComponent"), !1;
        t = t.Entity.GetComponent(245);
        if (!t || !t.VehicleEntity?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79, "LevelEventExecClientBattleAction释放摩托车技能失败, 未找到载具实体"), !1;
        if ("Motorcycle" !== t.VehicleType) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72, `LevelEventExecClientBattleAction释放摩托车技能失败, EVehicleType${

t.VehicleType
}不是Motorcycle`), !1;
        var l = t.VehicleEntity.GetComponent(44);
        if (!l) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79, "LevelEventExecClientBattleAction释放摩托车技能失败, 玩家角色绑定的载具未找到BaseSkillComponent"), !1;
        let n = !1;
        return (n = l && l.CurrentSkill?.SkillId !== e ? l.BeginSkill(e,
        {

            Reason: "ExecClientBattleAction行为触发"
        }) : n) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "LevelEventExecClientBattleAction释放摩托车技能失败", ["SkillId", e]), t.VehicleEntity.GetComponent(61)?.CancelLockTarget("LevelEventExecClientBattleAction.DoUseMotorSkill", !1)), !0
    }
    static HandleFollowShooterSkill(e, t, l)
    {

        var e = e.SkillId;
        n = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        o = FollowUtils_1.FollowUtils.GetPlayerFollowShooter(n);
        (o?.IsInit && FollowUtils_1.FollowUtils.IsFollowShooterEnable(n) && (n = o.Entity?.GetComponent(45)) && n.CurrentSkill?.SkillId !== e && n.BeginSkill(e,
        {

            Reason: "ExecClientBattleAction行为触发"
        }) ? t : l)?.()
    }
}
exports.LevelEventExecClientBattleAction = LevelEventExecClientBattleAction, (_a = LevelEventExecClientBattleAction).JNf = void 0;
LevelEventExecClientBattleAction.mQ1 = (n, e) =>
{

    _a.JNf && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeSelectedExploreId, _a.JNf) && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId, _a.JNf); _a.JNf = void 0);
    const o = (0, InputFunctionVisionSkill1_1.getVisionSkill1SkillId)();
    void 0 !== o && TimerSystem_1.GameplayTimerSystem.Next(() =>
    {

        var e = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity;
        t = e?.GetComponent(45);
        let l = !1;
        (l = t && t.CurrentSkill?.SkillId !== o ? t.BeginSkill(o,
        {

            Reason: "ExecClientBattleAction行为触发"
        }) : l) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 31, "[LevelEventExecClientBattleAction.UseHookSkill] 技能释放失败", ["SkillId", o]), e?.CheckGetComponent(60)?.CancelLockTarget("LevelEventExecClientBattleAction.UseHookSkill", !1)), n?.()
    })
};
LevelEventExecClientBattleAction.zXm = (e, t) =>
{

    _a.JNf && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeSelectedExploreId, _a.JNf) && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId, _a.JNf); _a.JNf = void 0);
    const l = (0, InputFunctionMotorcycle_1.getVisionSkill1SkillId)(!0);
    void 0 !== l && TimerSystem_1.GameplayTimerSystem.Next(() =>
    {

        (_a.ZNf(l) ? e : t)?.()
    })
};
//# sourceMappingURL=LevelEventExecClientBattleAction.js.map
