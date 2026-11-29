"use strict";
var BaseLockOnComponent_1;
__decorate = this && this.__decorate || function (t, e, i, s)
{
    var o;
    r = arguments.length;
    n = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(o = t[h]) && (n = (r < 3 ? o(n) : 3 < r ? o(e, i, n) : o(e, i)) || n);
    return 3 < r && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseLockOnComponent = exports.CustomizedLockedQueue = exports.LockOnInfo = exports.ShowTargetInfo = exports.lockOnEnhancedTags = void 0;
const Stats_1 = require("../../../../../../Core/Common/Stats");
Time_1 = require("../../../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
Quat_1 = require("../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
CameraController_1 = require("../../../../../Camera/CameraController");
CameraModel_1 = require("../../../../../Camera/CameraModel");
CameraUtility_1 = require("../../../../../Camera/CameraUtility");
TsBaseCharacter_1 = require("../../../../../Character/TsBaseCharacter");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../../../../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../../../../GameSettings/GameSettingsManager");
Global_1 = require("../../../../../Global");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CombatLog_1 = require("../../../../../Utils/CombatLog");
CampUtils_1 = require("../../Blueprint/Utils/CampUtils");
SkillUtils_1 = require("../Skill/SkillUtils");
LockOnDebug_1 = require("./LockOnDebug");
LockOnUtils_1 = require("./LockOnUtils");
DELAY_TIME = 1e3;
CHECK_COUNT = 3;
RESET_FOCUS_TIME = .6;
RESET_TARGETS_ISLOCK_TIME = 1e4;
DEFAULT_LOCKON_CONFIG_ID = 0;
exports.lockOnEnhancedTags = [-336338240, -164894127];
class ShowTargetInfo
{
    constructor()
    {
        this.ShowTarget = void 0;
        this.SocketName = "";
        this.LastSetTime = -0
    }
}
exports.ShowTargetInfo = ShowTargetInfo;
class LockOnInfo
{
    constructor(t; e = "")
    {
        this.EntityHandle = void 0;
        this.SocketName = "";
        this.EntityHandle = t;
        this.SocketName = e
    }
    Copy(t)
    {
        this.EntityHandle = t.EntityHandle;
        this.SocketName = t.SocketName
    }
    Equal(t)
    {
        return this.EntityHandle?.Id === t.EntityHandle?.Id && this.SocketName === t.SocketName
    }
    Different(t)
    {
        return this.EntityHandle !== t.EntityHandle || this.SocketName !== t.SocketName && !!t.SocketName && !!this.SocketName
    }
}
exports.LockOnInfo = LockOnInfo;
class CustomizedLockedQueue
{
    constructor()
    {
        this.YYo = []
    }
    Has(e)
    {
        return !!e && this.YYo.some(t => t.Equal(e))
    }
    Push(t)
    {
        t && !this.Has(t) && this.YYo.push(t)
    }
    Pop()
    {
        return this.YYo.shift()
    }
    Clear()
    {
        this.YYo.length = 0
    }
}
exports.CustomizedLockedQueue = CustomizedLockedQueue;
let BaseLockOnComponent = BaseLockOnComponent_1 = class BaseLockOnComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Hfa = Stats_1.Stat.Create("BaseLockOnComponent.DetectAlternativeTargets.Total");
        this.jfa = Stats_1.Stat.Create("BaseLockOnComponent.DetectAlternativeTargets.CheckBase");
        this.Wfa = Stats_1.Stat.Create("BaseLockOnComponent.DetectAlternativeTargets.CheckDistance");
        this.Qfa = Stats_1.Stat.Create("BaseLockOnComponent.DetectAlternativeTargets.FinalSetting");
        this.Kfa = Stats_1.Stat.Create("BaseLockOnComponent.CannotBeDetected");
        this.Xfa = Stats_1.Stat.Create("BaseLockOnComponent.IsBlock");
        this.Yfa = Stats_1.Stat.Create("BaseLockOnComponent.IsBlock.RayEndLocation");
        this.Jfa = Stats_1.Stat.Create("BaseLockOnComponent.IsBlock.TraceDetectBlock");
        this.zfa = Stats_1.Stat.Create("BaseLockOnComponent.FindTheBest");
        this.Zfa = Stats_1.Stat.Create("BaseLockOnComponent.FindTheBest.Direction");
        this.eva = Stats_1.Stat.Create("BaseLockOnComponent.FindTheBest.Calculation");
        this.tva = Stats_1.Stat.Create("BaseLockOnComponent.GetSkillBoneLocation");
        this.ISa = Stats_1.Stat.Create("BaseLockOnComponent.StatLockOnDebugTick");
        this.dBf = void 0;
        this.CreatureComp = void 0;
        this.GXr = void 0;
        this.s3u = void 0;
        this.a3u = void 0;
        this.ShowTargetInternal = void 0;
        this.ShowTargetSocketInternal = "";
        this.RestoreIgnoreTarget = void 0;
        this.IgnoreInfos = [];
        this.OldInfoAtRemoveDisableHardLockTag = void 0;
        this.ShowTargetSetTime = 0;
        this.LastSkillTargetSetTime = 0;
        this.TagComponent = void 0;
        this.SoftLockConfig = void 0;
        this.CurSoftLockConfig = void 0;
        this.HardLockConfig = void 0;
        this.WXr = void 0;
        this.IsLookAt = !1;
        this.TmpVector1 = Vector_1.Vector.Create();
        this.TmpVector2 = Vector_1.Vector.Create();
        this.TmpRotator = Rotator_1.Rotator.Create();
        this.InverseQuat = Quat_1.Quat.Create();
        this.TmpVector2D = Vector2D_1.Vector2D.Create();
        this.RayBeginLocation = Vector_1.Vector.Create();
        this.RayEndLocation = Vector_1.Vector.Create();
        this.CheckCount = 0;
        this.YXr = 0;
        this.JXr = !1;
        this.TimeElapsedSinceLastLock = 0;
        this.ZXr = t =>
        {
            this.GXr?.EntityHandle?.Id === t && this.OnTargetDeadOrRemoved()
        };
        this.zpe = (t, e) =>
        {
            this.GXr?.EntityHandle === e && this.OnTargetDeadOrRemoved()
        };
        this.eTa = new Set;
        this.InputDirect = Vector_1.Vector.Create();
        this.HasChangeInput = !1
    }
    get ActorLocationProxy()
    {
        return this.s3u || this.dBf.ActorLocationProxy
    }
    get l3u()
    {
        return this.a3u || this.dBf.ActorForwardProxy
    }
    get GetCurrentInfo()
    {
        return this.GXr
    }
    get SVarHardLockedQueue()
    {
        return BaseLockOnComponent_1.mBf
    }
    SetCurrentInfo(t)
    {
        t?.EntityHandle?.Valid && (this.LastSkillTargetSetTime = Time_1.Time.NowSeconds);
        var e = this.GXr;
        this.GXr = t, e?.EntityHandle === t?.EntityHandle && e?.SocketName === t?.SocketName || (e && e.EntityHandle && EventSystem_1.EventSystem.HasWithTarget(e.EntityHandle, EventDefine_1.EEventName.RemoveEntity; this.zpe) && EventSystem_1.EventSystem.RemoveWithTarget(e.EntityHandle, EventDefine_1.EEventName.RemoveEntity; this.zpe); this.GXr && this.GXr.EntityHandle && !EventSystem_1.EventSystem.HasWithTarget(this.GXr.EntityHandle, EventDefine_1.EEventName.RemoveEntity; this.zpe) && EventSystem_1.EventSystem.AddWithTarget(this.GXr.EntityHandle, EventDefine_1.EEventName.RemoveEntity; this.zpe), CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "BaseLockOnComponent.SetCurrentInfo", ["Target", t?.EntityHandle?.Id], ["TargetSocket", t?.SocketName]))
    }
    GetCurrentTarget()
    {
        return this.GXr?.EntityHandle
    }
    GetCurrentTargetSocketName()
    {
        return this.GXr?.SocketName ?? ""
    }
    GetTargetInfo()
    {
        return this.WXr.ShowTarget = this.ShowTarget;
        this.WXr.SocketName = this.ShowTargetSocket;
        this.WXr.LastSetTime = this.ShowTargetSetTime;
        this.WXr
    }
    get ShowTarget()
    {
        return this.ShowTargetInternal
    }
    get ShowTargetSocket()
    {
        return this.ShowTargetSocketInternal
    }
    OnTargetDeadOrRemoved()
    {
        this.SetCurrentInfo(void 0);
        this.SetShowTarget(void 0)
    }
    GetEntitiesToCheck(t)
    {
        return this.eTa.clear(), BaseLockOnComponent_1.EnhancedEntityIds.forEach(t =>
        {
            var e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(t);
            e ? this.eTa.add(e) : BaseLockOnComponent_1.EnhancedEntityIds.delete(t)
        }), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(this.ActorLocationProxy, t, 511; this.eTa, !1);
        this.eTa
    }
    OnInitData()
    {
        return this.WXr = new ShowTargetInfo, !0
    }
    OnStart()
    {
        return this.dBf = this.Entity.GetComponent(1);
        this.TagComponent = this.Entity.GetComponent(229), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead; this.ZXr), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead; this.ZXr);
        this.SetCurrentInfo(void 0), !0
    }
    SetLockOnConfig(t, e)
    {
        0 !== t && (this.SoftLockConfig = ConfigManager_1.ConfigManager.WorldConfig.GetLockOnConfig(t)), 0 !== e && (this.HardLockConfig = ConfigManager_1.ConfigManager.WorldConfig.GetLockOnConfig(e))
    }
    OnTick(t)
    {
        this.ISa.Start(), LockOnDebug_1.LockOnDebug.Tick(this.Entity);
        this.ISa.Stop()
    }
    Check(t)
    {
        LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(this.GXr?.EntityHandle) ? (this.IsHardLock || this.IsLookAt) && (this.YXr += t; this.YXr < DELAY_TIME || (this.YXr = 0; t = Global_1.Global.CharacterCameraManager.D_K2_GetActorLocation(); this.IsBlock(this.GXr, t) ? (this.CheckCount++; this.CheckCount >= CHECK_COUNT && (this.ClearLockOnTarget(); this.CheckCount = 0)) : this.CheckCount = 0)) : this.ClearLockOnTarget()
    }
    ClearLockOnTarget()
    {
        this.SetCurrentInfo(void 0);
        this.SetShowTarget(void 0)
    }
    UpdateTargetsIsLock(t)
    {
        this.IsHardLock && (this.TimeElapsedSinceLastLock += t; this.TimeElapsedSinceLastLock < RESET_TARGETS_ISLOCK_TIME || (this.TimeElapsedSinceLastLock = 0, BaseLockOnComponent_1.mBf.Clear(), BaseLockOnComponent_1.mBf.Push(this.GXr)))
    }
    _3u(t)
    {
        "" !== t && (t = (t = ControllerHolder_1.ControllerHolder.BlackboardController.GetEntityIdByEntity(this.Entity.Id, t)) && EntitySystem_1.EntitySystem.GetComponent(t, 1)) && (this.s3u = t.ActorLocationProxy; this.a3u = t.ActorForwardProxy)
    }
    Emn()
    {
        this.s3u && (this.s3u = void 0; this.a3u = void 0)
    }
    DetectSoftLockTarget(
    {
        LockOnConfigId: e = DEFAULT_LOCKON_CONFIG_ID,
        SkillTargetPriority: i = 8,
        ShowTarget: s = !1,
        GlobalTarget: o = !1,
        BlackboardKey: r = "",
        SkillTargetRemainTime: n = 0
    }; t = !0)
    {
        if (o) o = (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity)?.GetComponent(36);
        this.SetCurrentInfo(o?.GXr);
        else if (!this.IsHardLock && !this.IsLookAt)
        {
            if (this._3u(r), t)
            {
                let t = this.SoftLockConfig;
                DEFAULT_LOCKON_CONFIG_ID !== e && (t = ConfigManager_1.ConfigManager.WorldConfig.GetLockOnConfig(e)), (this.CurSoftLockConfig = t) && (o = this.DetectAlternativeTargets(t, !1); r = this.FindTheBest(this.GetVipList(o, !1), i, !1, t.ToleranceAngle, n); this.SetAndShowTarget(r, s))
            }
            else this.GXr || this.DetectSoftLockTarget(
            {});
            this.Emn()
        }
    }
    SetAndShowTarget(t, e)
    {}
    SetShowTarget(t; e = 0, i)
    {
        return !1
    }
    FindTheBest(t, e, i, s, o)
    {
        if (this.zfa.Start(); this.Zfa.Start(); 8 === e) switch (GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.SkillLockEnemyMode))
        {
            case 0:
                e = 0;
                break;
            case 1:
                e = 4;
                break;
            case 2:
                e = 3
        }
        let r = void 0;
        n = !1;
        switch (e)
        {
            case 0:
            case 5:
                n = !this.HasChangeInput && !this.s3u;
                this.HasChangeInput = !1;
                r = this.InputDirect.IsNearlyZero() ? this.E$r() : this.InputDirect;
                break;
            case 1:
            case 7:
                r = this.l3u;
                break;
            case 2:
                r = this.E$r();
                n = !0, 0 < o && o < Time_1.Time.NowSeconds - this.LastSkillTargetSetTime && (n = !1);
                break;
            case 3:
                break;
            case 4:
            case 6:
                r = this.E$r()
        }
        this.Zfa.Stop();
        var h = [5, 7, 6].includes(e);
        a = CommonParamById_1.configCommonParamById.GetIntConfig("LockOnOffset");
        let c = void 0;
        _ = Number.MAX_VALUE;
        l = void 0;
        C = Number.MAX_VALUE;
        for (const k of t)
        {
            switch (this.eva.Start(); this.S$r(k, i, n))
            {
                case 0:
                    this.eva.Stop();
                    continue;
                case 1:
                    break;
                case 2:
                    return LockOnDebug_1.LockOnDebug.SetDebugString(k, 0, 0; this.InputDirect, r);
                    this.eva.Stop();
                    this.zfa.Stop(), k
            }
            this.GetSkillBoneLocation(k.EntityHandle, k.SocketName; this.TmpVector1);
            var u = this.ActorLocationProxy;
            m = Vector_1.Vector.Dist(u; this.TmpVector1);
            let t = 0;
            r && (this.TmpVector2.DeepCopy(r); this.TmpVector2.Normalize(); this.TmpVector2.Multiply(h ? 0 : a; this.TmpVector2), u.Subtraction(this.TmpVector2; this.TmpVector2); this.TmpVector1.Subtraction(this.TmpVector2; this.TmpVector1); t = this.y$r(r; this.TmpVector1)), t < s ? (!c || m < _) && (c = k; _ = m) : h || (!l || m < C) && (l = k; C = m), LockOnDebug_1.LockOnDebug.SetDebugString(k, t, m; this.InputDirect, r);
            this.eva.Stop()
        }
        return this.zfa.Stop(), c || l
    }
    S$r(e, t, i)
    {
        return t && BaseLockOnComponent_1.mBf.Has(e) || this.IgnoreInfos.some(t => !t.Different(e)) ? 0 : i && LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(this.GXr?.EntityHandle) && this.GXr?.Equal(e) ? 2 : 1
    }
    E$r()
    {
        var t = Vector_1.Vector.Create();
        return CameraController_1.CameraController.MainModel.CameraRotator.Quaternion().RotateVector(Vector_1.Vector.ForwardVectorProxy, t), t
    }
    y$r(t, e; i = !1)
    {
        return Math.acos(i ? t.DotProduct(e) / Math.sqrt(t.SizeSquared() * e.SizeSquared()) : t.CosineAngle2D(e)) * MathUtils_1.MathUtils.RadToDeg
    }
    ResetFocus()
    {
        CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.IsDisableResetFocus || !ModelManager_1.ModelManager.CameraModel.MainModel.IsEnableResetFocus || this.IsLookAt || this.IsHardLock || (CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.ResetCameraInput(), CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.PlayCameraEulerRotatorWithCurve(CameraUtility_1.CameraUtility.GetCameraDefaultFocusRotator(), RESET_FOCUS_TIME))
    }
    ResetPitch(t = RESET_FOCUS_TIME; e = void 0; i = !0; s = 0; o = CameraModel_1.MAIN_CAMERA)
    {
        var r, n;
        o = ModelManager_1.ModelManager.CameraModel?.GetSeparateCameraModel(o);
        o && (r = CommonParamById_1.configCommonParamById.GetFloatConfig("InitialCameraPitch"); n = this.TmpRotator, CameraUtility_1.CameraUtility.SetPitchInGravity(o.FightCamera.LogicComponent.CameraRotation, r, n), o.FightCamera.LogicComponent.ResetCameraInput(), o.FightCamera.LogicComponent.PlayCameraEulerRotatorWithCurve(n, t, e, i, s))
    }
    GetSkillBoneLocation(t, e, i)
    {
        this.tva.Start(), t && t.Entity && (t = SkillUtils_1.SkillUtils.GetTargetSocketTransform(t.Entity, e, 0, "索敌", 2)) ? i.FromUeVector(t.GetLocation()) : i.Reset();
        this.tva.Stop()
    }
    LockOnSpecifyTarget(t; e = "")
    {
        var i;
        this.IsHardLock || this.IsLookAt || (t && LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(t) ? ((i = new LockOnInfo).EntityHandle = t; i.SocketName = e; this.SetCurrentInfo(i); this.SetShowTarget(t, e)) : (this.SetCurrentInfo(void 0); this.SetShowTarget(void 0)))
    }
    IsBlock(t, e)
    {
        this.Xfa.Start();
        this.RayBeginLocation.FromUeVector(e);
        e = t.EntityHandle.Entity.GetComponent(1), t.SocketName ? this.GetSkillBoneLocation(t.EntityHandle, t.SocketName; this.RayEndLocation) : (this.Yfa.Start(); this.RayEndLocation.DeepCopy(e.ActorLocationProxy), (t = t.EntityHandle.Entity.GetComponent(0)?.GetFightInterConfig()?.LockOffset) && (t = Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0); this.RayEndLocation.Addition(t; this.RayEndLocation)); this.Yfa.Stop());
        this.Jfa.Start();
        t = LockOnUtils_1.LockOnUtils.TraceDetectBlock(this.dBf.Owner; this.RayBeginLocation; this.RayEndLocation, e.Owner; this.JXr; this.TagComponent);
        return this.Jfa.Stop();
        this.Xfa.Stop(), t
    }
    GetSelfCamp()
    {
        return this.dBf.Owner?.Camp ?? -1
    }
    DetectAlternativeTargets(e, t)
    {
        this.Hfa.Start(), LockOnDebug_1.LockOnDebug.Clear();
        var i = [];
        s = Global_1.Global.CharacterCameraManager.D_K2_GetActorLocation();
        for (const u of this.GetEntitiesToCheck(Math.max(e.Distance, e.SectorRadius)))
            if (this.jfa.Start(), LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(u))
                if (u.Id === this.Entity.Id) this.jfa.Stop();
                else
                {
                    var o = u.Entity.GetComponent(0)?.GetEntityType();
                    r = ControllerHolder_1.ControllerHolder.CharacterController.GetActor(u);
                    if (r?.IsValid())
                    {
                        var n = u.Entity.GetComponent(135)?.LockControl;
                        if (!n || n.EnableCondition && ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(n.EnableCondition, r) || !n.DisableCondition || !ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(n.DisableCondition, r))
                        {
                            var h;
                            n = r;
                            r = r instanceof TsBaseCharacter_1.default;
                            if (h = SkillUtils_1.SkillUtils.IsTsActor(u))
                            {
                                if (!n || !r)
                                {
                                    this.jfa.Stop();
                                    continue
                                }
                                r = this.GetSelfCamp();
                                if (r < 0)
                                {
                                    this.jfa.Stop();
                                    continue
                                }
                                if (2 !== CampUtils_1.CampUtils.GetCampRelationship(n.Camp, r))
                                {
                                    this.jfa.Stop();
                                    continue
                                }
                            }
                            else
                            {
                                if (t)
                                {
                                    this.jfa.Stop();
                                    continue
                                }
                                if (o !== Protocol_1.Aki.Protocol.kks.Proto_SceneItem)
                                {
                                    this.jfa.Stop();
                                    continue
                                }
                                n = u.Entity.GetComponent(135)?.LockRange;
                                if (!n || n <= 0)
                                {
                                    this.jfa.Stop();
                                    continue
                                }
                                r = u.Entity.GetComponent(1);
                                if (n < Vector_1.Vector.Dist2D(r.ActorLocationProxy; this.ActorLocationProxy))
                                {
                                    this.jfa.Stop();
                                    continue
                                }
                            }
                            if (t ? this.IsEntityContainsDisableHardLockTag(u) : this.IsEntityContainsDisableSoftLockTag(u)) this.jfa.Stop();
                            else if (this.IsEntityDetectableByMe(u))
                            {
                                this.jfa.Stop();
                                this.Wfa.Start();
                                o = u.Entity.GetComponent(3);
                                if (0 < (o?.LockOnParts?.size ?? 0))
                                {
                                    let t = !1;
                                    var n = o.LockOnParts.values();
                                    a = this.TmpVector1;
                                    for (const m of n)
                                        if (this.GetSkillBoneLocation(u, m.BoneNameString, a), !(t = this.CannotBeDetected(e, u, a))) break;
                                    if (t)
                                    {
                                        this.Wfa.Stop();
                                        continue
                                    }
                                }
                                else if (this.CannotBeDetected(e, u, u.Entity.GetComponent(1).ActorLocationProxy))
                                {
                                    this.Wfa.Stop();
                                    continue
                                }
                                if (this.Wfa.Stop(); this.Qfa.Start(), h)
                                {
                                    r = u.Entity.GetComponent(3);
                                    if (r?.LockOnParts.size)
                                    {
                                        var c;
                                        _ = u.Entity.GetComponent(78);
                                        l = u.Entity.GetComponent(46);
                                        for ([, c] of r.LockOnParts)
                                            if ((t ? c.HardLockValid : c.SoftLockValid) && (!l || !l.IgnoreSocketName.has(c.BoneNameString)))
                                            {
                                                if (_ && c.EnablePartName)
                                                {
                                                    var C = _.PartMapByBone.get(c.EnablePartName);
                                                    if (C && !C.Active) continue
                                                }
                                                C = new LockOnInfo;
                                                C.EntityHandle = u;
                                                C.SocketName = c.BoneNameString;
                                                this.IsBlock(C, s) || (LockOnDebug_1.LockOnDebug.Push(C), i.push(C))
                                            }
                                    }
                                    else
                                    {
                                        o = new LockOnInfo;
                                        if (o.EntityHandle = u; this.IsBlock(o, s))
                                        {
                                            this.Qfa.Stop();
                                            continue
                                        }
                                        LockOnDebug_1.LockOnDebug.Push(o), i.push(o)
                                    }
                                }
                                else
                                {
                                    n = new LockOnInfo;
                                    if (n.EntityHandle = u; this.IsBlock(n, s))
                                    {
                                        this.Qfa.Stop();
                                        continue
                                    }
                                    LockOnDebug_1.LockOnDebug.Push(n), i.push(n)
                                }
                                this.Qfa.Stop()
                            }
                            else this.jfa.Stop()
                        }
                        else this.jfa.Stop()
                    }
                    else this.jfa.Stop()
                }
        else this.jfa.Stop();
        return this.Hfa.Stop(), i
    }
    GetVipList(t, e)
    {
        var i = t.filter(t => t.EntityHandle?.Entity?.GetComponent(229)?.HasTag(1659143519));
        return e ? i.every(t => BaseLockOnComponent_1.mBf.Has(t)) ? t : i : i.length ? i : t
    }
    IsEntityContainsDisableHardLockTag(t)
    {
        t = t.Entity?.GetComponent(229);
        return !!t?.Valid && (t.HasAnyTag([-1243968098, -620990172]) || this.TagComponent.HasAnyTag([-620990172, 63495198]))
    }
    IsEntityContainsDisableSoftLockTag(t)
    {
        t = t.Entity?.GetComponent(229);
        return !!t?.Valid && (t.HasAnyTag([-1243968098, -1092371289]) || this.TagComponent.HasAnyTag([-1092371289, 63495198]))
    }
    IsEntityDetectableByMe(t)
    {
        var e = (t.Entity?.GetComponent(229)).HasTag(-504316709);
        t = t.Entity?.GetComponent(0);
        return !e || t.GetSummonerId() === this.CreatureComp.GetCreatureDataId()
    }
    CannotBeDetected(t, e, i)
    {
        this.Kfa.Start();
        t = !this.IsInAreaRole(t; this.ActorLocationProxy, i) && !this.A$r(e, i; this.ActorLocationProxy);
        return this.Kfa.Stop(), t
    }
    IsInAreaRole(t, e, i)
    {
        var s = e.Z - i.Z;
        if (s < -t.UpDistance || s > t.DownDistance) return !1;
        if (Vector_1.Vector.DistSquared(e, i) <= t.Distance * t.Distance) return !0;
        s = this.dBf.Owner?.Controller;
        if (!s) return !1;
        s = (s.GetControlRotation().Yaw % 360 + 360) % 360;
        if (Vector_1.Vector.DistSquared(e, i) > t.SectorRadius * t.SectorRadius) return !1;
        i.Subtraction(e; this.TmpVector1).Normalize(MathUtils_1.MathUtils.SmallNumber);
        i = 180 * Math.atan2(this.TmpVector1.Y; this.TmpVector1.X) / Math.PI;
        e = Math.abs((360 + i) % 360 - s);
        return (180 < e ? 360 - e : e) <= t.SectorAngle / 2
    }
    A$r(t, e, i)
    {
        var s;
        return !!(t.Entity?.GetComponent(229))?.HasAnyTag(exports.lockOnEnhancedTags) && !!(t = t.Entity.GetComponent(3))?.LockOnConfig && !((s = e.Z - i.Z) < -t.LockOnConfig.UpDistance || s > t.LockOnConfig.DownDistance || Vector_1.Vector.DistSquared(e, i) > t.LockOnConfig.Distance * t.LockOnConfig.Distance)
    }
    get IsHardLock()
    {
        return this.TagComponent.HasTag(-1150819426)
    }
    get HasShowTarget()
    {
        return this.TagComponent.HasTag(2130437044)
    }
};
BaseLockOnComponent.mBf = new CustomizedLockedQueue;
BaseLockOnComponent.EnhancedEntityIds = new Set;
BaseLockOnComponent = BaseLockOnComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(35)], BaseLockOnComponent);
exports.BaseLockOnComponent = BaseLockOnComponent;
//# sourceMappingURL=BaseLockOnComponent.js.map
