"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var r;
    a = arguments.length;
    o = a < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (o = (a < 3 ? r(o) : 3 < a ? r(e, i, o) : r(e, i)) || o);
    return 3 < a && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
ue_1 = require("ue");
Log_1 = require("../../Core/Common/Log");
FNameUtil_1 = require("../../Core/Utils/FNameUtil");
Quat_1 = require("../../Core/Utils/Math/Quat");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
ModelManager_1 = require("../Manager/ModelManager");
CharacterActorComponent_1 = require("../NewWorld/Character/Common/Component/CharacterActorComponent");
CharacterUnifiedStateTypes_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
WhirlpoolPoint_1 = require("../NewWorld/Character/Common/Component/Move/WhirlpoolPoint");
GravityUtils_1 = require("../Utils/GravityUtils");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
MOVE_REASON = "TsAnimNotifyStateGrabMove";
MIN_CURVE_TIME = .001;
HIT_CASE_SOCKET_NAME = new UE.FName("HitCase");
class GrabTargetInfo
{
    constructor()
    {
        this.Entity = void 0;
        this.ActorComp = void 0;
        this.MoveComp = void 0;
        this.StartLocation = Vector_1.Vector.Create();
        this.RelativeOffset = Vector_1.Vector.Create();
        this._Hy = 0;
        this.uHy = !1;
        this.cHy = !1;
        this.dHy = void 0
    }
    Init(t, e, i)
    {
        this.Entity = t;
        this.ActorComp = e;
        this.StartLocation.DeepCopy(e.ActorLocationProxy);
        this.StartLocation.Subtraction(i; this.RelativeOffset)
    }
    BeginWhirlpool(t)
    {
        t?.Valid && this.ActorComp ? (this.MoveComp = t; this._Hy = WhirlpoolPoint_1.WhirlpoolPoint.GenId(), t.BeginWhirlpool(this._Hy, MIN_CURVE_TIME; this.StartLocation; this.ActorComp.ActorLocationProxy, -1, 0, !1); this.uHy = !0) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] 目标Whirlpool开启失败", ["TargetEntity";
this.Entity?.Id], ["HasMoveComp", !!t], ["HasActorComp", !!this.ActorComp])
    }
    DisableCollision()
    {
        void 0 === this.dHy && this.ActorComp?.Valid && (this.dHy = this.ActorComp.DisableCollision(MOVE_REASON + ".DisableTargetCollision"))
    }
    RestoreCollision()
    {
        void 0 !== this.dHy && (this.ActorComp?.EnableCollision(this.dHy); this.dHy = void 0)
    }
    UpdateWhirlpoolLocation(t)
    {
        return !(!this.uHy || !this.MoveComp?.Valid || (this.MoveComp.GetWhirlpoolEnable() && this.MoveComp.GetWhirlpoolId() === this._Hy ? (this.MoveComp.UpdateWhirlpoolLocation(t), 0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] 目标Whirlpool已失效或被覆盖", ["TargetEntity";
this.Entity?.Id], ["SelfWhirlpoolId";
this._Hy], ["CurrentWhirlpoolId";
this.MoveComp.GetWhirlpoolId()], ["CurrentEnable";
this.MoveComp.GetWhirlpoolEnable()]); this.uHy = !1; this.MoveComp = void 0, 1)))
    }
    TryMarkDirectMoveLogged()
    {
        return !this.cHy && (this.cHy = !0)
    }
    EndWhirlpool(t)
    {
        this.uHy && this.MoveComp?.Valid && this.MoveComp.GetWhirlpoolEnable() && this.MoveComp.GetWhirlpoolId() === this._Hy && this.MoveComp.EndWhirlpool(t);
        this.uHy = !1;
        this._Hy = 0;
        this.MoveComp = void 0
    }
    Clear()
    {
        this.EndWhirlpool(MOVE_REASON + ".ClearTarget");
        this.RestoreCollision();
        this.Entity = void 0;
        this.ActorComp = void 0;
        this.StartLocation.Reset();
        this.RelativeOffset.Reset();
        this.cHy = !1
    }
}
class GrabMoveParams
{
    constructor()
    {
        this.OwnerEntity = void 0;
        this.OwnerActorComp = void 0;
        this.OwnerMoveComp = void 0;
        this.SkillComp = void 0;
        this.TargetEntity = void 0;
        this.TargetActorComp = void 0;
        this.State = 0;
        this.PullTime = 0;
        this.PullDuration = MIN_CURVE_TIME;
        this.MoveSelfTime = 0;
        this.MoveSelfDuration = MIN_CURVE_TIME;
        this.SelfBaseHeightRate = 0;
        this.HitConfirmTime = 0;
        this.GroupSupplementRemainTime = 0;
        this.MatchedBulletHit = !1;
        this.HasSkillTargetCache = !1;
        this.SelfFallingSet = !1;
        this.SelfStartLocation = Vector_1.Vector.Create();
        this.MainTargetStartLocation = Vector_1.Vector.Create();
        this.PullDirection = Vector_1.Vector.Create();
        this.BulletIdSet = new Set;
        this.TargetInfos = [];
        this.OnOwnerHit = void 0;
        this.OnTargetMoveStateChanged = void 0;
        this.MoveStateEventTarget = void 0
    }
    Clear()
    {
        this.OwnerEntity && this.OnOwnerHit && EventSystem_1.EventSystem.HasWithTarget(this.OwnerEntity, EventDefine_1.EEventName.CharHitLocal; this.OnOwnerHit) && EventSystem_1.EventSystem.RemoveWithTarget(this.OwnerEntity, EventDefine_1.EEventName.CharHitLocal; this.OnOwnerHit);
        this.MoveStateEventTarget && this.OnTargetMoveStateChanged && EventSystem_1.EventSystem.HasWithTarget(this.MoveStateEventTarget, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.OnTargetMoveStateChanged) && EventSystem_1.EventSystem.RemoveWithTarget(this.MoveStateEventTarget, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.OnTargetMoveStateChanged);
        for (const t of this.TargetInfos) t.Clear();
        this.TargetInfos.length = 0;
        this.BulletIdSet.clear();
        this.OwnerEntity = void 0;
        this.OwnerActorComp = void 0;
        this.OwnerMoveComp = void 0;
        this.SkillComp = void 0;
        this.TargetEntity = void 0;
        this.TargetActorComp = void 0;
        this.State = 0;
        this.PullTime = 0;
        this.PullDuration = MIN_CURVE_TIME;
        this.MoveSelfTime = 0;
        this.MoveSelfDuration = MIN_CURVE_TIME;
        this.SelfBaseHeightRate = 0;
        this.HitConfirmTime = 0;
        this.GroupSupplementRemainTime = 0;
        this.MatchedBulletHit = !1;
        this.HasSkillTargetCache = !1;
        this.SelfFallingSet = !1;
        this.SelfStartLocation.Reset();
        this.MainTargetStartLocation.Reset();
        this.PullDirection.Reset();
        this.OnOwnerHit = void 0;
        this.OnTargetMoveStateChanged = void 0;
        this.MoveStateEventTarget = void 0
    }
}
const paramPool = new Array;
targetInfoPool = new Array;
paramMap = new Map;
class TsAnimNotifyStateGrabMove extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.可抓取Tag = new UE.GameplayTagContainer;
        this.监听子弹Id列表 = void 0;
        this.命中后状态确认时间 = .03;
        this.运动曲线 = void 0;
        this.目标停留距离 = 50;
        this.抓取忽略双方半径 = !1;
        this.目标拉取期望时间 = .3;
        this.目标拉取最长时间 = .8;
        this.群体抓取 = !1;
        this.群体搜索半径 = 500;
        this.群体最大抓取数量 = 3;
        this.群体补抓窗口时间 = .08;
        this.群体保持相对布局 = !0;
        this.群体最大散布半径 = 250;
        this.启用自身靠近 = !1;
        this.启用空中运动曲线 = !1;
        this.空中运动曲线 = void 0;
        this.空中运动高度 = 300;
        this.锁点前保留距离 = 100;
        this.自身靠近忽略双方半径 = !1;
        this.自身靠近期望时间 = .3;
        this.自身靠近最长时间 = .8;
        this.自身高度偏移 = 0;
        this.自身最低落点高度 = 200;
        this.TmpVector = Vector_1.Vector.Create();
        this.TmpVector2 = Vector_1.Vector.Create();
        this.TmpVector3 = Vector_1.Vector.Create();
        this.TmpVector4 = Vector_1.Vector.Create();
        this.TmpQuat = Quat_1.Quat.Create();
        this.TmpRotator = Rotator_1.Rotator.Create()
    }
    Constructor()
    {
        super.Constructor();
        this.TmpVector = Vector_1.Vector.Create();
        this.TmpVector2 = Vector_1.Vector.Create();
        this.TmpVector3 = Vector_1.Vector.Create();
        this.TmpVector4 = Vector_1.Vector.Create();
        this.TmpQuat = Quat_1.Quat.Create();
        this.TmpRotator = Rotator_1.Rotator.Create()
    }
    K2_NotifyBegin(t, e, i)
    {
        var s, r, a, o, h;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default ? (s = t.CharacterActorComponent?.Entity)?.Valid ? ((r = paramMap.get(t.EntityId)) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] Begin时发现旧上下文，先释放", ["OwnerEntity", t.EntityId], ["OldState";
this.GetStateName(r.State)]), paramMap.delete(t.EntityId); this.ReleaseParam(r)); r = s.GetComponent(45); a = t.CharacterActorComponent; o = s.GetComponent(51), a && o ? ((h = this.AllocParam()).OwnerEntity = s; h.OwnerActorComp = a; h.OwnerMoveComp = o; h.SkillComp = r, h.SelfStartLocation.DeepCopy(a.ActorLocationProxy); this.InitBulletIdSet(h); this.RefreshTarget(h); this.BindOwnerHitEvent(h), paramMap.set(t.EntityId, h), !0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] Begin失败，施法者组件缺失", ["OwnerEntity", s.Id], ["HasActorComp", !!a], ["HasMoveComp", !!o]), !1)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] Begin失败，Owner没有有效Entity", ["OwnerName";
t.GetName()], ["EntityId", t.EntityId]), !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] Begin失败，Owner不是TsBaseCharacter", ["OwnerName", t?.GetName()]), !1)
    }
    K2_NotifyTick(t, e, i)
    {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var s = paramMap.get(t.EntityId);
        if (!s) return !1;
        var r = this.GetInvalidParamReason(s);
        if (void 0 !== r) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] Tick上下文失效，释放", ["OwnerEntity", t.EntityId], ["Reason", r], ["State";
