"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventSetNpcGroupPerform = void 0;
const Log_1 = require("../../../Core/Common/Log");
NpcGroupPerformConfigByRoleIdAndNpcPerformMark_1 = require("../../../Core/Define/ConfigQuery/NpcGroupPerformConfigByRoleIdAndNpcPerformMark");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
HoldingHandsController_1 = require("../../Module/HoldHands/HoldingHandsController");
AssistedWalkDefine_1 = require("../../NewWorld/Character/Common/Component/Move/AssistedWalk/AssistedWalkDefine");
AssistedWalkUtils_1 = require("../../NewWorld/Character/Common/Component/Move/AssistedWalk/AssistedWalkUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSetNpcGroupPerform extends LevelGeneralBase_1.LevelEventBase
{
    constructor()
    {
        super(...arguments);
        this.jye = Vector_1.Vector.Create();
        this.OPt = void 0;
        this.nx = void 0;
        this.zpe = (e, r) =>
        {
            this.z9g(r)
        }
    }
    ExecuteNew(e, r)
    {
        this.OPt = e;
        this.nx = r;
        var t = this.OPt.PerformType;
        switch (this.OPt.PerformType.Type)
        {
            case 0:
                this.FinishExecute(this.e6g(t));
                break;
            case 5:
                this.t6g(t);
                break;
            case 6:
                this.FinishExecute(this.jZv(t))
        }
    }
    ExecuteWhenEntitiesReady()
    {
        var e = this.OPt;
        r = this.nx;
        if (e && r)
        {
            var t = e.PerformType;
            switch (t.Type)
            {
                case 0:
                    var o = this.Z9g(e, r);
                    this.FinishExecute(o);
                    break;
                case 5:
                    this.f7u(t, t.GroupPerformMark) || this.FinishExecute(!1);
                    break;
                case 6:
                    o = this.$Zv(e, r);
                    this.FinishExecute(o)
            }
        }
        else this.FinishExecute(!1)
    }
    t6g(e)
    {
        return !(!e || !e.Target || (this.CreateWaitEntityTask(e.Target), 0))
    }
    i6g(t, o)
    {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        a = e?.CreatureData.GetPbDataId();
        if (e && a)
        {
            var i = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(a);
            let r = NpcGroupPerformConfigByRoleIdAndNpcPerformMark_1.configNpcGroupPerformConfigByRoleIdAndNpcPerformMark.GetConfigList(o, i, t.NpcType);
            e = ModelManager_1.ModelManager.RoleModel.IsMainRole(i);
            if (e && (!r || 0 === r.length))
                for (const n of ConfigManager_1.ConfigManager.RoleConfig.GetAllMainRoleConfig())
                    if (n.Id !== i && (r = NpcGroupPerformConfigByRoleIdAndNpcPerformMark_1.configNpcGroupPerformConfigByRoleIdAndNpcPerformMark.GetConfigList(o, n.Id, t.NpcType)) && 0 < r.length)
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[LevelEventSetNpcGroupPerform] NPC组合表演时，当前主角无配置，使用其他搜索到的主角配置", ["configId", r[0].Id], ["PerformType", o], ["curRoleId", i], ["useRoleId", n.Id], ["GroupPerformMark", t.GroupPerformMark]);
                        break
                    } if (r && 0 !== r.length)
            {
                if (1 < r.length)
                {
                    let e = "";
                    for (const s of r) e += "[Id: " + s.Id + "]";
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[LevelEventSetNpcGroupPerform] 进行NPC组合表演时无法唯一确定一条选项，默认选择第一条匹配项", ["PerformType", o], ["RoleId", i], ["NpcType", t.NpcType], ["configList", e])
                }
                a = r[0];
                if (!(a.RelativeOffset.length < 3)) return a;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[LevelEventSetNpcGroupPerform] NPC组合表演配置项RelativeOffset异常", ["configId", a.Id], ["PerformType", o], ["RoleId", i], ["GroupPerformMark", t.GroupPerformMark], ["RelativeOffset", a.RelativeOffset])
            }
        }
    }
    f7u(e, r)
    {
        if (!e || !e.Target) return !1;
        if (e.Initiator.Type !== IAction_1.ENpcGroupPerformInitiatorType.Player) return !1;
        const t = this.i6g(e, r);
        if (!t) return !1;
        this.jye.Set(t.RelativeOffset[0], t.RelativeOffset[1], t.RelativeOffset[2]);
        const o = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(e.Target);
        a = o?.Entity?.GetComponent(1);
        var i = o?.Entity?.GetComponent(217);
        return !!(o && a && i) && (EventSystem_1.EventSystem.HasWithTarget(o, EventDefine_1.EEventName.RemoveEntity; this.zpe) || EventSystem_1.EventSystem.AddWithTarget(o, EventDefine_1.EEventName.RemoveEntity; this.zpe), (Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.GetComponent(32))?.AddCustomSetCollision(a, !0), i.AddWaitNpcTurnCompleteCallback(() =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[LevelEventSetNpcGroupPerform] 进行NPC组合表演", ["configId", t.Id], ["PerformType", r], ["RoleId", t.RoleId], ["GroupPerformMark", e.GroupPerformMark], ["RelativeOffset", t.RelativeOffset]);
            this.r6g(o, a, t, e.WaitInteractNpcType)
        }), !0)
    }
    r6g(r, t, o, a)
    {
        const i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (i?.Valid && t.Valid)
        {
            var e = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(i.CreatureData.GetPbDataId());
            const s = i.Entity.GetComponent(32);
            l = t.Entity.GetComponent(32);
            if (s)
            {
                var n = t.ActorTransform.TransformVector(this.jye.ToUeVector());
                n = (this.jye.DeepCopy(n); this.jye.AdditionEqual(t.ActorLocationProxy), ModelManager_1.ModelManager.RoleModel.IsMainRole(e));
                if (n || e === o.RoleId)
                {
                    const f = n && 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? o.MaleVariantMontage : o.RoleMontage;
                    f ? (s?.AddCustomSetPlayerControl(!0), s?.AddCustomMoveToLocation(this.jye, () =>
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[LevelEventSetNpcGroupPerform] 移动到了目标位置");
                        var e = Math.atan2(-o.RelativeOffset[1], 1 + o.RelativeOffset[0]) * MathUtils_1.MathUtils.RadToDeg;
                        l?.AddCustomSetTurnToTarget(i, e, 0, () =>
                        {
                            s?.AddCustomSetTurnToTarget(t, o.RelativeZRotation, 1, () =>
                            {
                                l?.AddCustomWaitMontageEnd("WaitForMontage" === a, "WaitForMontageLoop" === a, () =>
                                {
                                    l?.AddCustomPlayMontage(o.NpcMontage, o.NpcAbpMontageId, () =>
                                    {
                                        s?.AddCustomPlayMontage(f)
                                    }, () =>
                                    {
                                        this.z9g(r)
                                    })
                                })
                            })
                        })
                    })) : this.FinishExecute(!1)
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[LevelEventSetNpcGroupPerform] 当前角色ID与配置表ID不符", ["currentId", e], ["configId", o.RoleId]);
                this.FinishExecute(!1)
            }
            else this.FinishExecute(!1)
        }
        else this.FinishExecute(!1)
    }
    z9g(e)
    {
        var r = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.GetComponent(32);
        t = e?.Entity?.GetComponent(1);
        t && r?.AddCustomSetCollision(t, !1), r?.AddCustomSetPlayerControl(!1), e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.zpe) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.zpe);
        this.FinishExecute(!0)
    }
    e6g(e)
    {
        if (e && e.Follower)
        {
            var r = e.Initiator.Initiator;
            switch (r.Type)
            {
                case 1:
                    return r.EntityId ? (this.CreateWaitEntityTask([e.Follower, r.EntityId]), !0) : !1;
                case 0:
                    return this.CreateWaitEntityTask(e.Follower), !0;
                default:
                    return !1
            }
        }
        return !1
    }
    Z9g(e, r)
    {
        var t;
        o = e.PerformType;
        a = this.g7u(o.Initiator.Initiator);
        i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o.Follower);
        return a ? i ? (o = o.Initiator.HandType; t = e.IsWaitActionFinish, HoldingHandsController_1.HoldingHandsController.RequestHoldHands(e.Key, a, i, o, t, !0, "关卡行为"), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 83, "[LevelEventSetNpcGroupPerform] 无法获取牵手目标"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 83, "[LevelEventSetNpcGroupPerform] 无法获取牵手发起者"), !1)
    }
    g7u(e)
    {
        switch (e.Type)
        {
            case 1:
                return ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.EntityId);
            case 0:
                return ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            default:
                return
        }
    }
    jZv(e)
    {
        return !(!e || !e.Target || (this.CreateWaitEntityTask(e.Target), 0))
    }
    $Zv(e, r)
    {
        var t = e.PerformType;
        if (t.Initiator.Type === IAction_1.ENpcGroupPerformInitiatorType.Player)
        {
            var o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.Target);
            if (o)
                if (t)
                {
                    var a = e.IsWaitActionFinish;
                    o = o.Entity?.GetComponent(3);
                    i = t.Entity?.GetComponent(1);
                    t = t.Entity?.GetComponent(50);
                    if (o && o.Valid && i?.Valid && t) return AssistedWalkUtils_1.AssistedWalkUtils.RequestStartAssistedWalk(e.Key, o, i, t, AssistedWalkDefine_1.DEFAULT_ASSISTED_WALK_DA_PATH, a ?? !1, "关卡行为"), !0;
                    Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[LevelEventSetNpcGroupPerform] 搀扶前置编排失败：Leader / Follower 组件无效", ["LeaderValid", o?.Valid], ["FollowerValid", i?.Valid], ["FollowerMoveComp", !!t])
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[LevelEventSetNpcGroupPerform] 无法获取搀扶目标");
            else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[LevelEventSetNpcGroupPerform] 无法获取搀扶发起者")
        }
        return !1
    }
}
exports.LevelEventSetNpcGroupPerform = LevelEventSetNpcGroupPerform;
//# sourceMappingURL=LevelEventSetNpcGroupPerform.js.map
