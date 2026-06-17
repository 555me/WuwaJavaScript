"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkillBehaviorAction = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Stats_1 = require("../../../../../../../Core/Common/Stats"),
    Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../../../../Core/Utils/Math/MathCommon"),
    Quat_1 = require("../../../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    ObjectUtils_1 = require("../../../../../../../Core/Utils/ObjectUtils"),
    CameraUtility_1 = require("../../../../../../Camera/CameraUtility"),
    TsBaseCharacter_1 = require("../../../../../../Character/TsBaseCharacter"),
    Global_1 = require("../../../../../../Global"),
    GlobalData_1 = require("../../../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    WorldGlobal_1 = require("../../../../../../World/WorldGlobal"),
    SkillBehaviorBatchBulletTask_1 = require("../../../../../Bullet/BulletStaticMethod/SkillBehaviorBatchBulletTask"),
    BulletUtil_1 = require("../../../../../Bullet/BulletUtil"),
    RefCompAirWallController_1 = require("../../../../../SceneItem/RefCompController/RefCompAirWallController"),
    SkillUtils_1 = require("../SkillUtils"),
    SkillBehaviorMisc_1 = require("./SkillBehaviorMisc"),
    tmpVector = Vector_1.Vector.Create(),
    tmpQuat = Quat_1.Quat.Create(),
    tmpRotator = Rotator_1.Rotator.Create();
class SkillBehaviorAction {
    static BeginGroup(e, t) {
        if (t.Entity.GetComponent(3)
            .IsAutonomousProxy)
            for (let i = 0; i < e.Num(); i++) this.Begin(e.Get(i), t)
    }
    static Begin(i, e) {
        SkillUtils_1.SkillUtils.Log(1, 1, e.Entity, "SkillBehaviorAction.Begin", ["技能Id", e.Skill.SkillId], ["技能名",
            e.Skill.SkillName
        ], ["技能行为", i.ActionType]);
        try {
            switch (i.ActionType) {
                case 0:
                    this.tZo(i, e);
                    break;
                case 1:
                    this.bd(i, e);
                    break;
                case 2:
                    this.iZo(i, e);
                    break;
                case 3:
                    this.oZo(i, e);
                    break;
                case 4:
                    this.rZo(i, e);
                    break;
                case 5:
                    this.nZo(i, e);
                    break;
                case 6:
                    this.sZo(i, e);
                    break;
                case 7:
                    this.aZo(i, e);
                    break;
                case 8:
                    this.hZo(i, e);
                    break;
                case 9:
                    this.bst(i, e);
                    break;
                case 10:
                    this.lZo(i, e);
                    break;
                case 11:
                    this._Zo(i, e);
                    break;
                case 12:
                    this.Kpl(i, e);
                    break;
                case 13:
                    this.K4_(i, e);
                    break;
                case 14:
                    this.LQ_(e.Entity, i.CommonConf, e.Skill.SkillId)
            }
        } catch (i) {
            CombatLog_1.CombatLog.ErrorWithStack("Skill", e.Entity, "SkillBehaviorAction.Begin异常", i, ["技能Id", e
                .Skill.SkillId
            ], ["技能名", e.Skill.SkillName])
        }
    }
    static End(t) {
        SkillBehaviorMisc_1.paramMap.get(t)
            ?.forEach(e => {
                SkillUtils_1.SkillUtils.Log(1, 1, e.Entity, "SkillBehaviorAction.End", ["技能Id", t.SkillId], [
                    "技能名", t.SkillName
                ], ["技能行为", e.ActionType]);
                try {
                    switch (e.ActionType) {
                        case 2:
                            e.Entity.GetComponent(23)
                                .RemoveCueByHandle(e.GameplayCue);
                            break;
                        case 6:
                            e.Entity.GetComponent(3)
                                .Actor.KuroSetMovementMode({
                                    Mode: e.MovementMode,
                                    Context: "[SkillBehaviorAction.End]"
                                });
                            break;
                        case 7:
                            e.Entity.GetComponent(3)
                                .Actor.CapsuleComponent.SetCollisionResponseToChannel(e.CollisionChannel, e
                                    .CollisionResponse);
                            break;
                        case 8:
                            e.SummonSkillComponent.EndSkill(e.SummonSkillId, "SkillBehaviorAction.End")
                    }
                } catch (i) {
                    CombatLog_1.CombatLog.ErrorWithStack("Skill", e.Entity, "SkillBehaviorAction.End异常", i, [
                        "技能Id", t.SkillId
                    ], ["技能名", t.SkillName], ["技能行为", e.ActionType])
                }
            }), SkillBehaviorMisc_1.paramMap.delete(t)
    }
    static CalculateLocation(e, t) {
        SkillBehaviorAction.V5g.Start();
        var a = t.Entity.GetComponent(3);
        let l = a.ActorLocation,
            i = a.ActorForward,
            o = Vector_1.Vector.ZeroVectorDouble;
        switch (e.LocationType) {
            case 0:
                if (!FNameUtil_1.FNameUtil.IsNothing(e.BoneName)) {
                    const _ = a.GetSocketTransform(e.BoneName);
                    l = _.GetLocation(), i = _.GetRotation()
                        .GetForwardVectorDouble()
                }
                break;
            case 1:
                if (t.SkillComponent.SkillTarget) {
                    [l, i] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(t.SkillComponent.SkillTarget.Entity
                        .GetComponent(1)
                        .Owner);
                    var r = t.SkillComponent.GetTargetTransform()
                        .GetLocation(),
                        c = (0, SkillBehaviorMisc_1.traceWall)(a, Vector_1.Vector.Create(l), Vector_1.Vector.Create(
                            r), e.DebugTrace);
                    if (c && c[0]) {
                        SkillUtils_1.SkillUtils.Log(0, 1, t.Entity,
                            "SkillBehaviorAction.SetLocation技能目标胶囊体中心和技能目标锁定点之间有阻挡，设置位置失败", ["技能Id", t.Skill
                                .SkillId
                            ], ["技能名", t.Skill.SkillName]);
                        break
                    }
                    l = r
                }
                break;
            case 2:
                c = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(36)
                    .GetCurrentTarget();
                c && ([l, i] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(c.Entity.GetComponent(1)
                    .Owner));
                break;
            case 3:
                [l, i] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(Global_1.Global.BaseCharacter);
                break;
            case 4:
                r = ModelManager_1.ModelManager.CreatureModel.GetEntity(t.Entity.GetComponent(0)
                        .GetSummonerId())
                    ?.Entity?.GetComponent(1);
                [l, i] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(r.Owner);
                break;
            case 5:
                [l, i] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(ModelManager_1.ModelManager.CameraModel
                    .MainModel.FightCamera.GetComponent(4)
                    .CameraActor);
                break;
            case 6:
                c = ControllerHolder_1.ControllerHolder.BlackboardController.GetVectorValueByEntity(t.Entity.Id, e
                    .BlackboardKey);
                l = WorldGlobal_1.WorldGlobal.ToUeVector(c);
                break;
            case 7:
                r = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(t.Entity.Id, e
                    .BlackboardKey), c = EntitySystem_1.EntitySystem.Get(r);
                c?.Valid && ([l, i] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(c.GetComponent(183)
                    .Owner));
                break;
            case 8:
                r = PhantomUtil_1.PhantomUtil.GetSummonedEntity(t.Entity, Protocol_1.Aki.Protocol.Summon.x3s
                    .Proto_ESummonTypeConcomitantCustom, e.FollowIndex);
                if (r?.Valid) {
                    c = r.Entity?.GetComponent(1);
                    if (c)
                        if (FNameUtil_1.FNameUtil.IsNothing(e.BoneName))[l, i] = (0, SkillBehaviorMisc_1
                            .getLocationAndDirection)(c.Owner);
                        else {
                            const _ = c.GetSocketTransform(e.BoneName);
                            l = _.GetLocation(), i = _.GetRotation()
                                .GetForwardVectorDouble()
                        }
                }
        }
        switch (e.LocationForwardType) {
            case 0:
                break;
            case 1:
                i = a.Actor.D_GetActorForwardVector();
                break;
            case 2:
                var s = a.ActorLocation.op_Subtraction(l);
                i.Set(s.X, s.Y, 0);
                break;
            case 3:
                s = l.op_Subtraction(Global_1.Global.CharacterCameraManager.D_GetCameraLocation());
                i.Set(s.X, s.Y, 0);
                break;
            case 4:
                (i = Global_1.Global.BaseCharacter.D_K2_GetActorLocation()
                    .op_Subtraction(l))
                .Set(i.X, i.Y, 0)
        }
        e.BestSpot && 5 === e.Strategy && (S = ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(), v =
            ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(t.Entity), (S = S.indexOf(v)) + 1 > e
            .AngleOffsets.Num() ? SkillUtils_1.SkillUtils.Log(3, 1, t.Entity,
                "SkillBehaviorAction.SetLocation当前施法者所处编队位置大于配置数组", ["技能Id", t.Skill.SkillId], ["技能名", t.Skill
                    .SkillName
                ], ["index", S]) : (v = e.AngleOffsets.Get(S), i = i.RotateAngleAxis(v, Vector_1.Vector
                .UpVectorDouble)));
        var n = Vector_1.Vector.Create(l);
        const _ = new UE.TransformDouble(i.Rotation(), l, Vector_1.Vector.OneVectorDouble);
        var k, S = UE.KismetMathLibrary.Conv_VectorToVectorDouble(e.LocationOffset);
        if (l = _.TransformPositionNoScale(S), e.Restrict) {
            let i = a.ActorLocation;
            switch (e.RestrictType) {
                case 0:
                    i = Global_1.Global.BaseCharacter.D_K2_GetActorLocation();
                    break;
                case 1:
                    break;
                case 2:
                    t.Entity.GetComponent(0)
                        .IsMonster() && (k = a.GetInitLocation(), i.Set(k.X, k.Y, k.Z))
            }
            var v = l.op_Subtraction(i)
                .Size2D();
            v > e.RestrictDistance && (S = e.RestrictDistance / v, MathUtils_1.MathUtils.LerpVector(i, l, S, l))
        }
        let h = Vector_1.Vector.Create(l);
        if (e.BestSpot) {
            if (4 === e.Strategy && (o = Global_1.Global.BaseCharacter.D_K2_GetActorLocation()), !n.Equals(h))
                switch (e.Strategy) {
                    case 5:
                    case 0:
                    case 1:
                        var B = (0, SkillBehaviorMisc_1.traceWall)(a, n, h, e.DebugTrace);
                        if (!B) return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity,
                            "SkillBehaviorAction.SetLocation撞墙停止射线起点和终点位置相同，设置位置失败", ["技能Id", t.Skill
                                .SkillId
                            ], ["技能名", t.Skill.SkillName]), SkillBehaviorAction.V5g.Stop(), o;
                        h = B[1];
                        break;
                    case 2:
                    case 3:
                    case 4: {
                        let i = !1;
                        var u = Vector_1.Vector.Create(),
                            d = Vector_1.Vector.Create();
                        h.Subtraction(n, u);
                        for (const U of SkillBehaviorMisc_1.angles) {
                            u.RotateAngleAxis(U, Vector_1.Vector.UpVectorProxy, d), n.Addition(d, h);
                            var M = (0, SkillBehaviorMisc_1.traceWall)(a, n, h, e.DebugTrace);
                            if (!M) return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity,
                                "SkillBehaviorAction.SetLocation四向查询射线起点和终点位置相同，设置位置失败", ["技能Id", t.Skill
                                    .SkillId
                                ], ["技能名", t.Skill.SkillName]), SkillBehaviorAction.V5g.Stop(), o;
                            if (!M[0]) {
                                i = !0, h = M[1];
                                break
                            }
                        }
                        if (i) break;
                        return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity,
                            "SkillBehaviorAction.SetLocation四个方向都撞墙了，设置位置失败", ["技能Id", t.Skill.SkillId], ["技能名",
                                t.Skill.SkillName
                            ]), SkillBehaviorAction.V5g.Stop(), o
                    }
                } {
                    let i = void 0;
                    if (3 === e.Strategy || 1 === e.Strategy ? 0 !== e.LocationType && (i = Vector_1.Vector.Create(a
                            .ActorLocation)) : 4 === e.Strategy && (i = Vector_1.Vector.Create(Global_1.Global
                            .BaseCharacter.D_K2_GetActorLocation())), i) {
                        var v = Vector_1.Vector.Create(h),
                            m = (0, SkillBehaviorMisc_1.traceWall)(a, i, v, e.DebugTrace);
                        if (!m) return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity,
                            "SkillBehaviorAction.SetLocation检测空气墙射线起点和终点位置相同，设置位置失败", ["技能Id", t.Skill
                                .SkillId
                            ], ["技能名", t.Skill.SkillName]), SkillBehaviorAction.V5g.Stop(), o;
                        var b = m[0];
                        if (b) {
                            var A = b.GetHitCount();
                            for (let i = 0; i < A; i++) {
                                var C = b.Actors.Get(i);
                                if (ObjectUtils_1.ObjectUtils.IsValid(C))
                                    if (-1 !== C.Tags.FindIndex(RefCompAirWallController_1.AIR_WALL)) {
                                        SkillUtils_1.SkillUtils.Log(0, 1, t.Entity,
                                            "SkillBehaviorAction.SetLocation检测到空气墙", ["技能Id", t.Skill.SkillId],
                                            ["技能名", t.Skill.SkillName]), h = m[1];
                                        break
                                    }
                            }
                        }
                    }
                }
            if (e.OnGround) {
                S = (0, SkillBehaviorMisc_1.traceGroundWithGravity)(a, h, e.DebugTrace);
                if (!S[0]) return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity,
                    "SkillBehaviorAction.SetLocation贴地没有找到合法的落脚点，设置位置失败", ["技能Id", t.Skill.SkillId], ["技能名",
                        t.Skill.SkillName
                    ]), SkillBehaviorAction.V5g.Stop(), o;
                (h = S[1])
                .Z += e.GroundOffset
            }
        }
        l = h.ToUeVector();
        v = e.Navigation;
        if (0 < v) {
            var S = t.Entity.GetComponent(192),
                p = Vector_1.Vector.Create();
            if (S.GravityUp.Multiply(v, p), !UE.NavigationSystemV1.D_K2_ProjectPointToNavigation(GlobalData_1
                    .GlobalData.World, l, void 0, void 0, void 0, p.ToUeVector(), v)) {
                S = (0, puerts_1.$ref)(void 0);
                if (!UE.NavigationSystemV1.D_K2_GetRandomLocationInNavigableRadius(GlobalData_1.GlobalData.World, l,
                        S, v)) return SkillUtils_1.SkillUtils.Log(0, 1, t.Entity,
                    "SkillBehaviorAction.SetLocation没有找到合法的导航网格落点，设置位置失败", ["技能Id", t.Skill.SkillId], [
                        "技能名", t.Skill.SkillName
                    ]), SkillBehaviorAction.V5g.Stop(), o;
                l = (0, puerts_1.$unref)(S)
            }
        }
        return SkillBehaviorAction.V5g.Stop(), l
    }
    static tZo(i, e) {
        SkillBehaviorAction.H5g.Start();
        var t, i = SkillBehaviorAction.CalculateLocation(i, e);
        i.Equals(Vector_1.Vector.ZeroVectorDouble, MathCommon_1.MathCommon.KindaSmallNumber) || (t = e.Entity
                .GetComponent(3), SkillUtils_1.SkillUtils.Log(0, 1, e.Entity, "SkillBehaviorAction.SetLocation最终点",
                    ["位置", i.ToString()]), t.SetActorLocation(i, SkillBehaviorMisc_1.CONTEXT + ".Final", !1)),
            SkillBehaviorAction.H5g.Stop()
    }
    static CalculateRotation(i, e) {
        SkillBehaviorAction.j5g.Start();
        let t = void 0,
            a = void 0,
            l = void 0;
        switch (i.RotationType) {
            case 0:
                a = e.SkillComponent.SkillTarget;
                break;
            case 1:
                a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                break;
            case 2:
                var o = e.Entity.GetComponent(0);
                a = ModelManager_1.ModelManager.CreatureModel.GetEntity(o.GetSummonerId());
                break;
            case 3:
                (t = tmpVector)
                .FromUeVector(ModelManager_1.ModelManager.CameraModel.MainModel.FightCamera.GetComponent(4)
                    .CameraActor.D_K2_GetActorLocation());
                break;
            case 4:
                e.SkillComponent.SkillTarget === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity ? (t =
                        tmpVector)
                    .FromUeVector(ModelManager_1.ModelManager.CameraModel.MainModel.FightCamera.GetComponent(4)
                        .CameraActor.D_K2_GetActorLocation()) : a = e.SkillComponent.SkillTarget;
                break;
            case 5:
                break;
            case 6: {
                const r = e.Entity.GetComponent(3);
                if (!r.IsAutonomousProxy) break;
                l = r.InputDirectProxy;
                break
            }
            default:
                a = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(e.Entity)
        }
        a && a.Entity !== e.Entity && (t = a.Entity.GetComponent(1)
            .ActorLocationProxy);
        const r = e.Entity.GetComponent(3);
        return t ? (t.Subtraction(r.ActorLocationProxy, tmpVector), MathUtils_1.MathUtils.LookRotationUpFirst(
                tmpVector, r.MoveComp.GravityUp, tmpQuat)) : l ? MathUtils_1.MathUtils.LookRotationUpFirst(l, r
                .MoveComp.GravityUp, tmpQuat) : tmpQuat.DeepCopy(r.ActorQuatProxy), 0 !== i.DirectionOffset && (
                tmpRotator.Set(0, i.DirectionOffset, 0), tmpQuat.Multiply(tmpRotator.Quaternion(), tmpQuat)),
            tmpQuat.Rotator(tmpRotator), SkillBehaviorAction.j5g.Stop(), tmpRotator.ToUeRotator()
    }
    static bd(i, e) {
        SkillBehaviorAction.$5g.Start();
        var t = e.Entity.GetComponent(3),
            i = SkillBehaviorAction.CalculateRotation(i, e);
        SkillUtils_1.SkillUtils.Log(0, 1, e.Entity, "SkillBehaviorAction.SetRotation", ["朝向", i]), t
            .SetActorRotation(i, "SkillBehaviorAction.SetDirection"), SkillBehaviorAction.$5g.Stop()
    }
    static iZo(e, t) {
        SkillBehaviorAction.W5g.Start();
        var a = t.Entity.GetComponent(23);
        for (let i = 0; i < e.Cues.Num(); i++) {
            var l = e.Cues.Get(i),
                o = a.AddCue(Number(l.CueId), {
                    Sync: !0
                });
            l.Stop && (0, SkillBehaviorMisc_1.getEndSkillBehaviorParamList)(t.Skill)
                .push({
                    Entity: t.Entity,
                    ActionType: e.ActionType,
                    GameplayCue: o
                })
        }
        SkillBehaviorAction.W5g.Stop()
    }
    static oZo(e, t) {
        SkillBehaviorAction.K5g.Start();
        for (let i = 0; i < e.Bullets.Num(); i++) {
            var a, l = e.Bullets.Get(i);
            for (let i = 0; i < l.bulletCount; i++) {
                let i = -1;
                t.Skill.SkillBehaviorAnimNotifyMessageId ? (a = t.Entity.GetComponent(3)
                        .Actor) instanceof TsBaseCharacter_1.default && (i = BulletUtil_1.BulletUtil
                        .CreateBulletFromAN(a, l.bulletRowName, t.Entity.GetComponent(3)
                            .ActorTransform, t.Skill.SkillId, !0, t.Skill.SkillBehaviorAnimNotifyMessageId, t.Skill
                            .ExtraTargetLocation)) : i = ControllerHolder_1.ControllerHolder.BulletController
                    .CreateBulletCustomTarget(t.Entity, l.bulletRowName, t.Entity.GetComponent(3)
                        .ActorTransform, {
                            SkillId: t.Skill.SkillId,
                            SkillContextId: t.Skill.MNc,
                            SyncType: 1,
                            BattleContext: t.Skill.BattleContext,
                            InitTargetLocation: t.Skill.ExtraTargetLocation
                        }, t.Skill.MNc)
                    .Id, l.BlackboardKey && ControllerHolder_1.ControllerHolder.BlackboardController
                    .SetIntValueByEntity(t.Entity.Id, l.BlackboardKey, i)
            }
        }
        SkillBehaviorAction.K5g.Stop()
    }
    static rZo(i, e) {
        SkillBehaviorAction.Q5g.Start();
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.Entity.Id);
        CameraUtility_1.CameraUtility.CheckApplyCameraModifyCondition(e, i.CameraModifierSettings, i
                .CameraEffectiveClientType, i.CameraModifierConditions) && ControllerHolder_1.ControllerHolder
            .CameraController.MainModel.FightCamera.LogicComponent.ApplyCameraModify(i.Tag, i.Duration, i
                .BlendInTime, i.BlendOutTime, i.CameraModifierSettings, void 0, i.BreakBlendOutTime, i.BlendInCurve,
                i.BlendOutCurve, void 0, i.CameraAttachSocket.toString()), SkillBehaviorAction.Q5g.Stop()
    }
    static nZo(i, e) {
        SkillBehaviorAction.Q5g.Start(), ControllerHolder_1.ControllerHolder.CameraController.MainModel
            .SequenceCamera.PlayerComponent.PlayCameraSequence(i.CameraSequenceSettings, i.ResetLockOnCamera, i
                .AdditiveRotation, e.Entity.GetComponent(3)
                .Actor, i.CameraAttachSocket, i.CameraDetectSocket, i.ExtraSphereLocation, i
                .ExtraDetectSphereRadius, i.IsShowExtraSphere, void 0, void 0, void 0, void 0, void 0, void 0, e
                .Entity.Id, e.Skill.SkillId), SkillBehaviorAction.Q5g.Stop()
    }
    static sZo(i, e) {
        e.Entity.GetComponent(3)
            .Actor.KuroSetMovementMode({
                Mode: i.BeginMovementMode,
                Context: "[SkillBehaviorAction.SetMovementMode]"
            }), (0, SkillBehaviorMisc_1.getEndSkillBehaviorParamList)(e.Skill)
            .push({
                Entity: e.Entity,
                ActionType: i.ActionType,
                MovementMode: i.EndMovementMode
            })
    }
    static aZo(i, e) {
        var t = e.Entity.GetComponent(3)
            .Actor.CapsuleComponent;
        i.CollisionRestore && (0, SkillBehaviorMisc_1.getEndSkillBehaviorParamList)(e.Skill)
            .push({
                Entity: e.Entity,
                ActionType: i.ActionType,
                CollisionChannel: i.CollisionChannel,
                CollisionResponse: t.GetCollisionResponseToChannel(i.CollisionChannel)
            }), t.SetCollisionResponseToChannel(i.CollisionChannel, i.CollisionResponse)
    }
    static hZo(i, e) {
        var t = PhantomUtil_1.PhantomUtil.GetSummonedEntity(e.Entity, Protocol_1.Aki.Protocol.Summon.x3s
            .Proto_ESummonTypeConcomitantCustom, i.FollowIndex);
        t && (t = t.Entity.GetComponent(44), i.StopSummonSkill && (0, SkillBehaviorMisc_1
                .getEndSkillBehaviorParamList)(e.Skill)
            .push({
                Entity: e.Entity,
                ActionType: i.ActionType,
                SummonSkillComponent: t,
                SummonSkillId: i.SummonSkillId
            }), t.BeginSkill(i.SummonSkillId, {
                Target: e.SkillComponent.SkillTarget?.Entity,
                Reason: "SkillBehaviorAction.UseSummonSkill"
            }))
    }
    static bst(i, e) {
        let t = void 0;
        switch (i.BuffTarget) {
            case 0:
                t = e.Entity.GetComponent(188);
                break;
            case 1:
                t = e.SkillComponent.SkillTarget?.Entity?.GetComponent(188)
        }
        var a;
        t && (i.Add ? (a = e.Skill.SkillBehaviorAnimNotifyMessageId || e.Skill.MNc, a = {
            InstigatorId: ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(e.Entity.Id),
            Reason: "从技能行为添加Buff",
            PreMessageId: a
        }, t.AddBuff(Number(i.BuffId), a)) : t.RemoveBuff(Number(i.BuffId), -1, "从技能行为移除Buff"))
    }
    static lZo(i, e) {
        e = EntitySystem_1.EntitySystem.GetComponent(e.Entity.Id, 221);
        e?.Valid && "None" !== i.Tag.TagName && (i.Add ? e.AddTag(i.Tag.TagId) : e.RemoveTag(i.Tag.TagId))
    }
    static _Zo(i, e) {
        e = EntitySystem_1.EntitySystem.GetComponent(e.Entity.Id, 21);
        e?.Valid && e.TryExitWeakTime()
    }
    static Kpl(i, e) {
        var t = EntitySystem_1.EntitySystem.GetComponent(e.Entity.Id, 44);
        t?.Valid && t.PlaySkillMontageWithEndAbility(e.Skill, i.MontageIndex, i.StartSection, i.StartTime)
    }
    static K4_(i, e) {
        var t = EntitySystem_1.EntitySystem.GetComponent(e.Entity.Id, 315);
        if (t?.Valid) {
            var a = i.UpdateCustomValue.ValueName,
                l = a.Num();
            for (let i = 0; i < l; i++) {
                var o = a.Get(i);
                t.UpdateCustomValue(o)
            }
        }
    }
    static LQ_(i, e, t) {
        SkillBehaviorAction.X5g.Start(), SkillBehaviorBatchBulletTask_1.SkillBehaviorBatchBulletTask.Create(i, e, t)
            .StartAsync(), SkillBehaviorAction.X5g.Stop()
    }
}(exports.SkillBehaviorAction = SkillBehaviorAction)
.V5g = Stats_1.Stat.Create("[SkillBehaviorAction]CalculateLocation"), SkillBehaviorAction.j5g = Stats_1.Stat.Create(
    "[SkillBehaviorAction]CalculateRotation"), SkillBehaviorAction.H5g = Stats_1.Stat.Create(
    "[SkillBehaviorAction]SetLocation"), SkillBehaviorAction.$5g = Stats_1.Stat.Create(
    "[SkillBehaviorAction]SetRotation"), SkillBehaviorAction.W5g = Stats_1.Stat.Create(
    "[SkillBehaviorAction]PlayEffect"), SkillBehaviorAction.K5g = Stats_1.Stat.Create(
    "[SkillBehaviorAction]CreateBullet"), SkillBehaviorAction.Q5g = Stats_1.Stat.Create(
    "[SkillBehaviorAction]Camera"), SkillBehaviorAction.X5g = Stats_1.Stat.Create(
    "[SkillBehaviorAction]BatchCreate");
//# sourceMappingURL=SkillBehaviorAction.js.map