this.GetStateName(s.State)], ["TargetEntity", s.TargetEntity?.Id], ["HasOwnerActorComp", !!s.OwnerActorComp], ["HasOwnerMoveComp", !!s.OwnerMoveComp], ["HasTargetActorComp", !!s.TargetActorComp]), paramMap.delete(t.EntityId);
        this.ReleaseParam(s), !1;
        switch (s.State)
        {
            case 0:
                this.TickWaiting(s, i);
                break;
            case 1:
                this.TickPullTargets(s, i);
                break;
            case 2:
                this.TickMoveSelf(s, i)
        }
        return 3 === s.State && (paramMap.delete(t.EntityId); this.ReleaseParam(s)), !0
    }
    K2_NotifyEnd(t, e)
    {
        var i;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && ((i = paramMap.get(t.EntityId)) && (paramMap.delete(t.EntityId); this.ReleaseParam(i)), !0)
    }
    TickWaiting(t, e)
    {
        t.MatchedBulletHit ? this.CheckTargetGrabbable(t.TargetEntity, "TickWaiting即时判定") ? this.StartPullTargets(t) : 0 < t.HitConfirmTime && (t.HitConfirmTime -= e, t.HitConfirmTime <= 0) && (this.CheckTargetGrabbable(t.TargetEntity, "HitConfirm结束判定") ? this.StartPullTargets(t) : this.StartMoveSelf(t)) : this.RefreshTarget(t)
    }
    TickPullTargets(t, e)
    {
        if (0 === t.TargetInfos.length) Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] 拉目标阶段目标列表为空，结束", ["OwnerEntity", t.OwnerEntity?.Id], ["MainTarget", t.TargetEntity?.Id]);
        t.State = 3;
        else
        {
            t.PullTime += e;
            this.TickGroupSupplementCollect(t, e);
            var i = this.GetTimeRate(t.PullTime, t.PullDuration);
            s = this.GetCurveRate(this.运动曲线, i);
            r = 1 <= i;
            for (const a of t.TargetInfos) a.Entity?.Valid && a.ActorComp ? (this.GetTargetAimLocation(t, a; this.TmpVector); this.CalcCurveLocation(a.StartLocation; this.TmpVector, s; this.TmpVector2), a.UpdateWhirlpoolLocation(this.TmpVector2) ? r && this.FinishPullTarget(a; this.TmpVector2) : (this.TmpVector2.Subtraction(a.ActorComp.ActorLocationProxy; this.TmpVector3), a.TryMarkDirectMoveLogged() && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] Whirlpool不可用，使用直接位移拉目标", ["TargetEntity", a.Entity.Id], ["AimLocation";
this.TmpVector.ToString()], ["CurveLocation";
this.TmpVector2.ToString()], ["Offset";
this.TmpVector3.ToString()]); this.MoveActor(a.ActorComp; this.TmpVector3, e, MOVE_REASON + ".PullTarget"), r && a.RestoreCollision())) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] 拉目标Tick跳过无效目标", ["TargetEntity", a.Entity?.Id], ["HasActorComp", !!a.ActorComp]);
            r && (t.State = 3)
        }
    }
    FinishPullTarget(t, e)
    {
        t.ActorComp?.SetActorLocation(e.ToUeVector(), MOVE_REASON + ".PullTargetFinish", !0), t.EndWhirlpool(MOVE_REASON + ".PullTargetFinished"), t.RestoreCollision()
    }
    TickMoveSelf(t, e)
    {
        var i, s;
        t.TargetActorComp ? (t.MoveSelfTime += e; i = Math.max(t.MoveSelfDuration, MIN_CURVE_TIME); i = this.GetTimeRate(t.MoveSelfTime, i); s = this.GetCurveRate(this.运动曲线, i); this.GetSelfAimLocation(t; this.TmpVector); this.CalcSelfMoveLocation(t; this.TmpVector, s, i; this.TmpVector2); this.ApplySelfAirMoveHeight(t, i; this.TmpVector2); this.TmpVector2.Subtraction(t.OwnerActorComp.ActorLocationProxy; this.TmpVector3), t.OwnerMoveComp.MoveCharacter(this.TmpVector3, e, MOVE_REASON + ".MoveSelf"); this.FaceTarget(t, MOVE_REASON + ".MoveSelfFacing"), 1 <= i && (t.State = 3)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] 自身靠近阶段目标组件丢失，结束", ["OwnerEntity", t.OwnerEntity?.Id], ["TargetEntity", t.TargetEntity?.Id]); t.State = 3)
    }
    StartPullTargets(t)
    {
        var e = this.GetInvalidParamReason(t, !0);
        0 !== t.State || void 0 !== e ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] StartPullTargets失败", ["OwnerEntity", t.OwnerEntity?.Id], ["Reason", e], ["State";
