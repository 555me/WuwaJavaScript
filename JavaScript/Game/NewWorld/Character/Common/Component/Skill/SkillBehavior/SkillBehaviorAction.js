"use strict";
var __decorate = this && this.__decorate || function (e, i, t, a)
{
    var o;
    l = arguments.length;
    r = l < 3 ? i : null === a ? a = Object.getOwnPropertyDescriptor(i, t) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, i, t, a);
    else
        for (var c = e.length - 1; 0 <= c; c--)(o = e[c]) && (r = (l < 3 ? o(r) : 3 < l ? o(i, t, r) : o(i, t)) || r);
    return 3 < l && r && Object.defineProperty(i, t, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillBehaviorAction = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Stats_1 = require("../../../../../../../Core/Common/Stats");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem");
Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
MathCommon_1 = require("../../../../../../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
ObjectUtils_1 = require("../../../../../../../Core/Utils/ObjectUtils");
CameraUtility_1 = require("../../../../../../Camera/CameraUtility");
TsBaseCharacter_1 = require("../../../../../../Character/TsBaseCharacter");
Global_1 = require("../../../../../../Global");
GlobalData_1 = require("../../../../../../GlobalData");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
WorldGlobal_1 = require("../../../../../../World/WorldGlobal");
SkillBehaviorBatchBulletTask_1 = require("../../../../../Bullet/BulletStaticMethod/SkillBehaviorBatchBulletTask");
BulletUtil_1 = require("../../../../../Bullet/BulletUtil");
RefCompAirWallController_1 = require("../../../../../SceneItem/RefCompController/RefCompAirWallController");
SkillUtils_1 = require("../SkillUtils");
SkillBehaviorMisc_1 = require("./SkillBehaviorMisc");
tmpVector = Vector_1.Vector.Create();
tmpQuat = Quat_1.Quat.Create();
tmpRotator = Rotator_1.Rotator.Create();
class SkillBehaviorAction
{
    static BeginGroup(i, t)
    {
        if (t.Entity.GetComponent(3).IsAutonomousProxy)
            for (let e = 0; e < i.Num(); e++) this.Begin(i.Get(e), t)
    }
    static Begin(e, i)
    {
        SkillUtils_1.SkillUtils.Log(1, 1, i.Entity, "SkillBehaviorAction.Begin", ["技能Id", i.Skill.SkillId], ["技能名", i.Skill.SkillName], ["技能行为", e.ActionType]);
        try
        {
            switch (e.ActionType)
            {
                case 0:
                    this.tZo(e, i);
                    break;
                case 1:
                    this.bd(e, i);
                    break;
                case 2:
                    this.iZo(e, i);
                    break;
                case 3:
                    this.oZo(e, i);
                    break;
                case 4:
                    this.rZo(e, i);
                    break;
                case 5:
                    this.nZo(e, i);
                    break;
                case 6:
                    this.sZo(e, i);
                    break;
                case 7:
                    this.aZo(e, i);
                    break;
                case 8:
                    this.hZo(e, i);
                    break;
                case 9:
                    this.bst(e, i);
                    break;
                case 10:
                    this.lZo(e, i);
                    break;
                case 11:
                    this._Zo(e, i);
                    break;
                case 12:
                    this.Kpl(e, i);
                    break;
                case 13:
                    this.K4_(e, i);
                    break;
                case 14:
                    this.LQ_(i.Entity, e.CommonConf, i.Skill.SkillId)
            }
        }
        catch (e)
        {
            CombatLog_1.CombatLog.ErrorWithStack("Skill", i.Entity, "SkillBehaviorAction.Begin异常", e, ["技能Id", i.Skill.SkillId], ["技能名", i.Skill.SkillName])
        }
    }
    static End(t)
    {
        SkillBehaviorMisc_1.paramMap.get(t)?.forEach(i =>
        {
            SkillUtils_1.SkillUtils.Log(1, 1, i.Entity, "SkillBehaviorAction.End", ["技能Id", t.SkillId], ["技能名", t.SkillName], ["技能行为", i.ActionType]);
            try
            {
                switch (i.ActionType)
                {
                    case 2:
                        i.Entity.GetComponent(23).RemoveCueByHandle(i.GameplayCue);
                        break;
                    case 6:
                        i.Entity.GetComponent(3).Actor.KuroSetMovementMode(
                        {
                            Mode: i.MovementMode,
                            Context: "[SkillBehaviorAction.End]"
                        });
                        break;
                    case 7:
                        i.Entity.GetComponent(3).Actor.CapsuleComponent.SetCollisionResponseToChannel(i.CollisionChannel, i.CollisionResponse);
                        break;
                    case 8:
                        i.SummonSkillComponent.EndSkill(i.SummonSkillId, "SkillBehaviorAction.End")
                }
            }
            catch (e)
            {
                CombatLog_1.CombatLog.ErrorWithStack("Skill", i.Entity, "SkillBehaviorAction.End异常", e, ["技能Id", t.SkillId], ["技能名", t.SkillName], ["技能行为", i.ActionType])
            }
        }), SkillBehaviorMisc_1.paramMap.delete(t)
    }
    static CalculateLocation(i, t)
    {
        SkillBehaviorAction.V5g.Start();
        var a = t.Entity.GetComponent(3);
        let o = a.ActorLocation;
        e = a.ActorForward;
        l = Vector_1.Vector.ZeroVectorDouble;
        switch (i.LocationType)
        {
            case 0:
                if (!FNameUtil_1.FNameUtil.IsNothing(i.BoneName))
                {
                    const _ = a.GetSocketTransform(i.BoneName);
                    o = _.GetLocation();
                    e = _.GetRotation().GetForwardVectorDouble()
                }
                break;
            case 1:
                if (t.SkillComponent.SkillTarget)
                {
                    [o, e] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(t.SkillComponent.SkillTarget.Entity.GetComponent(1).Owner);
                    var r = t.SkillComponent.GetTargetTransform().GetLocation();
                    c = (0, SkillBehaviorMisc_1.traceWall)(a, Vector_1.Vector.Create(o), Vector_1.Vector.Create(r), i.DebugTrace);
                    if (c && c[0])
                    {
                        SkillUtils_1.SkillUtils.Log(0, 1, t.Entity, "SkillBehaviorAction.SetLocation技能目标胶囊体中心和技能目标锁定点之间有阻挡，设置位置失败", ["技能Id", t.Skill.SkillId], ["技能名", t.Skill.SkillName]);
                        break
                    }
                    o = r
                }
                break;
            case 2:
                c = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(36).GetCurrentTarget();
                c && ([o, e] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(c.Entity.GetComponent(1).Owner));
                break;
            case 3:
                [o, e] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(Global_1.Global.BaseCharacter);
                break;
            case 4:
                r = ModelManager_1.ModelManager.CreatureModel.GetEntity(t.Entity.GetComponent(0).GetSummonerId())?.Entity?.GetComponent(1);
[o, e] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(r.Owner);
                break;
            case 5:
                [o, e] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(ModelManager_1.ModelManager.CameraModel.MainModel.FightCamera.GetComponent(4).CameraActor);
                break;
            case 6:
                c = ControllerHolder_1.ControllerHolder.BlackboardController.GetVectorValueByEntity(t.Entity.Id, i.BlackboardKey);
                o = WorldGlobal_1.WorldGlobal.ToUeVector(c);
                break;
            case 7:
                r = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(t.Entity.Id, i.BlackboardKey);
                c = EntitySystem_1.EntitySystem.Get(r);
                c?.Valid && ([o, e] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(c.GetComponent(188).Owner));
                break;
            case 8:
                r = PhantomUtil_1.PhantomUtil.GetSummonedEntity(t.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom, i.FollowIndex);
                if (r?.Valid)
                {
                    c = r.Entity?.GetComponent(1);
                    if (c)
                        if (FNameUtil_1.FNameUtil.IsNothing(i.BoneName))[o, e] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(c.Owner);
                        else
                        {
                            const _ = c.GetSocketTransform(i.BoneName);
                            o = _.GetLocation();
                            e = _.GetRotation().GetForwardVectorDouble()
                        }
                }
        }
        switch (i.LocationForwardType)
        {
            case 0:
                break;
            case 1:
                e = a.Actor.D_GetActorForwardVector();
                break;
            case 2:
                var s = a.ActorLocation.op_Subtraction(o);
                e.Set(s.X, s.Y, 0);
                break;
            case 3:
                s = o.op_Subtraction(Global_1.Global.CharacterCameraManager.D_GetCameraLocation());
                e.Set(s.X, s.Y, 0);
                break;
            case 4:
                (e = Global_1.Global.BaseCharacter.D_K2_GetActorLocation().op_Subtraction(o)).Set(e.X, e.Y, 0)
        }
        i.BestSpot && 5 === i.Strategy && (S = ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(); v = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(t.Entity), (S = S.indexOf(v)) + 1 > i.AngleOffsets.Num() ? SkillUtils_1.SkillUtils.Log(3, 1, t.Entity, "SkillBehaviorAction.SetLocation当前施法者所处编队位置大于配置数组", ["技能Id", t.Skill.SkillId], ["技能名", t.Skill.SkillName], ["index", S]) : (v = i.AngleOffsets.Get(S); e = e.RotateAngleAxis(v, Vector_1.Vector.UpVectorDouble)));
        var n = Vector_1.Vector.Create(o);
        const _ = new UE.TransformDouble(e.Rotation(), o, Vector_1.Vector.OneVectorDouble);
        var k;
        S = UE.KismetMathLibrary.Conv_VectorToVectorDouble(i.LocationOffset);
        if (o = _.TransformPositionNoScale(S), i.Restrict)
        {
            let e = a.ActorLocation;
            switch (i.RestrictType)
            {
                case 0:
                    e = Global_1.Global.BaseCharacter.D_K2_GetActorLocation();
                    break;
                case 1:
                    break;
                case 2:
                    t.Entity.GetComponent(0).IsMonster() && (k = a.GetInitLocation(); e.Set(k.X, k.Y, k.Z))
            }
            var v = o.op_Subtraction(e).Size2D();
            v > i.RestrictDistance && (S = i.RestrictDistance / v, MathUtils_1.MathUtils.LerpVector(e, o, S, o))
        }
        let h = Vector_1.Vector.Create(o);
        if (i.BestSpot)
        {
            if (4 === i.Strategy && (l = Global_1.Global.BaseCharacter.D_K2_GetActorLocation()), !n.Equals(h)) switch (i.Strategy)
            {
                case 5:
                case 0:
                case 1:
                    var B = (0, SkillBehaviorMisc_1.traceWall)(a, n, h, i.DebugTrace);
                    if (!B) return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity, "SkillBehaviorAction.SetLocation撞墙停止射线起点和终点位置相同，设置位置失败", ["技能Id", t.Skill.SkillId], ["技能名", t.Skill.SkillName]), SkillBehaviorAction.V5g.Stop(), l;
                    h = B[1];
                    break;
                case 2:
                case 3:
                case 4:
                {
                    let e = !1;
                    var u = Vector_1.Vector.Create();
                    M = Vector_1.Vector.Create();
                    h.Subtraction(n, u);
                    for (const p of SkillBehaviorMisc_1.angles)
                    {
                        u.RotateAngleAxis(p, Vector_1.Vector.UpVectorProxy, M), n.Addition(M, h);
                        var d = (0, SkillBehaviorMisc_1.traceWall)(a, n, h, i.DebugTrace);
                        if (!d) return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity, "SkillBehaviorAction.SetLocation四向查询射线起点和终点位置相同，设置位置失败", ["技能Id", t.Skill.SkillId], ["技能名", t.Skill.SkillName]), SkillBehaviorAction.V5g.Stop(), l;
                        if (!d[0])
                        {
                            e = !0;
                            h = d[1];
                            break
                        }
                    }
                    if (e) break;
                    return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity, "SkillBehaviorAction.SetLocation四个方向都撞墙了，设置位置失败", ["技能Id", t.Skill.SkillId], ["技能名", t.Skill.SkillName]), SkillBehaviorAction.V5g.Stop(), l
                }
            }
            {
                let e = void 0;
                if (3 === i.Strategy || 1 === i.Strategy ? 0 !== i.LocationType && (e = Vector_1.Vector.Create(a.ActorLocation)) : 4 === i.Strategy && (e = Vector_1.Vector.Create(Global_1.Global.BaseCharacter.D_K2_GetActorLocation())), e)
                {
                    var v = Vector_1.Vector.Create(h);
                    m = (0, SkillBehaviorMisc_1.traceWall)(a, e, v, i.DebugTrace);
                    if (!m) return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity, "SkillBehaviorAction.SetLocation检测空气墙射线起点和终点位置相同，设置位置失败", ["技能Id", t.Skill.SkillId], ["技能名", t.Skill.SkillName]), SkillBehaviorAction.V5g.Stop(), l;
                    var b = m[0];
                    if (b)
                    {
                        var A = b.GetHitCount();
                        for (let e = 0; e < A; e++)
                        {
                            var C = b.Actors.Get(e);
                            if (ObjectUtils_1.ObjectUtils.IsValid(C))
                                if (-1 !== C.Tags.FindIndex(RefCompAirWallController_1.AIR_WALL))
                                {
                                    SkillUtils_1.SkillUtils.Log(0, 1, t.Entity, "SkillBehaviorAction.SetLocation检测到空气墙", ["技能Id", t.Skill.SkillId], ["技能名", t.Skill.SkillName]);
                                    h = m[1];
                                    break
                                }
                        }
                    }
                }
            }
            if (i.OnGround)
            {
                S = (0, SkillBehaviorMisc_1.traceGroundWithGravity)(a, h, i.DebugTrace);
                if (!S[0]) return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity, "SkillBehaviorAction.SetLocation贴地没有找到合法的落脚点，设置位置失败", ["技能Id", t.Skill.SkillId], ["技能名", t.Skill.SkillName]), SkillBehaviorAction.V5g.Stop(), l;
                (h = S[1]).Z += i.GroundOffset
            }
        }
        o = h.ToUeVector();
        v = i.Navigation;
        if (0 < v)
        {
            var S = t.Entity.GetComponent(197);
            f = Vector_1.Vector.Create();
            if (S.GravityUp.Multiply(v, f), !UE.NavigationSystemV1.D_K2_ProjectPointToNavigation(GlobalData_1.GlobalData.World, o, void 0, void 0, void 0, f.ToUeVector(), v))
            {
                S = (0, puerts_1.$ref)(void 0);
                if (!UE.NavigationSystemV1.D_K2_GetRandomLocationInNavigableRadius(GlobalData_1.GlobalData.World, o, S, v)) return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity, "SkillBehaviorAction.SetLocation没有找到合法的导航网格落点，设置位置失败", ["技能Id", t.Skill.SkillId], ["技能名", t.Skill.SkillName]), SkillBehaviorAction.V5g.Stop(), l;
                o = (0, puerts_1.$unref)(S)
            }
        }
        return SkillBehaviorAction.V5g.Stop(), o
    }
    static tZo(e, i)
    {
        SkillBehaviorAction.H5g.Start();
        var t;
        e = SkillBehaviorAction.CalculateLocation(e, i);
        e.Equals(Vector_1.Vector.ZeroVectorDouble, MathCommon_1.MathCommon.KindaSmallNumber) || (t = i.Entity.GetComponent(3), SkillUtils_1.SkillUtils.Log(0, 1, i.Entity, "SkillBehaviorAction.SetLocation最终点", ["位置", e.ToString()]); t.SetActorLocation(e, SkillBehaviorMisc_1.CONTEXT + ".Final", !1)), SkillBehaviorAction.H5g.Stop()
    }
    static CalculateRotation(e, i)
    {
        SkillBehaviorAction.j5g.Start();
        let t = void 0;
        a = void 0;
        o = void 0;
        switch (e.RotationType)
        {
            case 0:
                a = i.SkillComponent.SkillTarget;
                break;
            case 1:
                a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                break;
            case 2:
                var l = i.Entity.GetComponent(0);
                a = ModelManager_1.ModelManager.CreatureModel.GetEntity(l.GetSummonerId());
                break;
            case 3:
                (t = tmpVector).FromUeVector(ModelManager_1.ModelManager.CameraModel.MainModel.FightCamera.GetComponent(4).CameraActor.D_K2_GetActorLocation());
                break;
            case 4:
                i.SkillComponent.SkillTarget === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity ? (t = tmpVector).FromUeVector(ModelManager_1.ModelManager.CameraModel.MainModel.FightCamera.GetComponent(4).CameraActor.D_K2_GetActorLocation()) : a = i.SkillComponent.SkillTarget;
                break;
            case 5:
                break;
            case 6:
            {
                const r = i.Entity.GetComponent(3);
                if (!r.IsAutonomousProxy) break;
                o = r.InputDirectProxy;
                break
            }
            default:
                a = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(i.Entity)
        }
        a && a.Entity !== i.Entity && (t = a.Entity.GetComponent(1).ActorLocationProxy);
        const r = i.Entity.GetComponent(3);
        return t ? (t.Subtraction(r.ActorLocationProxy, tmpVector), MathUtils_1.MathUtils.LookRotationUpFirst(tmpVector, r.MoveComp.GravityUp, tmpQuat)) : o ? MathUtils_1.MathUtils.LookRotationUpFirst(o, r.MoveComp.GravityUp, tmpQuat) : tmpQuat.DeepCopy(r.ActorQuatProxy), 0 !== e.DirectionOffset && (tmpRotator.Set(0, e.DirectionOffset, 0), tmpQuat.Multiply(tmpRotator.Quaternion(), tmpQuat)), tmpQuat.Rotator(tmpRotator), SkillBehaviorAction.j5g.Stop(), tmpRotator.ToUeRotator()
    }
    static bd(e, i)
    {
        SkillBehaviorAction.$5g.Start();
        var t = i.Entity.GetComponent(3);
        e = SkillBehaviorAction.CalculateRotation(e, i);
        SkillUtils_1.SkillUtils.Log(0, 1, i.Entity, "SkillBehaviorAction.SetRotation", ["朝向", e]);
        t.SetActorRotation(e, "SkillBehaviorAction.SetDirection"), SkillBehaviorAction.$5g.Stop()
    }
    static iZo(i, t)
    {
        SkillBehaviorAction.W5g.Start();
        var a = t.Entity.GetComponent(23);
        for (let e = 0; e < i.Cues.Num(); e++)
        {
            var o = i.Cues.Get(e);
            l = {
                Sync: !0
            };
            l = (Macro_1.NOT_SHIPPING_ENVIRONMENT && (l.SkillMessageId = t.Skill?.MNc), a.AddCue(Number(o.CueId), l));
            o.Stop && (0, SkillBehaviorMisc_1.getEndSkillBehaviorParamList)(t.Skill).push(
            {
                Entity: t.Entity,
                ActionType: i.ActionType,
                GameplayCue: l
            })
        }
        SkillBehaviorAction.W5g.Stop()
    }
    static oZo(i, t)
    {
        SkillBehaviorAction.K5g.Start();
        for (let e = 0; e < i.Bullets.Num(); e++)
        {
            var a;
            o = i.Bullets.Get(e);
            for (let e = 0; e < o.bulletCount; e++)
            {
                let e = -1;
                t.Skill.SkillBehaviorAnimNotifyMessageId ? (a = t.Entity.GetComponent(3).Actor) instanceof TsBaseCharacter_1.default && (e = BulletUtil_1.BulletUtil.CreateBulletFromAN(a, o.bulletRowName, t.Entity.GetComponent(3).ActorTransform, t.Skill.SkillId, !0, t.Skill.SkillBehaviorAnimNotifyMessageId, t.Skill.ExtraTargetLocation)) : e = ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(t.Entity, o.bulletRowName, t.Entity.GetComponent(3).ActorTransform,
                {
                    SkillId: t.Skill.SkillId,
                    SkillContextId: t.Skill.MNc,
                    SyncType: 1,
                    BattleContext: t.Skill.BattleContext,
                    InitTargetLocation: t.Skill.ExtraTargetLocation
                }, t.Skill.MNc).Id, o.BlackboardKey && ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(t.Entity.Id, o.BlackboardKey, e)
            }
        }
        SkillBehaviorAction.K5g.Stop()
    }
    static rZo(e, i)
    {
        SkillBehaviorAction.Q5g.Start();
        i = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i.Entity.Id);
        CameraUtility_1.CameraUtility.CheckApplyCameraModifyCondition(i, e.CameraModifierSettings, e.CameraEffectiveClientType, e.CameraModifierConditions) && ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ApplyCameraModify(e.Tag, e.Duration, e.BlendInTime, e.BlendOutTime, e.CameraModifierSettings, void 0, e.BreakBlendOutTime, e.BlendInCurve, e.BlendOutCurve, void 0, e.CameraAttachSocket.toString()), SkillBehaviorAction.Q5g.Stop()
    }
    static nZo(e, i)
    {
        SkillBehaviorAction.Q5g.Start(), ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera.PlayerComponent.PlayCameraSequence(e.CameraSequenceSettings, e.ResetLockOnCamera, e.AdditiveRotation, i.Entity.GetComponent(3).Actor, e.CameraAttachSocket, e.CameraDetectSocket, e.ExtraSphereLocation, e.ExtraDetectSphereRadius, e.IsShowExtraSphere, void 0, void 0, void 0, void 0, void 0, void 0, i.Entity.Id, i.Skill.SkillId), SkillBehaviorAction.Q5g.Stop()
    }
    static sZo(e, i)
    {
        i.Entity.GetComponent(3).Actor.KuroSetMovementMode(
        {
            Mode: e.BeginMovementMode,
            Context: "[SkillBehaviorAction.SetMovementMode]"
        }), (0, SkillBehaviorMisc_1.getEndSkillBehaviorParamList)(i.Skill).push(
        {
            Entity: i.Entity,
            ActionType: e.ActionType,
            MovementMode: e.EndMovementMode
        })
    }
    static aZo(e, i)
    {
        var t = i.Entity.GetComponent(3).Actor.CapsuleComponent;
        e.CollisionRestore && (0, SkillBehaviorMisc_1.getEndSkillBehaviorParamList)(i.Skill).push(
        {
            Entity: i.Entity,
            ActionType: e.ActionType,
            CollisionChannel: e.CollisionChannel,
            CollisionResponse: t.GetCollisionResponseToChannel(e.CollisionChannel)
        });
        t.SetCollisionResponseToChannel(e.CollisionChannel, e.CollisionResponse)
    }
    static hZo(e, i)
    {
        var t = PhantomUtil_1.PhantomUtil.GetSummonedEntity(i.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom, e.FollowIndex);
        t && (t = t.Entity.GetComponent(45), e.StopSummonSkill && (0, SkillBehaviorMisc_1.getEndSkillBehaviorParamList)(i.Skill).push(
        {
            Entity: i.Entity,
            ActionType: e.ActionType,
            SummonSkillComponent: t,
            SummonSkillId: e.SummonSkillId
        }), t.BeginSkill(e.SummonSkillId,
        {
            Target: i.SkillComponent.SkillTarget?.Entity,
            Reason: "SkillBehaviorAction.UseSummonSkill"
        }))
    }
    static bst(e, i)
    {
        let t = void 0;
        switch (e.BuffTarget)
        {
            case 0:
                t = i.Entity.GetComponent(193);
                break;
            case 1:
                t = i.SkillComponent.SkillTarget?.Entity?.GetComponent(193)
        }
        var a;
        t && (e.Add ? (a = i.Skill.SkillBehaviorAnimNotifyMessageId || i.Skill.MNc; a = {
            InstigatorId: ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(i.Entity.Id),
            Reason: "从技能行为添加Buff",
            PreMessageId: a
        }, t.AddBuff(Number(e.BuffId), a)) : t.RemoveBuff(Number(e.BuffId), -1, "从技能行为移除Buff"))
    }
    static lZo(e, i)
    {
        i = EntitySystem_1.EntitySystem.GetComponent(i.Entity.Id, 229);
        i?.Valid && "None" !== e.Tag.TagName && (e.Add ? i.AddTag(e.Tag.TagId) : i.RemoveTag(e.Tag.TagId))
    }
    static _Zo(e, i)
    {
        i = EntitySystem_1.EntitySystem.GetComponent(i.Entity.Id, 21);
        i?.Valid && i.TryExitWeakTime()
    }
    static Kpl(e, i)
    {
        var t = EntitySystem_1.EntitySystem.GetComponent(i.Entity.Id, 45);
        t?.Valid && t.PlaySkillMontageWithEndAbility(i.Skill, e.MontageIndex, e.StartSection, e.StartTime)
    }
    static K4_(e, i)
    {
        var t = EntitySystem_1.EntitySystem.GetComponent(i.Entity.Id, 324);
        if (t?.Valid)
        {
            var a = e.UpdateCustomValue.ValueName;
            o = a.Num();
            for (let e = 0; e < o; e++)
            {
                var l = a.Get(e);
                t.UpdateCustomValue(l)
            }
        }
    }
    static LQ_(e, i, t)
    {
        SkillBehaviorAction.X5g.Start(), SkillBehaviorBatchBulletTask_1.SkillBehaviorBatchBulletTask.Create(e, i, t).StartAsync(), SkillBehaviorAction.X5g.Stop()
    }
}
SkillBehaviorAction.V5g = Stats_1.Stat.Create("[SkillBehaviorAction]CalculateLocation");
SkillBehaviorAction.j5g = Stats_1.Stat.Create("[SkillBehaviorAction]CalculateRotation");
SkillBehaviorAction.H5g = Stats_1.Stat.Create("[SkillBehaviorAction]SetLocation"), SkillBehaviorAction.$5g = Stats_1.Stat.Create("[SkillBehaviorAction]SetRotation");
SkillBehaviorAction.W5g = Stats_1.Stat.Create("[SkillBehaviorAction]PlayEffect");
SkillBehaviorAction.K5g = Stats_1.Stat.Create("[SkillBehaviorAction]CreateBullet");
SkillBehaviorAction.Q5g = Stats_1.Stat.Create("[SkillBehaviorAction]Camera");
SkillBehaviorAction.X5g = Stats_1.Stat.Create("[SkillBehaviorAction]BatchCreate"), __decorate([(0, Stats_1.statDecorator)("SkillBehaviorAction.Begin")], SkillBehaviorAction, "Begin", null);
exports.SkillBehaviorAction = SkillBehaviorAction;
//# sourceMappingURL=SkillBehaviorAction.js.map