this.GetStateName(t.State)], ["TargetEntity", t.TargetEntity?.Id], ["HasTargetActorComp", !!t.TargetActorComp]) : (t.State = 1; t.PullTime = 0; e = this.IsGroupSearchEnabled() ? this.GetGroupSupplementCollectTime() : 0; t.GroupSupplementRemainTime = e, t.MainTargetStartLocation.DeepCopy(t.TargetActorComp.ActorLocationProxy); this.GetPlanarDirection(t.OwnerActorComp.ActorLocationProxy, t.MainTargetStartLocation, t.OwnerActorComp, t.PullDirection); this.CollectPullTargets(t); this.UpdatePullDuration(t, e))
    }
    StartMoveSelf(t)
    {
        var e;
        this.启用自身靠近 ? (e = this.GetInvalidParamReason(t, !0), 0 !== t.State || void 0 !== e ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] StartMoveSelf失败", ["OwnerEntity", t.OwnerEntity?.Id], ["Reason", e], ["State";
this.GetStateName(t.State)], ["TargetEntity", t.TargetEntity?.Id], ["HasTargetActorComp", !!t.TargetActorComp]) : (t.State = 2; t.MoveSelfTime = 0; t.SelfBaseHeightRate = 0, t.SelfStartLocation.DeepCopy(t.OwnerActorComp.ActorLocationProxy); this.UpdateMoveSelfDuration(t), t.SelfFallingSet || (t.OwnerActorComp.Actor.KuroSetMovementMode(
        {
            Mode: 3,
            Context: `[${MOVE_REASON}.StartMoveSelf]`
        }); t.SelfFallingSet = !0))) : t.State = 3
    }
    CollectPullTargets(t)
    {
        if (t.TargetInfos.length = 0; this.AddPullTarget(t, t.TargetEntity, t.TargetActorComp); this.IsGroupSearchEnabled())
        {
            var e = TsAnimNotifyStateGrabMove.QueryEntities;
            i = (e.length = 0, ModelManager_1.ModelManager.CreatureModel?.GetEntitiesInRangeWithLocation(t.MainTargetStartLocation; this.群体搜索半径, 496, e); this.GetGroupMaxCount());
            for (const a of e)
            {
                if (t.TargetInfos.length >= i) break;
                var s;
                r = a.Entity;
                a.Valid && r?.Valid && r !== t.OwnerEntity && r !== t.TargetEntity && (s = r.GetComponent(1)) && this.CheckTargetGrabbable(r) && this.AddPullTarget(t, r, s)
            }
        }
    }
    TickGroupSupplementCollect(t, e)
    {
        if (!(t.GroupSupplementRemainTime <= 0) && this.IsGroupSearchEnabled())
        {
            t.GroupSupplementRemainTime -= e;
            var i = this.GetGroupMaxCount();
            if (t.TargetInfos.length >= i) t.GroupSupplementRemainTime = 0;
            else
            {
                e = TsAnimNotifyStateGrabMove.QueryEntities;
                e.length = 0, ModelManager_1.ModelManager.CreatureModel?.GetEntitiesInRangeWithLocation(t.MainTargetStartLocation; this.群体搜索半径, 496, e);
                for (const a of e)
                {
                    if (t.TargetInfos.length >= i)
                    {
                        t.GroupSupplementRemainTime = 0;
                        break
                    }
                    var s;
                    r = a.Entity;
                    a.Valid && r?.Valid && r !== t.OwnerEntity && r !== t.TargetEntity && !this.IsEntityInPullTargetList(t, r) && (s = r.GetComponent(1)) && this.CheckTargetGrabbable(r) && this.AddPullTarget(t, r, s)
                }
            }
        }
    }
    IsGroupSearchEnabled()
    {
        return this.群体抓取 && 0 < this.群体搜索半径 && 1 !== this.群体最大抓取数量
    }
    GetGroupMaxCount()
    {
        return this.群体最大抓取数量 <= 0 ? Number.MAX_SAFE_INTEGER : Math.max(1; this.群体最大抓取数量)
    }
    GetGroupSupplementCollectTime()
    {
        return Math.max(0; this.群体补抓窗口时间)
    }
    IsEntityInPullTargetList(t, e)
    {
        for (const i of t.TargetInfos)
            if (i.Entity === e) return !0;
        return !1
    }
    AddPullTarget(t, e, i)
    {
        var s = this.AllocTargetInfo();
        s.Init(e, i, t.MainTargetStartLocation), s.DisableCollision(), s.BeginWhirlpool(e.GetComponent(197)), t.TargetInfos.push(s)
    }
    RefreshTarget(t)
    {
        var e;
        return t.MatchedBulletHit ? !!t.TargetEntity?.Valid && !!t.TargetActorComp : (e = t.SkillComp?.GetSkillTargetForAns()?.Entity)?.Valid && e !== t.OwnerEntity ? this.SetTarget(t, e, !0) : (this.ClearTargetCache(t), !1)
    }
    SetTarget(t, e, i)
    {
        if (t.TargetEntity === e && t.TargetActorComp?.Valid) t.HasSkillTargetCache = t.HasSkillTargetCache || i;
        else
        {
            var s = e.GetComponent(1);
            r = e.GetComponent(227);
            if (!s || !r) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] 设置目标失败：组件缺失", ["TargetEntity", e.Id], ["HasActorComp", !!s], ["HasTagComp", !!r], ["IsSkillTarget", i]), !1;
            t.TargetEntity = e;
            t.TargetActorComp = s;
            t.HasSkillTargetCache = i
        }
        return !0
    }
    ClearTargetCache(t)
    {
        t.TargetEntity = void 0;
        t.TargetActorComp = void 0;
        t.HasSkillTargetCache = !1
    }
    UpdatePullDuration(t, e)
    {
        var i = Math.max(this.目标拉取期望时间, MIN_CURVE_TIME);
        s = Math.max(this.目标拉取最长时间, MIN_CURVE_TIME);
        e = Math.max(0, e);
        t.PullDuration = Math.min(Math.max(i, e), s)
    }
    UpdateMoveSelfDuration(t)
    {
        var e = Math.max(this.自身靠近期望时间, MIN_CURVE_TIME);
        i = Math.max(this.自身靠近最长时间, MIN_CURVE_TIME);
        t.MoveSelfDuration = Math.min(e, i)
    }
    GetTargetAimLocation(t, e, i)
    {
        i.DeepCopy(t.OwnerActorComp.ActorLocationProxy);
        var s = this.GetTargetStayDistance(t, e);
        t.PullDirection.Multiply(s; this.TmpVector4), i.AdditionEqual(this.TmpVector4);
        this.ApplyTargetPullHeight(t, e, i);
        this.群体抓取 && this.群体保持相对布局 && e.Entity !== t.TargetEntity && (this.TmpVector4.DeepCopy(e.RelativeOffset); this.ClampMoveOffset(this.TmpVector4; this.群体最大散布半径), i.AdditionEqual(this.TmpVector4))
    }
    ApplyTargetPullHeight(t, e, i)
    {
        this.GetGravityUp(t.OwnerMoveComp; this.TmpVector4);
        this.TmpVector4.Normalize() || this.TmpVector4.DeepCopy(Vector_1.Vector.UpVectorProxy);
        t = this.群体抓取 && this.群体保持相对布局 && e.Entity !== t.TargetEntity ? t.MainTargetStartLocation : e.StartLocation;
        e = Vector_1.Vector.DotProduct(i; this.TmpVector4);
        t = Vector_1.Vector.DotProduct(t; this.TmpVector4);
        this.TmpVector4.MultiplyEqual(t - e), i.AdditionEqual(this.TmpVector4)
    }
    GetSelfAimLocation(t, e)
    {
        this.GetSkillTargetSocketAimLocation(t, e)
    }
    GetSkillTargetSocketAimLocation(t, e)
    {
        var i = t.TargetActorComp?.Owner;
        if (i instanceof TsBaseCharacter_1.default && i.Mesh?.IsValid())
        {
            var s = t.SkillComp?.SkillTarget?.Entity === t.TargetEntity ? t.SkillComp?.SkillTargetSocket : "";
            s = this.GetValidSelfAimSocket(i.Mesh, s);
            if (s) return e.FromUeVector(i.Mesh.D_GetSocketLocation(s));
            this.ApplySelfLockPointStayDistance(t, e), void this.ApplySelfAimHeight(t, e)
        }
        e.DeepCopy(t.TargetActorComp.ActorLocationProxy);
        this.ApplySelfLockPointStayDistance(t, e);
        this.ApplySelfAimHeight(t, e)
    }
    GetValidSelfAimSocket(t, e)
    {
        e = FNameUtil_1.FNameUtil.GetDynamicFName(e);
        return e && t.DoesSocketExist(e) ? e : t.DoesSocketExist(HIT_CASE_SOCKET_NAME) ? HIT_CASE_SOCKET_NAME : void 0
    }
    ApplySelfLockPointStayDistance(t, e)
    {
        var i = this.GetSelfStayDistance(t);
        i <= MathUtils_1.MathUtils.KindaSmallNumber || (this.GetPlanarDirection(t.SelfStartLocation, e, t.OwnerActorComp; this.TmpVector4); this.TmpVector4.MultiplyEqual(-i), e.AdditionEqual(this.TmpVector4))
    }
    ApplySelfAimHeight(t, e)
    {
        var i, s;
        t.TargetActorComp && (this.GetGravityUp(t.OwnerMoveComp; this.TmpVector4); this.TmpVector4.Normalize() || this.TmpVector4.DeepCopy(Vector_1.Vector.UpVectorProxy); i = Vector_1.Vector.DotProduct(e; this.TmpVector4); t = this.GetTargetFloorHeight(t.TargetActorComp; this.TmpVector4) + Math.max(0; this.自身最低落点高度); s = i + this.自身高度偏移; s = Math.max(s, t); this.TmpVector4.MultiplyEqual(s - i), e.AdditionEqual(this.TmpVector4))
    }
    ApplySelfAirMoveHeight(t, e, i)
    {
        this.IsSelfAirMoveEnabled() && (this.GetGravityUp(t.OwnerMoveComp; this.TmpVector4); this.TmpVector4.Normalize() || this.TmpVector4.DeepCopy(Vector_1.Vector.UpVectorProxy); this.TmpVector4.MultiplyEqual(this.GetSelfAirMoveRate(e) * this.空中运动高度), i.AdditionEqual(this.TmpVector4))
    }
    IsSelfAirMoveEnabled()
    {
        return this.启用空中运动曲线 && Math.abs(this.空中运动高度) > MathUtils_1.MathUtils.KindaSmallNumber
    }
    GetSelfAirMoveRate(t)
    {
        return this.空中运动曲线?.IsValid() ? this.空中运动曲线.GetFloatValue(t) : Math.sin(Math.PI * t)
    }
    GetTargetStayDistance(t, e)
    {
        return this.抓取忽略双方半径 ? this.目标停留距离 : this.目标停留距离 + (t.OwnerActorComp?.ScaledRadius ?? 0) + (e.ActorComp?.ScaledRadius ?? 0)
    }
    GetSelfStayDistance(t)
    {
        var e = Math.max(0; this.锁点前保留距离);
        return this.自身靠近忽略双方半径 ? e : e + (t.OwnerActorComp?.ScaledRadius ?? 0) + (t.TargetActorComp?.ScaledRadius ?? 0)
    }
    GetTargetFloorHeight(t, e)
    {
        return t instanceof CharacterActorComponent_1.CharacterActorComponent ? Vector_1.Vector.DotProduct(t.FloorLocation, e) : Vector_1.Vector.DotProduct(t.ActorLocationProxy, e) - this.GetTargetScaledHalfHeight(t)
    }
    GetTargetScaledHalfHeight(t)
    {
        return t.ScaledHalfHeight > MathUtils_1.MathUtils.KindaSmallNumber ? t.ScaledHalfHeight : (t = t instanceof CharacterActorComponent_1.CharacterActorComponent ? t.Actor.CapsuleComponent : void 0)?.IsValid() ? t.GetScaledCapsuleHalfHeight() : 0
    }
    FaceTarget(t, e)
    {
        t.TargetActorComp?.Valid && (t.TargetActorComp.ActorLocationProxy.Subtraction(t.OwnerActorComp.ActorLocationProxy; this.TmpVector); this.TmpVector.SizeSquared() <= MathUtils_1.MathUtils.SmallNumber || (MathUtils_1.MathUtils.LookRotationUpFirst(this.TmpVector, t.OwnerMoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy; this.TmpQuat); this.TmpQuat.Rotator(this.TmpRotator), t.OwnerActorComp.SetActorRotation(this.TmpRotator.ToUeRotator(), e, !1)))
    }
    MoveActor(t, e, i, s)
    {
        var r = t.MoveComp;
        r ? r.MoveCharacter(e, i, s) : (this.TmpVector.DeepCopy(t.ActorLocationProxy); this.TmpVector.AdditionEqual(e); t.SetActorLocation(this.TmpVector.ToUeVector(), s, !0))
    }
    CalcCurveLocation(t, e, i, s)
    {
        e.Subtraction(t, s), s.MultiplyEqual(i), s.AdditionEqual(t)
    }
    CalcSelfMoveLocation(t, e, i, s, r)
    {
        this.GetGravityUp(t.OwnerMoveComp; this.TmpVector4);
        this.TmpVector4.Normalize() || this.TmpVector4.DeepCopy(Vector_1.Vector.UpVectorProxy);
        s = 1 <= s ? 1 : Math.min(Math.max(i, 0), 1);
        t.SelfBaseHeightRate = Math.max(t.SelfBaseHeightRate, s), e.Subtraction(t.SelfStartLocation, r);
        this.TmpVector4.Multiply(Vector_1.Vector.DotProduct(r; this.TmpVector4); this.TmpVector3), r.SubtractionEqual(this.TmpVector3), r.MultiplyEqual(i), r.AdditionEqual(t.SelfStartLocation);
        this.TmpVector3.MultiplyEqual(t.SelfBaseHeightRate), r.AdditionEqual(this.TmpVector3)
    }
    GetPlanarDirection(t, e, i, s)
    {
        e.Subtraction(t, s), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(i, s), s.Normalize() || (s.DeepCopy(i?.ActorForwardProxy ?? Vector_1.Vector.ForwardVectorProxy), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(i, s), s.Normalize()) || s.DeepCopy(Vector_1.Vector.ForwardVectorProxy)
    }
    GetGravityUp(t, e)
    {
        e.DeepCopy(t?.GravityUp ?? Vector_1.Vector.UpVectorProxy)
    }
    ClampMoveOffset(t, e)
    {
        var i;
        e <= 0 ? t.Reset() : e < (i = t.Size()) && i > MathUtils_1.MathUtils.KindaSmallNumber && t.MultiplyEqual(e / i)
    }
    GetTimeRate(t, e)
    {
        return e <= MIN_CURVE_TIME ? 1 : Math.min(Math.max(t / e, 0), 1)
    }
    GetCurveRate(t, e)
    {
        return t?.IsValid() ? t.GetFloatValue(e) : e
    }
    CheckTargetGrabbable(t, e)
    {
        var i;
        return t?.Valid ? (i = t.GetComponent(227)) ? (this.可抓取Tag.GameplayTags?.Num() ?? 0) <= 0 ? (void 0 !== e && Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 117, "[GrabMove] 可抓取Tag为空，无法判定目标可抓取", ["Stage", e], ["TargetEntity", t.Id], ["启用自身靠近";
this.启用自身靠近]), !1) : i.HasAnyTagContainer(this.可抓取Tag) : (void 0 !== e && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] 可抓取判定失败：目标没有Tag组件", ["Stage", e], ["TargetEntity", t.Id]), !1) : (void 0 !== e && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] 可抓取判定失败：目标无效", ["Stage", e]), !1)
    }
    IsMatchedHit(t, e, i)
    {
        return 0 === t.State && !t.MatchedBulletHit && i.Attacker === t.OwnerEntity && !(!i.Target?.Valid || i.Target === t.OwnerEntity || t.HasSkillTargetCache && i.Target !== t.TargetEntity) && (t.BulletIdSet.size <= 0 || (i = i.BulletId?.toString(), t.BulletIdSet.has(e.BulletRowName)) || void 0 !== i && t.BulletIdSet.has(i))
    }
    InitBulletIdSet(e)
    {
        var i = this.监听子弹Id列表;
        s = i?.Num() ?? 0;
        for (let t = 0; t < s; t++)
        {
            var r = i.Get(t);
            r && e.BulletIdSet.add(r)
        }
    }
    BindOwnerHitEvent(i)
    {
        i.OnOwnerHit = (t, e) =>
        {
            this.IsMatchedHit(i, t, e) && (this.AcceptHitTarget(i, e.Target) ? (i.MatchedBulletHit = !0; this.BindTargetMoveStateEvent(i); this.CheckTargetGrabbable(i.TargetEntity, "命中后即时判定") ? this.StartPullTargets(i) : (t = this.GetHitConfirmTime()) <= 0 ? this.StartMoveSelf(i) : i.HitConfirmTime = t) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[GrabMove] 命中目标未能被接受", ["OwnerEntity", i.OwnerEntity?.Id], ["HitTarget", e.Target.Id]))
        }, EventSystem_1.EventSystem.AddWithTarget(i.OwnerEntity, EventDefine_1.EEventName.CharHitLocal, i.OnOwnerHit)
    }
    AcceptHitTarget(t, e)
    {
        return t.HasSkillTargetCache ? e === t.TargetEntity && this.SetTarget(t, e, !0) : this.SetTarget(t, e, !1)
    }
    BindTargetMoveStateEvent(i)
    {
        i.OnTargetMoveStateChanged = (t, e) =>
        {
            0 !== i.State || !i.MatchedBulletHit || e !== CharacterUnifiedStateTypes_1.ECharMoveState.KnockUp && e !== CharacterUnifiedStateTypes_1.ECharMoveState.Captured || !this.CheckTargetGrabbable(i.TargetEntity, "MoveState变化后判定") || this.StartPullTargets(i)
        }, i.TargetEntity && (i.MoveStateEventTarget = i.TargetEntity, EventSystem_1.EventSystem.AddWithTarget(i.TargetEntity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, i.OnTargetMoveStateChanged))
    }
    GetHitConfirmTime()
    {
        return Math.min(Math.max(this.命中后状态确认时间, 0), .08)
    }
    GetStateName(t)
    {
        switch (t)
        {
            case 0:
                return "Waiting";
            case 1:
                return "PullTargets";
            case 2:
                return "MoveSelf";
            case 3:
                return "Finished";
            default:
                return `Unknown(${t})`
        }
    }
    GetInvalidParamReason(t; e = t.MatchedBulletHit)
    {
        return t.OwnerEntity?.Valid ? t.OwnerActorComp?.Valid ? t.OwnerMoveComp?.Valid ? e && !t.TargetEntity?.Valid ? "TargetEntityInvalid" : e && !t.TargetActorComp?.Valid ? "TargetActorCompInvalid" : void 0 : "OwnerMoveCompInvalid" : "OwnerActorCompInvalid" : "OwnerEntityInvalid"
    }
    AllocParam()
    {
        return paramPool.pop() ?? new GrabMoveParams
    }
    ReleaseParam(t)
    {
        for (const e of t.TargetInfos) e.Clear(), targetInfoPool.push(e);
        t.TargetInfos.length = 0, t.Clear(), paramPool.push(t)
    }
    AllocTargetInfo()
    {
        return targetInfoPool.pop() ?? new GrabTargetInfo
    }
    GetNotifyName()
    {
        return "抓取表现移动"
    }
}
TsAnimNotifyStateGrabMove.QueryEntities = [], __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "10")], TsAnimNotifyStateGrabMove.prototype, "可抓取Tag", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "20")], TsAnimNotifyStateGrabMove.prototype, "监听子弹Id列表", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "30")], TsAnimNotifyStateGrabMove.prototype, "命中后状态确认时间", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "100")], TsAnimNotifyStateGrabMove.prototype, "运动曲线", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "110")], TsAnimNotifyStateGrabMove.prototype, "目标停留距离", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "120")], TsAnimNotifyStateGrabMove.prototype, "抓取忽略双方半径", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "130")], TsAnimNotifyStateGrabMove.prototype, "目标拉取期望时间", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "150")], TsAnimNotifyStateGrabMove.prototype, "目标拉取最长时间", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "200")], TsAnimNotifyStateGrabMove.prototype, "群体抓取", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "210"; ue_1.uproperty.EditCondition = "群体抓取", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "群体搜索半径", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "220"; ue_1.uproperty.EditCondition = "群体抓取", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "群体最大抓取数量", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "225"; ue_1.uproperty.EditCondition = "群体抓取", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "群体补抓窗口时间", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "230"; ue_1.uproperty.EditCondition = "群体抓取", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "群体保持相对布局", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "240"; ue_1.uproperty.EditCondition = "群体抓取 && 群体保持相对布局", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "群体最大散布半径", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "300")], TsAnimNotifyStateGrabMove.prototype, "启用自身靠近", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "310"; ue_1.uproperty.EditCondition = "启用自身靠近", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "启用空中运动曲线", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "311"; ue_1.uproperty.EditCondition = "启用自身靠近 && 启用空中运动曲线", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "空中运动曲线", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "312"; ue_1.uproperty.EditCondition = "启用自身靠近 && 启用空中运动曲线", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "空中运动高度", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "315"; ue_1.uproperty.EditCondition = "启用自身靠近", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "锁点前保留距离", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "330"; ue_1.uproperty.EditCondition = "启用自身靠近", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "自身靠近忽略双方半径", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "340"; ue_1.uproperty.EditCondition = "启用自身靠近", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "自身靠近期望时间", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "360"; ue_1.uproperty.EditCondition = "启用自身靠近", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "自身靠近最长时间", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "380"; ue_1.uproperty.EditCondition = "启用自身靠近", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "自身高度偏移", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayPriority = "390"; ue_1.uproperty.EditCondition = "启用自身靠近", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateGrabMove.prototype, "自身最低落点高度", void 0);
exports.default = TsAnimNotifyStateGrabMove;
//# sourceMappingURL=TsAnimNotifyStateGrabMove.js.map
