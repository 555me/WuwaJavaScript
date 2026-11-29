"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KeepFollowingMoveLogic = exports.KeepFollowingParams = exports.FollowingMoveParams = exports.SplineDistanceParams = exports.FollowingRotatorParams = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../Core/Common/Time");
CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
Transform_1 = require("../../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon");
IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent");
AiContollerLibrary_1 = require("../../../../../AI/Controller/AiContollerLibrary");
Global_1 = require("../../../../../Global");
GlobalData_1 = require("../../../../../GlobalData");
ModelManager_1 = require("../../../../../Manager/ModelManager");
BattleUiDefine_1 = require("../../../../../Module/BattleUi/BattleUiDefine");
ColorUtils_1 = require("../../../../../Utils/ColorUtils");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes");
FreeFollowingUtils_1 = require("./Utils/FreeFollowingUtils");
DEBUG_RADIUS = 20;
DEBUG_SEGMENTS = 10;
DETECT_HEIGHT = 2;
PROFILE_KEY = "KeepFollowing";
CHECK_DIRECTION_ANGLE = 40;
checkDirectionList = [0, 1, 2, 3, 4, -1];
checkDistanceList = [0, 100, 200, 300, 400];
FALLBACK_TELEPORT_RADIUS_MARGIN = 200;
MIN_ANGLE = 5;
STAND_TOLERANCE_RATE = .4;
COMPENSATE_TOLERANCE_DISTANCE = 5;
ANGLE_DIRECTION_TOLERANCE = 45;
DECELERATION_SPEED_RATE = -5;
ROTATION_STOP_DELAY_STAND = 200;
MIN_MOVE_SPEED_RATE = .3;
FREE_FOLLOWING_TARGET_RESOLVE_INTERVAL = 150;
FREE_FOLLOWING_TARGET_MIN_RESOLVE_INTERVAL = 100;
FREE_FOLLOWING_TARGET_WAIT_RETRY_INTERVAL = 500;
FREE_FOLLOWING_TARGET_REFRESH_DISTANCE = 100;
FREE_FOLLOWING_NAV_PATH_MIN_CHECK_DISTANCE = 100;
FREE_FOLLOWING_NAV_MOVE_POINT_REFRESH_DISTANCE = 50;
FREE_FOLLOWING_NAV_SAFE_LOCATION_REACHED_DISTANCE = 1;
HEIGHT_LIMIT = 800;
MODEL_BUFFER_TIME = 100;
STAND_CHECK_TIME = 800;
STAND_ROTATION_INTERVAL = 2e3;
END_DISTANCE = 80;
class FollowingRotatorParams
{
    constructor(t)
    {
        this.RotatorSpeed = 360;
        this.ToleranceRotatorAngle = 10;
        this.MaxRotatorDuration = 400, t && (this.ToleranceRotatorAngle = t.转向角度容差; this.MaxRotatorDuration = t.最大转向持续时间; this.RotatorSpeed = t.转向速度)
    }
}
exports.FollowingRotatorParams = FollowingRotatorParams;
class SplineDistanceParams
{
    constructor(t, i, s, h, e)
    {
        this.SplineId = 0;
        this.SingleLane = !1;
        this.MinSplineDistanceRange = 300;
        this.MaxSplineDistanceRange = 500;
        this.WaitingSplineDistanceRange = 500;
        this.SplineId = t;
        this.MinSplineDistanceRange = i;
        this.MaxSplineDistanceRange = s;
        this.WaitingSplineDistanceRange = h;
        this.SingleLane = e
    }
}
exports.SplineDistanceParams = SplineDistanceParams;
class FollowingMoveParams
{
    constructor(i)
    {
        if (this.KeepStandDistance = 10; this.WalkRunDivideSpeed = 250; this.WalkRunDivideFloat = 30; this.RunSprintDivideSpeed = 550; this.RunSprintDivideFloat = 50; this.ChangeSpeedAcceleration = 20; this.ToleranceDistance = 20; this.EnableCompensate = !0; this.CompensateDistance = 50; this.CompensateDistanceSquared = 2500; this.CompensateSpeed = 600; this.EnableTimeOutTeleport = !0; this.IllegalDistance = 500; this.TimeOutDuration = 3e3; this.WalkOffsetLocation = {
                X: 0,
                Y: 60
            }; this.RunOffsetLocation = {
                X: 0,
                Y: 80
            }; this.FollowingSpeedRange = {
                X: 50,
                Y: 600
            }; this.MinFollowingSpeed = 50 * MIN_MOVE_SPEED_RATE; this.HeightDifference = 30; this.ObstacleTime = 2e3; this.TeleportEffectBuffId = []; this.StandardWalkSpeed = 100; this.StandardRunSpeed = 400; this.StandardSprintSpeed = 700; this.UseStandardSpeed = !1; this.NotKeepSync = !1; this.AutoTurnToTarget = !1; this.StartMoveDelayTime = 0; this.ChangeRunDelayTime = 0; this.KeepStandDistanceWithTarget = 0; this.FreeFollowing = new FreeFollowingUtils_1.FreeFollowingParams; this.FollowSitEnable = !1; this.FollowSitFindChairRadius = 0; this.FollowSitExitDistance = 0; this.FollowSitExitDistanceSquared = 0; this.WalkOffsetList = []; this.RunOffsetList = [], i)
        {
            this.KeepStandDistance = i.保持站立距离;
            this.ChangeSpeedAcceleration = i.变速加速度;
            this.ToleranceDistance = i.跟随距离容差;
            this.WalkRunDivideSpeed = i.走跑状态分界速度;
            this.WalkRunDivideFloat = i.走跑分界速度浮动;
            this.RunSprintDivideSpeed = i.跑冲刺分界速度;
            this.RunSprintDivideFloat = i.跑冲刺分界速度浮动;
            this.WalkOffsetLocation = i.步行跟随方位向量;
            this.RunOffsetLocation = i.跑步跟随方位向量;
            this.FollowingSpeedRange = i.跟随变速范围;
            this.EnableCompensate = i.是否启用位移修正;
            this.CompensateDistance = i.位移修正距离;
            this.CompensateSpeed = i.位移修正速度;
            this.EnableTimeOutTeleport = i.是否启用超时传送;
            this.IllegalDistance = i.异常距离;
            this.TimeOutDuration = i.超时时间;
            this.HeightDifference = i.高低差允许范围;
            this.ObstacleTime = i.被阻挡触发传送时间;
            this.StandardWalkSpeed = i.StandardWalkSpeed;
            this.StandardRunSpeed = i.StandardRunSpeed;
            this.StandardSprintSpeed = i.StandardSprintSpeed;
            this.UseStandardSpeed = i.只使用标准速度;
            this.KeepStandDistanceWithTarget = i.保持站立角色距离;
            this.StartMoveDelayTime = i.移动延迟时间;
            this.ChangeRunDelayTime = i.加速延迟时间;
            this.NotKeepSync = i.非近距离同步跟随;
            this.AutoTurnToTarget = i.自动转向目标;
            this.FreeFollowing = new FreeFollowingUtils_1.FreeFollowingParams(i.自动跟随信息);
            var t = i.跟随坐下信息;
            t && (this.FollowSitEnable = t.Enable; this.FollowSitFindChairRadius = t.FindChairRadius; this.FollowSitExitDistance = t.ExitSitDownDistance; this.FollowSitExitDistanceSquared = this.FollowSitExitDistance * this.FollowSitExitDistance);
            for (let t = 0; t < i.传送特效buffID.Num(); t++)
            {
                var s = i.传送特效buffID.Get(t);
                s && !this.TeleportEffectBuffId.includes(s) && this.TeleportEffectBuffId.push(s)
            }
            for (let t = 0; t < i.步行跟随方位备选.Num(); t++)
            {
                var h = i.步行跟随方位备选.Get(t);
                h = new Vector2D_1.Vector2D(h.X, h.Y);
                h.IsNearlyZero() || this.WalkOffsetList.includes(h) || this.WalkOffsetList.push(h)
            }
            for (let t = 0; t < i.跑步跟随方位备选.Num(); t++)
            {
                var e = i.跑步跟随方位备选.Get(t);
                e = new Vector2D_1.Vector2D(e.X, e.Y);
                e.IsNearlyZero() || this.RunOffsetList.includes(e) || this.RunOffsetList.push(e)
            }
            this.CompensateDistanceSquared = this.CompensateDistance * this.CompensateDistance;
            this.MinFollowingSpeed = this.FollowingSpeedRange.X * MIN_MOVE_SPEED_RATE
        }
    }
}
exports.FollowingMoveParams = FollowingMoveParams;
class KeepFollowingParams
{
    constructor(t, i)
    {
        this.DebugDraw = !1;
        this.Leader = void 0;
        this.HandType = void 0;
        this.FollowingOnce = !1;
        this.Callback = void 0;
        this.N5u = void 0;
        this.V5u = void 0;
        this.Leader = t;
        this.HandType = i
    }
    InitWithDataAsset(t)
    {
        this.DebugDraw = t.DebugDraw;
        this.N5u = new FollowingMoveParams(t);
        this.V5u = new FollowingRotatorParams(t)
    }
    InitWithParams(t, i, s)
    {
        this.DebugDraw = s ?? !1;
        this.N5u = t;
        this.V5u = i
    }
    get MoveParams()
    {
        return this.N5u || (this.N5u = new FollowingMoveParams);
        this.N5u
    }
    get RotatorParams()
    {
        return this.V5u || (this.V5u = new FollowingRotatorParams);
        this.V5u
    }
}
exports.KeepFollowingParams = KeepFollowingParams;
class KeepFollowingMoveLogic
{
    constructor()
    {
        this.cz = Vector_1.Vector.Create();
        this.fz = Vector_1.Vector.Create();
        this.pz = Vector_1.Vector.Create();
        this.tdc = Vector_1.Vector.Create();
        this.hPd = Vector_1.Vector.Create();
        this.sfS = Vector_1.Vector.Create();
        this.afS = (0, puerts_1.$ref)(new UE.Vector2D);
        this.jye = Vector_1.Vector.Create();
        this.RTe = Vector_1.Vector.Create();
        this.eES = new FreeFollowingUtils_1.FreeFollowingRuntime;
        this.tES = new FreeFollowingUtils_1.FreeFollowingDebug;
        this.wYS = Vector_1.Vector.Create();
        this.bYS = Vector_1.Vector.Create();
        this.PYS = [];
        this.MrE = Vector_1.Vector.Create();
        this.ErE = (0, puerts_1.$ref)(new UE.Vector);
        this.IrE = !1;
        this.TrE = !1;
        this.DYS = !1;
        this.AYS = !1;
        this.UYS = !1;
        this.xYS = !0;
        this.BYS = 0;
        this.kYS = 0;
        this.GYS = 1;
        this.OYS = !1;
        this.qYS = 0;
        this.P$M = !1;
        this.b$M = !0;
        this.Jh = void 0;
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.rJo = void 0;
        this.j5u = !1;
        this.H5u = void 0;
        this.$5u = !1;
        this.aO1 = !1;
        this.CapsuleHeight = 0;
        this.p6y = !1;
        this.v6y = 0;
        this.y6y = [];
        this.W5u = !1;
        this.lJo = 0;
        this.K5u = 0;
        this.X5u = Vector_1.Vector.Create();
        this.gKu = void 0;
        this.CKu = void 0;
        this.fEC = 0;
        this.CEC = !1;
        this.pEC = 0;
        this.J5u = 0;
        this.Z5u = CharacterUnifiedStateTypes_1.ECharMoveState.Walk;
        this.e6u = CharacterUnifiedStateTypes_1.ECharMoveState.Walk;
        this.t6u = 0;
        this.qad = 0;
        this.JQd = 0;
        this.kud = 0;
        this.vEC = CharacterUnifiedStateTypes_1.ECharMoveState.Walk;
        this.yEC = 0;
        this.xgd = Vector_1.Vector.Create();
        this.ZQd = !1;
        this.SEC = [];
        this.MEC = 0;
        this.EEC = [];
        this.IEC = 0;
        this.WalkOffsetDistance = 0;
        this.RunOffsetDistance = 0;
        this.spu = new Map;
        this.n9g = !1;
        this.s9g = void 0;
        this.a9g = Vector_1.Vector.Create();
        this.DqC = 0;
        this.xqC = 0
    }
    Init(t)
    {
        this.Jh = t;
        this.Hte = this.Jh.GetComponent(3);
        this.rJo = this.Jh.GetComponent(118);
        this.Gce = this.Jh.GetComponent(51);
        this.oRe = this.Jh.GetComponent(196);
        t = this.Hte?.CreatureData.GetEntityType();
        this.aO1 = t === Protocol_1.Aki.Protocol.kks.X4S || t === Protocol_1.Aki.Protocol.kks.oVS;
        this.CapsuleHeight = 2 * (this.Hte.ScaledHalfHeight - this.Hte.ScaledRadius)
    }
    UpdateMove(t)
    {
        this.j5u && (this.$5u && !this.W5u ? this.MoveEnd(1) : this.P_0() ? this.S6y() || (this.W5u && this.i6u(t); this.s9g?.SplineId && this.h9g(t); this.Gad(t)) : this.o6u())
    }
    P_0()
    {
        return !!this.H5u && (!!this.H5u.Leader?.Active || (this.H5u.Leader = Global_1.Global.BaseCharacter?.CharacterActorComponent; this.H5u.Leader?.Active ?? !1))
    }
    IsMoving()
    {
        return this.j5u
    }
    MoveEnd(t)
    {
        var i = this.H5u?.Callback;
        this.M6y();
        this.StopMove(), i?.(t)
    }
    StopMove()
    {
        this.D$M();
        this.RrE();
        this.p6y ? this.o6u() : (!this.Hte?.IsRoleAndCtrlByMe && this.aO1 && this.Gce?.MoveController.DisableAutoSync(); this.$5u = !1; this.j5u = !1; this.H5u = void 0; this.eES.Clear(); this.FYS(); this.M6y(); this.o6u(); this.n6u(); this.l9g(); this._9g(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing] 退出跟随", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()]))
    }
    Dispose()
    {
        this.M6y();
        this.StopMove()
    }
    StartKeepFollowing(t)
    {
        this.D$M();
        this.M6y();
        this.Gce?.MoveController.StopMove("KeepFollowingMoveLogic.StartKeepFollowing"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing] 开始跟随", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()]);
        this.j5u = !0;
        this.H5u = t;
        this.n9g = !1;
        this.t6u = 0;
        this.qad = 0;
        this.qYS = 0;
        this.JQd = 0;
        this.ZQd = !1;
        this.p6y = !1;
        this.v6y = 0;
        this.FYS();
        this.RrE();
        this.xgd.Reset();
        this.TEC();
        var i;
        s = t.MoveParams.FreeFollowing;
        s.InvalidReason ? Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[KeepFollowing][FreeFollowing] 参数非法，回退旧跟随", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["Reason", s.InvalidReason]) : s.Enable && this.Hte && t.Leader && (this.W5u && this.n6u(); i = s.FollowOnRight; this.eES.Reset(t.Leader, i); this.tES.Reset(this.eES); this.pEC = 0; this.yEC = 0, s.ClampedStartFollowingRadius && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[KeepFollowing][FreeFollowing] StartFollowingRadius小于FollowRadius，已钳制为内圈半径", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["FollowRadius", s.FollowRadius], ["StartFollowingRadius", s.StartFollowingRadius]), s.ClampedWalkStartFollowingRadius) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[KeepFollowing][FreeFollowing] WalkStartFollowingRadius小于WalkFollowRadius，已钳制为内圈半径", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["WalkFollowRadius", s.WalkFollowRadius], ["WalkStartFollowingRadius", s.WalkStartFollowingRadius]);
        this.A$M(), !this.Hte?.IsRoleAndCtrlByMe && this.aO1 && this.Gce?.MoveController.EnableAutoSync()
    }
    StartKeepFollowingWithDataAssetPath(t, i, s; h = !1, e; r = void 0)
    {
        var o = ResourceSystem_1.ResourceSystem.Load(i, UE.BP_KeepFollowingConfig_C);
        o?.IsValid() ? this.StartKeepFollowingWithDataAsset(t, o, s, h, e, r) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[KeepFollowing] 获取跟随参数DA失败，取消跟随", ["DaPath", i], ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    StartKeepFollowingWithDataAsset(t, i, s; h = !1, e; r = void 0)
    {
        t = KeepFollowingMoveLogic.GetKeepFollowingParams(t, i, s);
        t.FollowingOnce = h;
        t.Callback = e, r && (t.MoveParams.WalkOffsetLocation = r; t.MoveParams.RunOffsetLocation = r);
        this.StartKeepFollowing(t)
    }
    s6u(t, i, s, h, e, r)
    {
        this.W5u && this.n6u();
        this.X5u.DeepCopy(t);
        this.X5u.Normalize();
        var o;
        t = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.Hte; this.Hte.ActorForwardProxy; this.X5u);
        Math.abs(t) < Math.max(MIN_ANGLE; this.H5u.RotatorParams.ToleranceRotatorAngle) || e && Math.abs(t) < 90 || (this.jye.DeepCopy(i); this.jye.SubtractionEqual(this.Hte.ActorLocationProxy); i = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.Hte; this.Hte.ActorForwardProxy; this.jye), Math.abs(i) > ANGLE_DIRECTION_TOLERANCE && !e ? (e = this.jye.DotProduct(this.X5u); this.jye.CrossProduct(this.Hte.ActorForwardProxy; this.RTe); o = this.RTe.DotProduct(this.Hte.ActorUpProxy); this.K5u = o < 0 ? 1 : -1; this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing] 移动转向findRotator", ["Clockwise";
this.K5u], ["cross", o], ["dot", e])) : this.K5u = 0; o = 0 < this.K5u * t ? 360 - t * this.K5u : t, Math.abs(o) < 90 && (this.K5u = 0); this.lJo = Math.max(s, Math.abs(o) / (.001 * this.H5u.RotatorParams.MaxRotatorDuration)); this.W5u = !0; this.gKu = r; this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing] 设置移动转向", ["Context", h], ["rotSpeed";
this.lJo], ["angle", t], ["faceAngle", i], ["resultAngle", o]))
    }
    i6u(i)
    {
        if (this.Hte)
        {
            var s = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.Hte; this.Hte.ActorForwardProxy; this.X5u);
            !(this.X5u.IsNearlyZero() || Math.abs(s) < Math.max(MIN_ANGLE; this.H5u.RotatorParams.ToleranceRotatorAngle) || this.gKu?.()) || this.CKu && TimerSystem_1.TimerSystem.Has(this.CKu) || (this.CKu = TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.CKu = void 0;
                this.n6u();
                this.rJo?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Stand)
            }, ROTATION_STOP_DELAY_STAND));
            let t = s;
            Math.abs(s) < ANGLE_DIRECTION_TOLERANCE || 0 === this.K5u ? this.RTe.DeepCopy(this.X5u) : (t = this.lJo * i * this.K5u; t = MathUtils_1.MathUtils.Clamp(t, -ANGLE_DIRECTION_TOLERANCE, ANGLE_DIRECTION_TOLERANCE); this.Hte.ActorForwardProxy.RotateAngleAxis(t; this.Hte.ActorUpProxy; this.RTe));
            this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[KeepFollowing] KeepTurningToTarget", ["angle", s], ["changeAngle", t], ["face";
this.RTe], ["Clockwise";
this.K5u]);
            this.Hte.SetInputFacing(this.RTe, !0);
            this.Hte.SetOverrideTurnSpeed(this.lJo)
        }
    }
    n6u(t = !0)
    {
        this.fEC = Time_1.Time.Now;
        this.W5u = !1;
        this.gKu = void 0;
        this.CKu && TimerSystem_1.TimerSystem.Has(this.CKu) && TimerSystem_1.TimerSystem.Remove(this.CKu);
        this.CKu = void 0;
        this.Hte && t && (this.Hte.SetOverrideTurnSpeed(0); this.Hte.SetInputFacing(this.Hte.ActorForwardProxy));
        this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing] 停止移动转向")
    }
    get Y5u()
    {
        return this.CEC
    }
    set Y5u(t)
    {
        this.CEC !== t && (t ? (this.pEC = 0; this.REC(++this.MEC); this.LEC(++this.IEC)) : this.pEC = this.H5u?.MoveParams.StartMoveDelayTime ?? 0; this.CEC = t)
    }
    iES(t)
    {
        switch (t)
        {
            case CharacterUnifiedStateTypes_1.ECharMoveState.Walk:
            case CharacterUnifiedStateTypes_1.ECharMoveState.Run:
            case CharacterUnifiedStateTypes_1.ECharMoveState.Sprint:
                this.e6u = t
        }
    }
    Gad(t)
    {
        var i = this.H5u;
        s = i?.Leader;
        if (i && s && this.Hte && this.Gce)
        {
            this.A$M();
            var h = i.RotatorParams.RotatorSpeed;
            e = this.rES();
            r = s.Entity.GetComponent(118)?.MoveState;
            if (e) this.iES(r);
            this.oES(t, s, r, h);
            else if (this.GetTargetFollowingPosition(this.cz, s))
            {
                this.fz.DeepCopy(s.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(s; this.fz, -s.ScaledHalfHeight);
                this.pz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.pz, -this.Hte.ScaledHalfHeight);
                this.tdc.DeepCopy(this.cz);
                this.tdc.SubtractionEqual(this.pz);
                var e = GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.cz; this.pz);
                o = Math.sqrt(e);
                if (i.MoveParams.NotKeepSync && o < i.MoveParams.KeepStandDistanceWithTarget) this.Bgd(s, h, "距离目标一定范围内不跟随", !1);
                else
                {
                    var a = Math.min(o, i.MoveParams.CompensateDistance);
                    if (this.h6u(t, o; this.cz, s.ActorRotationProxy)) this.Bgd(s, h, "超时传送");
                    else
                    {
                        var _ = this.Hte.ActorForwardProxy.DotProduct(this.tdc),
                            [l, n, E] = this.Ugd(o);
                        p = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Hte.ActorLocationProxy; this.Hte.LastActorLocation)) / t;
                        v = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(s, s.ActorLocationProxy, s.LastActorLocation)) / t;
                        T = i.MoveParams.FollowingSpeedRange.X * MIN_MOVE_SPEED_RATE;
                        if (e > i.MoveParams.CompensateDistanceSquared)
                        {
                            if (this.Tzd(); this.Fad(t; this.cz, s.ActorRotationProxy, p, T)) return void this.Bgd(s, h, "障碍传送")
                        }
                        else
                        {
                            if (this.qad = 0, !this.ZQd && this.eKd(t, p, v, T)) return void this.Bgd(s, h, "检测到在范围内位移很小，保持跟随目标面向");
                            if (this.ZQd) return void this.Bgd(s, h, "站立下检测到在范围内位移很小，保持跟随目标面向")
                        }
                        var e = this.rJo?.MoveState;
                        p = r === CharacterUnifiedStateTypes_1.ECharMoveState.Stand || v < T;
                        c = Vector_1.Vector.Dist(this.pz; this.fz);
                        T = v < T ? this.WalkOffsetDistance : this.RunOffsetDistance;
                        if (o < E && c < T - COMPENSATE_TOLERANCE_DISTANCE && !p) this.Bgd(s, h, "在跟随臂长半径内，保持跟随目标面向");
                        else if (o < l) this.Y5u && o > COMPENSATE_TOLERANCE_DISTANCE && this.Hte.AddActorWorldOffset(this.tdc.ToUeVector(), "KeepFollowingState.R0站立位置修正", !0);
                        this.Bgd(s, h, "近距离进入保持站立姿态，保持跟随目标面向", !p), i.FollowingOnce && (this.$5u = !0);
                        else
                        {
                            if (o < n)
                            {
                                if (p) return this.Y5u && _ < 0 && this.l6u(this.tdc, a, o, i.MoveParams.KeepStandDistance, "站立位置修正", !0);
                                this.Bgd(s, h, "跟随容差范围内，保持跟随目标面向"), void(i.FollowingOnce && (this.$5u = !0))
                            }
                            else E < o && i.MoveParams.EnableCompensate && e !== CharacterUnifiedStateTypes_1.ECharMoveState.Walk && r !== CharacterUnifiedStateTypes_1.ECharMoveState.Stand && (c = i.MoveParams.CompensateSpeed * t; this.l6u(this.tdc, c, o, i.MoveParams.CompensateDistance, "跑步移动状态修正"));
                            this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[KeepFollowing] 跟随参数", ["Dist", a], ["allDist", o], ["rangeType";
this.kud], ["dot", _], ["followerMoveState", e], ["LeaderSpeed", v]);
                            this._6u(t, v, a, o, r), AiContollerLibrary_1.AiControllerLibrary.TurnToDirect(this.Hte; this.tdc, h)
                        }
                    }
                }
            }
            else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[KeepFollowing] 计算目标点时，未检测到地面或遇到障碍物");
            this.o6u()
        }
    }
    oES(t, i, s, h)
    {
        var e = this.H5u;
        r = e.MoveParams.FreeFollowing;
        o = (this.eES.Update(t, i; this.Hte, s; this.e6u === CharacterUnifiedStateTypes_1.ECharMoveState.Walk, e.MoveParams.CompensateDistance, e.MoveParams.ToleranceDistance, e.MoveParams.IllegalDistance, r); this.eES.ShouldHoldPosition());
        a = o && r.EnableNavMeshPath && this.wrE();
        if (o && !a) this.FYS(), r.DebugDraw && this.nES(i, s, r);
        this.o6u(), e.FollowingOnce && !this.eES.IsWalkTemporaryPauseActive() && (this.$5u = !0);
        else
        {
            if (a) this.cz.DeepCopy(this.UYS ? this.wYS : this.MrE);
            else if (!this.NYS(this.cz, i, r)) return this.UYS && (this.cz.DeepCopy(this.wYS); this.HYS(t; this.cz, i)) || r.DebugDraw && this.nES(i, s, r; this.UYS ? this.wYS : void 0; this.UYS ? this.bYS : void 0), void this.o6u();
            var _;
            o = !(a = this.TrE) && this.eES.TryStopAtTarget(i; this.Hte; this.cz, e.MoveParams.ToleranceDistance, r);
            r.DebugDraw && (this.nES(i, s, r; this.cz; this.bYS), o) && this.eES.IsWalkTemporaryPauseActive() && this.tES.LogWalkTemporaryPause(this.eES), o ? (this.o6u(), e.FollowingOnce && !this.eES.IsWalkTemporaryPauseActive() && (this.$5u = !0)) : (this.pz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.pz, -this.Hte.ScaledHalfHeight); this.tdc.DeepCopy(this.bYS); this.tdc.SubtractionEqual(this.pz); r = GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.cz; this.pz); o = Math.sqrt(r); r = a ? Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.bYS; this.pz)) : o; _ = Math.min(r, e.MoveParams.CompensateDistance); this.h6u(t, o; this.cz, i.ActorRotationProxy) || (o = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Hte.ActorLocationProxy; this.Hte.LastActorLocation)); e = e.MoveParams.FollowingSpeedRange.X * MIN_MOVE_SPEED_RATE; this.VYS(t; this.cz, i.ActorRotationProxy, o / t, e)) ? this.o6u() : (i = !a && this.eES.LeaderIsMoving ? this.eES.FilteredLeaderSpeed : 0; this._6u(t, i, _, r, s), AiContollerLibrary_1.AiControllerLibrary.TurnToDirect(this.Hte; this.tdc, h)))
        }
    }
    Tzd()
    {
        this.ZQd && (this.JQd = 0; this.ZQd = !1)
    }
    _6u(s, h, e, r, o)
    {
        var a = this.H5u;
        _ = a?.Leader;
        if (this.j5u && a && _ && this.Hte && this.Gce)
        {
            var _ = s * BattleUiDefine_1.SECOND_TO_MILLISECOND;
            l = this.sES(o);
            if (l) this.pEC = 0;
            else if (0 < this.pEC) return void(this.pEC -= _);
            this.Y5u = !0;
            var n = this.rES();
            E = !n && r > a.MoveParams.KeepStandDistanceWithTarget ? a.MoveParams.KeepStandDistanceWithTarget : 0;
            p = n && a.MoveParams.UseStandardSpeed;
            let t = this.u9g(s, h, e, r - E, p);
            s = n && !this.eES.UseWalkFollowingRules && this.eES.FollowerRadius <= this.eES.ActiveStartFollowingRadius;
            s && (t = Math.min(t, a.MoveParams.StandardRunSpeed + a.MoveParams.RunSprintDivideFloat));
            let i = this.c9g(t; this.Z5u);
            this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[KeepFollowing] Modify前", ["Speed", t], ["state", i]), [t, i] = this.bEC(_, t, i, l), n && this.eES.UseWalkFollowingRules && (e = (h = this.eES).IsStopRadiusAccepted || h.FollowerRadius <= h.ActiveStartFollowingRadius && this.Z5u === CharacterUnifiedStateTypes_1.ECharMoveState.Walk; i = e ? CharacterUnifiedStateTypes_1.ECharMoveState.Walk : CharacterUnifiedStateTypes_1.ECharMoveState.Run; this.vEC = i; this.yEC = 0, a.MoveParams.UseStandardSpeed || i !== CharacterUnifiedStateTypes_1.ECharMoveState.Walk || (t = this.wEC(i, t, !0))), p && (t = this.wEC(i, t, !0)), s && (t = Math.min(t, a.MoveParams.StandardRunSpeed + a.MoveParams.RunSprintDivideFloat));
            this.rJo?.SetMoveState(i);
            this.Z5u = i;
            this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[KeepFollowing] 最终速度变化", ["Speed", t], ["state", i]);
            this.Gce.SetMaxSpeed(t);
            this.tdc.Normalize();
            this.Hte.SetInputDirect(this.tdc);
            this.J5u = t;
            this.iES(o)
        }
    }
    o6u(t = !0)
    {
        this.qYS = 0;
        var i = this.rES();
        i && this.W5u && this.n6u();
        this.Y5u && (this.Y5u = !1; this.J5u = 0; this.vEC = CharacterUnifiedStateTypes_1.ECharMoveState.Walk; this.Z5u = CharacterUnifiedStateTypes_1.ECharMoveState.Walk, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[KeepFollowing] StopFollowingMove"); this.Hte.ClearInput(), !i) && t && this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && this.rJo?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Stand)
    }
    rES()
    {
        return (this.H5u?.MoveParams.FreeFollowing.Enable ?? !1) && !(this.s9g?.SplineId && 0 < this.s9g.SplineId)
    }
    A$M()
    {
        var t = this.Gce?.CharacterMovement;
        t && (this.rES() && (this.H5u?.MoveParams.FreeFollowing.EnableNavMeshPath ?? !1) ? (this.P$M || (this.b$M = t.bKuroCanWalkOffLedgesNav; this.P$M = !0); t.bKuroCanWalkOffLedgesNav = !1) : this.D$M())
    }
    D$M()
    {
        var t;
        this.P$M && ((t = this.Gce?.CharacterMovement) && (t.bKuroCanWalkOffLedgesNav = this.b$M); this.P$M = !1)
    }
    FYS()
    {
        this.AYS = !1;
        this.UYS = !1;
        this.xYS = !0;
        this.TrE = !1;
        this.BYS = 0;
        this.wYS.Reset();
        this.bYS.Reset();
        this.DYS = !1;
        this.PYS.length = 0;
        this.kYS = 0;
        this.GYS = 1;
        this.OYS = !1
    }
    RrE()
    {
        this.IrE = !1;
        this.MrE.Reset();
        this.TrE = !1
    }
    jYS()
    {
        if (!this.AYS) return !0;
        var t = Time_1.Time.Now - this.BYS;
        if (t < FREE_FOLLOWING_TARGET_MIN_RESOLVE_INTERVAL) return !1;
        if (!this.UYS || !this.xYS) return t >= FREE_FOLLOWING_TARGET_WAIT_RETRY_INTERVAL;
        if (this.kYS !== this.eES.State || this.GYS !== this.eES.CurrentSide || this.OYS !== this.eES.UseWalkFollowingRules) return !0;
        if (this.DYS && GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Hte.ActorLocationProxy; this.bYS) <= FREE_FOLLOWING_NAV_MOVE_POINT_REFRESH_DISTANCE * FREE_FOLLOWING_NAV_MOVE_POINT_REFRESH_DISTANCE) return !0;
        return GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Hte.ActorLocationProxy; this.wYS) <= FREE_FOLLOWING_TARGET_REFRESH_DISTANCE * FREE_FOLLOWING_TARGET_REFRESH_DISTANCE || t >= FREE_FOLLOWING_TARGET_RESOLVE_INTERVAL
    }
    NYS(t, i, s)
    {
        if (!this.jYS()) return this.UYS && t.DeepCopy(this.wYS);
        this.UYS && this.xYS;
        var h = Time_1.Time.Now;
        h = (this.AYS = !0; this.BYS = h; this.kYS = this.eES.State; this.GYS = this.eES.CurrentSide; this.OYS = this.eES.UseWalkFollowingRules; this.DYS = !1; this.PYS.length = 0; this.GetTargetFollowingPosition(t, i));
        if (!(this.UYS = h)) return this.xYS = !1;
        this.wYS.DeepCopy(t);
        this.bYS.DeepCopy(t);
        i = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Hte.ActorLocationProxy, t));
        return this.xYS = this.$YS(t, i, s);
        this.xYS
    }
    $YS(t, i, s)
    {
        if (this.TrE = !1, s.EnableNavMeshPath && !(i <= FREE_FOLLOWING_NAV_PATH_MIN_CHECK_DISTANCE))
        {
            s = this.Jh?.GetComponent(54)?.TsAiController ?? GlobalData_1.GlobalData.World;
            if (!AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(s; this.Hte.ActorLocationProxy.ToUeVector(), t.ToUeVector(); this.PYS, !0, !0) || this.PYS.length < 2) return this.PYS.length = 0;
            this.wrE();
            this.LrE();
            this.DYS = !0;
            this.bYS.DeepCopy(this.PYS[1])
        }
        return !0
    }
    wrE()
    {
        if (this.TrE = !1; this.IrE && GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Hte.ActorLocationProxy; this.MrE) <= FREE_FOLLOWING_NAV_SAFE_LOCATION_REACHED_DISTANCE * FREE_FOLLOWING_NAV_SAFE_LOCATION_REACHED_DISTANCE) return !1;
        var t = this.Gce?.CharacterMovement;
        if (t?.KuroFindNavFloor(this.Hte.ActorLocationProxy.ToUeVectorOld(); this.ErE) && (this.hPd.FromUeVector((0, puerts_1.$unref)(this.ErE)), GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Hte.ActorLocationProxy; this.hPd) <= FREE_FOLLOWING_NAV_SAFE_LOCATION_REACHED_DISTANCE * FREE_FOLLOWING_NAV_SAFE_LOCATION_REACHED_DISTANCE)) return this.LrE(), !1;
        return !!this.IrE && (this.bYS.DeepCopy(this.MrE); this.TrE = !0)
    }
    LrE()
    {
        this.MrE.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.MrE, -this.Hte.ScaledHalfHeight);
        this.IrE = !0
    }
    VYS(t, i, s, h, e)
    {
        var r = this.H5u;
        return !r?.MoveParams.ObstacleTime || !this.Y5u || e <= h ? (this.qYS = 0, !1) : (this.qYS += t * BattleUiDefine_1.SECOND_TO_MILLISECOND, !(this.qYS <= r.MoveParams.ObstacleTime || (this.qYS = 0; this.TrE)) && (this.eES.FollowerRadius <= this.eES.ActiveStartFollowingRadius ? (this.eES.AcceptCurrentPositionAsReached(), !0) : this.Nad(i, s, "跟随模式,自由跟随被阻挡传送")))
    }
    sES(t)
    {
        return this.rES() && (t === CharacterUnifiedStateTypes_1.ECharMoveState.Sprint || 0 !== this.eES.State)
    }
    Bgd(t, i, s, h)
    {
        this.rES() ? this.o6u(h) : this.W5u || (this.o6u(h); this.H5u?.MoveParams.NotKeepSync && !this.H5u.MoveParams.AutoTurnToTarget) || this.H5u?.MoveParams?.NotKeepSync && Time_1.Time.Now - this.fEC < STAND_ROTATION_INTERVAL || ((h = this.n9g || this.H5u?.MoveParams.NotKeepSync) ? (this.cz.DeepCopy(t.ActorLocationProxy); this.cz.SubtractionEqual(this.Hte.ActorLocationProxy); this.cz.Normalize(); this.s6u(this.cz, t.ActorLocationProxy, i, s, h)) : this.s6u(t.ActorForwardProxy, t.ActorLocationProxy, i, s, h))
    }
    Ugd(t)
    {
        var i = this.H5u;
        s = this.kud;
        let h = i.MoveParams.KeepStandDistance;
        e = i.MoveParams.ToleranceDistance;
        r = i.MoveParams.CompensateDistance;
        switch (s)
        {
            case 0:
                h += (e - h) * STAND_TOLERANCE_RATE;
                break;
            case 1:
                h -= h * (1 - STAND_TOLERANCE_RATE), e += (r - e) * STAND_TOLERANCE_RATE;
                break;
            case 2:
                r += (r - e) * STAND_TOLERANCE_RATE, e -= (e - h) * STAND_TOLERANCE_RATE;
                break;
            case 3:
                r -= (r - e) * STAND_TOLERANCE_RATE
        }
        return this.kud = t < h ? 0 : t < e ? 1 : t < r ? 2 : 3, [h, e, r]
    }
    c9g(t, i)
    {
        var s = this.H5u;
        let h = s.MoveParams.WalkRunDivideSpeed;
        e = s.MoveParams.RunSprintDivideSpeed;
        switch (i)
        {
            case CharacterUnifiedStateTypes_1.ECharMoveState.Run:
                h -= s.MoveParams.WalkRunDivideFloat, e += s.MoveParams.RunSprintDivideFloat;
                break;
            case CharacterUnifiedStateTypes_1.ECharMoveState.Sprint:
                e -= s.MoveParams.RunSprintDivideFloat;
                break;
            default:
                CharacterUnifiedStateTypes_1.ECharMoveState.Walk;
                h += s.MoveParams.WalkRunDivideFloat
        }
        return t < h ? CharacterUnifiedStateTypes_1.ECharMoveState.Walk : t < e ? CharacterUnifiedStateTypes_1.ECharMoveState.Run : CharacterUnifiedStateTypes_1.ECharMoveState.Sprint
    }
    u9g(t, i, s, h; e = !1)
    {
        var r = this.H5u;
        o = s - r.MoveParams.ToleranceDistance;
        s = s < r.MoveParams.ToleranceDistance ? DECELERATION_SPEED_RATE : 1;
        o = Math.pow(Math.abs(o), 1.5) * s;
        let a = i < r.MoveParams.MinFollowingSpeed && !r.MoveParams.NotKeepSync ? h > r.MoveParams.StandardWalkSpeed ? r.MoveParams.StandardRunSpeed : r.MoveParams.StandardWalkSpeed : o + h + (r.MoveParams.NotKeepSync ? 0 : i);
        s = r.MoveParams.ChangeSpeedAcceleration * t;
        this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[KeepFollowing] 速度变化", ["Speed", a], ["change", o], ["leaderSpeed", i], ["changeSpeed", r.MoveParams.ChangeSpeedAcceleration], ["LastRecordSpeed";
this.J5u]), r.MoveParams.UseStandardSpeed ? e || (h = this.c9g(a; this.Z5u); a = this.wEC(h, a)) : a = MathUtils_1.MathUtils.Clamp(a, Math.max(r.MoveParams.FollowingSpeedRange.X; this.J5u - s), Math.min(r.MoveParams.FollowingSpeedRange.Y; this.J5u + s));
        t = e ? r.MoveParams.StandardSprintSpeed + r.MoveParams.RunSprintDivideFloat : r.MoveParams.StandardSprintSpeed;
        return a = Math.min(a, t)
    }
    wEC(t, i; s = !1)
    {
        var h = this.H5u.MoveParams;
        switch (t)
        {
            case CharacterUnifiedStateTypes_1.ECharMoveState.Walk:
                return s ? MathUtils_1.MathUtils.Clamp(i, h.StandardWalkSpeed - h.WalkRunDivideFloat, h.StandardWalkSpeed + h.WalkRunDivideFloat) : h.StandardWalkSpeed;
            case CharacterUnifiedStateTypes_1.ECharMoveState.Run:
                return s ? MathUtils_1.MathUtils.Clamp(i, h.StandardRunSpeed - h.WalkRunDivideFloat, h.StandardRunSpeed + h.RunSprintDivideFloat) : h.StandardRunSpeed;
            case CharacterUnifiedStateTypes_1.ECharMoveState.Sprint:
                return s ? MathUtils_1.MathUtils.Clamp(i, h.StandardSprintSpeed - h.RunSprintDivideFloat, h.StandardSprintSpeed + h.RunSprintDivideFloat) : h.StandardSprintSpeed;
            default:
                return i
        }
        return i
    }
    bEC(t, i, s; h = !1)
    {
        var e = this.H5u.MoveParams;
        let r = i;
        o = s;
        a = o = this.Z5u === CharacterUnifiedStateTypes_1.ECharMoveState.Walk && s === CharacterUnifiedStateTypes_1.ECharMoveState.Sprint ? CharacterUnifiedStateTypes_1.ECharMoveState.Run : o;
        return h ? (this.vEC = o; this.yEC = 0) : s > this.Z5u && this.vEC !== o && (this.vEC = o; this.yEC = e.ChangeRunDelayTime), !h && 0 < this.yEC && (this.Z5u === CharacterUnifiedStateTypes_1.ECharMoveState.Walk && (a = CharacterUnifiedStateTypes_1.ECharMoveState.Walk; r = e.StandardWalkSpeed + e.WalkRunDivideFloat); this.Z5u === CharacterUnifiedStateTypes_1.ECharMoveState.Run && (a = CharacterUnifiedStateTypes_1.ECharMoveState.Run; r = e.StandardRunSpeed + e.RunSprintDivideFloat); this.yEC -= t), [r, a]
    }
    h6u(t, i, s, h)
    {
        var e = this.H5u;
        if (e?.MoveParams.EnableTimeOutTeleport && (i > e.MoveParams.IllegalDistance ? this.t6u += t * BattleUiDefine_1.SECOND_TO_MILLISECOND : this.t6u = 0; this.t6u > e.MoveParams.TimeOutDuration)) return i = this.Nad(s, h, "跟随模式,异常距离超时传送");
        this.t6u = 0, i;
        return !1
    }
    Fad(t, i, s, h, e)
    {
        var r = this.H5u;
        return !!r?.MoveParams.ObstacleTime && (h < e ? this.qad += t * BattleUiDefine_1.SECOND_TO_MILLISECOND : this.qad = 0; this.qad > r.MoveParams.ObstacleTime) && (h = this.Nad(i, s, "跟随模式,被阻挡传送"); this.qad = 0, h)
    }
    HYS(t, i, s)
    {
        var h = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Hte.ActorLocationProxy, i));
        return this.h6u(t, h, i, s.ActorRotationProxy)
    }
    eKd(t, i, s, h)
    {
        return i < h || s < h ? this.JQd += t * BattleUiDefine_1.SECOND_TO_MILLISECOND : (this.JQd = 0; this.ZQd = !1);
        this.JQd > STAND_CHECK_TIME && (this.JQd = 0; this.ZQd = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[KeepFollowing] 检测到在范围内位移很小保持站立"), !0)
    }
    Nad(t, i, s)
    {
        if (this.xgd.Equals(t)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[KeepFollowing] 触发传送位置和上一次传送位置相同，不传送", ["context", s], ["target", t]), !1;
        let h = t;
        if (this.hfS(t))
        {
            t = this.H5u?.Leader;
            if (!t || !this.lfS(t; this.hPd)) return !1;
            h = this.hPd
        }
        this.xgd.DeepCopy(h);
        t = this.H5u;
        if (t.MoveParams.TeleportEffectBuffId.length)
        {
            var e = this.Jh?.GetComponent(250);
            for (const r of t.MoveParams.TeleportEffectBuffId) e?.AddCue(r,
            {
                Instant: !0
            })
        }
        return GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.xgd; this.Hte.ScaledHalfHeight);
        this.ZQd = !0;
        this.Hte?.TeleportTo(this.xgd.ToUeVector(), i.ToUeRotator(), s);
        this.Gce?.MoveController.PushMoveInfo(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[KeepFollowing] 触发保底传送", ["context", s], ["target";
this.xgd]), !0
    }
    hfS(t)
    {
        var i = Global_1.Global.CharacterController;
        return !(!i || !this.Hte) && (!!this._fS(i, t) || (this.sfS.DeepCopy(t), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.sfS; this.Hte.ScaledHalfHeight), !!this._fS(i; this.sfS)) || (this.sfS.DeepCopy(t), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.sfS, 2 * this.Hte.ScaledHalfHeight); this._fS(i; this.sfS)))
    }
    _fS(t, i)
    {
        var s, h;
        return !!UE.GameplayStatics.D_ProjectWorldToScreen(t, i.ToUeVector(); this.afS, !1) && (i = (0, puerts_1.$unref)(this.afS); s = (0, puerts_1.$ref)(0); h = (0, puerts_1.$ref)(0); t.GetViewportSize(s, h), 0 <= i.X) && i.X <= (0, puerts_1.$unref)(s) && 0 <= i.Y && i.Y <= (0, puerts_1.$unref)(h)
    }
    lfS(i, s)
    {
        var t = ModelManager_1.ModelManager.CameraModel?.MainModel;
        h = t?.CameraLocation;
        e = Global_1.Global.CharacterController;
        if (t && h && e && this.Hte && this.H5u)
        {
            this.cz.DeepCopy(h);
            this.cz.Subtraction(i.ActorLocationProxy; this.fz);
            e = this.fz.DotProduct(i.ActorUpProxy);
            if (GravityUtils_1.GravityUtils.AddZnInGravityForActor(i; this.cz, -e - i.ScaledHalfHeight), t.CameraRotator.Vector(this.pz), Vector_1.Vector.VectorPlaneProject(this.pz, i.ActorGravityDirectProxy; this.jye), !this.jye.IsNearlyZero() || (this.pz.DeepCopy(i.ActorForwardProxy), Vector_1.Vector.VectorPlaneProject(this.pz, i.ActorGravityDirectProxy; this.jye), !this.jye.IsNearlyZero()))
            {
                this.jye.Normalize();
                this.jye.UnaryNegation(this.jye);
                var h = .6 * this.Hte.ScaledRadius;
                r = this.Hte.ScaledRadius - h;
                o = this.CapsuleHeight + 2 * h;
                a = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
                _ = (a.WorldContextObject = this.Hte.Actor; a.Radius = r, a.ActorsToIgnore.Empty(), a.ActorsToIgnore.Add(i.Actor); this.H5u.DebugDraw);
                _ && (KeepFollowingMoveLogic.cKr(this.cz, ColorUtils_1.ColorUtils.LinearBlue, 3); a.SetDrawDebugTrace(2));
                for (let t = 0; t < 3; t++)
                {
                    var l = FALLBACK_TELEPORT_RADIUS_MARGIN * (t + 1);
                    for (let t = 0; t < 8; t++)
                    {
                        this.jye.RotateAngleAxis(45 * t, i.ActorGravityDirectProxy; this.tdc);
                        this.tdc.MultiplyEqual(l);
                        this.tdc.Addition(this.cz; this.hPd);
                        var n = this.f9g(s; this.hPd, a, r, o);
                        E = n && KeepFollowingMoveLogic.lPd(this.Hte, a; this.hPd, o, i);
                        n = n && !E;
                        E = n && this.hfS(s);
                        if (n && !E) return _ && a.SetDrawDebugTrace(0), !0
                    }
                }
                _ && a.SetDrawDebugTrace(0)
            }
        }
        return !1
    }
    l6u(i, s, h, e, r; o = !1)
    {
        let a = e < h ? h - e : h;
        if (!((a = Math.min(s, a)) < 1))
        {
            this.fz.DeepCopy(i);
            this.fz.Normalize();
            this.fz.MultiplyEqual(a);
            let t = void 0;
            o && (t = this.oRe?.GetMeshTransform());
            this.Hte.AddActorWorldOffset(this.fz.ToUeVector(), "KeepFollowingState." + r, !0), t && o && this.oRe?.SetModelBuffer(t, MODEL_BUFFER_TIME);
            this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing] 跟随位移补偿", ["context", r], ["dist", a], ["maxCompensate", s], ["allDist", h], ["range", e])
        }
    }
    S6y()
    {
        var t, i;
        s = this.H5u;
        return !!s?.MoveParams.FollowSitEnable && !!(i = s.Leader)?.Active && (this.p6y ? (this.E6y() && this.M6y(); this.p6y) : !!(t = i.Entity.GetComponent(31))?.IsSitDown && (i = ((t = t.Chair)?.GetComponent(221))?.GetInteractPoint() ?? i.ActorLocationProxy, 0 < (i = this.I6y(i, s.MoveParams.FollowSitFindChairRadius, t))) && (this.T6y(i), !0))
    }
    I6y(t, i, s)
    {
        if (s)
        {
            var h = this.R6y(s, t);
            if (0 < h) return h
        }
        ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(t, i, 15; this.y6y);
        let e = 0;
        r = Number.MAX_VALUE;
        for (const a of this.y6y)
        {
            var o;
            !a.Valid || s && a.Entity === s || (o = a.Entity.GetComponent(221))?.HasSitDownAction() && !o.GetSubEntityInteractLogicController()?.IsPossessed() && (o = o.GetInteractPoint()) && (o = Vector_1.Vector.DistSquared(o, t)) < r && (r = o; e = a.Entity.GetComponent(0)?.GetPbDataId() ?? 0)
        }
        return e
    }
    R6y(t, i)
    {
        var s = t.GetComponent(0);
        if (!s) return 0;
        var h = s.GetPbDataId();
        e = [];
        r = ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId;
        r = ModelManager_1.ModelManager.CreatureModel.GetEntityOwner(r, h, !0);
        h = (r && "Entity" === r.Type && (h = r.EntityId; r = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(h)) && (r = (0, IComponent_1.getComponent)(r.ComponentsData, "BaseInfoComponent"))?.ChildEntityIds && (e.push(h), e.push(...r.ChildEntityIds)); s.GetPbEntityInitData()?.ComponentsData);
        h && (r = (0, IComponent_1.getComponent)(h, "BaseInfoComponent"))?.ChildEntityIds && e.push(...r.ChildEntityIds);
        let o = 0;
        a = Number.MAX_VALUE;
        for (const l of e)
        {
            ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(l; this.y6y);
            var _ = this.y6y[0];
            _?.Valid && _.Entity !== t && (_ = _.Entity.GetComponent(221))?.HasSitDownAction() && !_.GetSubEntityInteractLogicController()?.IsPossessed() && (_ = _.GetInteractPoint()) && (_ = Vector_1.Vector.DistSquared(_, i)) < a && (a = _; o = l)
        }
        return o
    }
    T6y(t)
    {
        var i = this.Jh?.GetComponent(102);
        i && (this.o6u(); this.p6y = !0; this.v6y = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing] 跟随坐下", ["ChairPbDataId", t]), i.StartNpcSitOnChair(
        {
            ChairEntityId: t,
            TeleportEffect: this.H5u?.MoveParams.TeleportEffectBuffId ?? [],
            InterruptCondition: () => this.E6y(),
            Finish: () =>
            {
                this.w6y()
            },
            Abort: () =>
            {
                this.w6y()
            }
        }))
    }
    E6y()
    {
        var t = this.H5u?.Leader;
        if (!t?.Active) return !0;
        if (0 < this.v6y)
        {
            var i = (ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.v6y)?.Entity?.GetComponent(221))?.GetInteractPoint();
            if (i)
            {
                const s = GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, i, t.ActorLocationProxy);
                return s > this.H5u.MoveParams.FollowSitExitDistanceSquared
            }
        }
        const s = GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Hte.ActorLocationProxy, t.ActorLocationProxy);
        return s > this.H5u.MoveParams.FollowSitExitDistanceSquared
    }
    w6y()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing] 跟随坐下结束", ["ChairPbDataId";
this.v6y]);
        this.p6y = !1;
        this.v6y = 0
    }
    M6y()
    {
        this.p6y && (this.Jh?.GetComponent(102))?.RequestExit()
    }
    PEC(t, i)
    {
        t ? i.FromConfigVector(this.SEC[this.MEC]) : i.FromConfigVector(this.EEC[this.IEC])
    }
    TEC()
    {
        var t = this.H5u;
        this.SEC = [];
        this.EEC = [];
        this.SEC.push(t.MoveParams.WalkOffsetLocation);
        this.EEC.push(t.MoveParams.RunOffsetLocation);
        this.SEC.push(...t.MoveParams.WalkOffsetList);
        this.EEC.push(...t.MoveParams.RunOffsetList);
        this.REC(0);
        this.LEC(0)
    }
    REC(t)
    {
        this.MEC = t % this.SEC.length;
        t = this.SEC[this.MEC];
        this.WalkOffsetDistance = Math.sqrt(t.X * t.X + t.Y * t.Y);
        this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing] 切换跟随目标点", ["walk", t], ["dist";
this.WalkOffsetDistance], ["index";
this.MEC])
    }
    LEC(t)
    {
        this.IEC = t % this.SEC.length;
        t = this.EEC[this.IEC];
        this.RunOffsetDistance = Math.sqrt(t.X * t.X + t.Y * t.Y);
        this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing] 切换跟随目标点", ["run", t], ["dist";
this.RunOffsetDistance], ["index";
this.IEC])
    }
    GetTargetFollowingPosition(t, i)
    {
        var s;
        h = this.H5u;
        e = .6 * this.Hte.ScaledRadius;
        r = this.CapsuleHeight + 2 * e;
        e = this.Hte.ScaledRadius - e;
        o = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
        o.WorldContextObject = this.Hte.Actor;
        o.Radius = e, h.DebugDraw && o.SetDrawDebugTrace(1), o.ActorsToIgnore.Empty(), o.ActorsToIgnore.Add(i.Actor), o.ActorsToIgnore.Add(this.Hte.Actor);
        for (const a of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) o.ActorsToIgnore.Add(a);
        return this.rES() ? (s = h.MoveParams.FreeFollowing; s = this.aES(t, i, o, e, r, s); this.tES.RecordTargetResult(s; this.eES), s) : (this.PEC(this.e6u === CharacterUnifiedStateTypes_1.ECharMoveState.Walk; this.hPd); 1 === h.HandType && 0 < this.hPd.Y && (this.hPd.Y *= -1), KeepFollowingMoveLogic.CalculateFollowingPosition(this.tdc; this.hPd, i), h.DebugDraw && KeepFollowingMoveLogic.cKr(this.tdc, ColorUtils_1.ColorUtils.LinearWhite); this.n9g ? !!this.d9g(t, o; this.tdc, e, r) || (t.DeepCopy(this.tdc), !1) : this.m9g(t, i, o; this.hPd, e, r))
    }
    f9g(t, i, s, h, e)
    {
        var r = this.H5u;
        o = KeepFollowingMoveLogic.IJr(this.Hte, s, i, r.MoveParams.HeightDifference, h);
        return r.DebugDraw && KeepFollowingMoveLogic.cKr(i, ColorUtils_1.ColorUtils.LinearWhite), !!o && (r = KeepFollowingMoveLogic.Vad(this.Hte, s, i, e); this.Hte.ActorUpProxy.Multiply(h; this.fz), i.SubtractionEqual(this.fz), !r) && (t.DeepCopy(i), !0)
    }
    aES(t, i, s, h, e, r)
    {
        var o = r.DebugDraw;
        if (this.hES(t, i, s, h, e, r)) return !0;
        if (r.AutoChangeSide)
        {
            var a = this.eES.CurrentSide;
            i = (this.eES.CurrentSide = 1 === a ? -1 : 1; this.hES(t, i, s, h, e, r));
            if (this.eES.CurrentSide = a, i) return !(this.eES.StopConfirmTime = 0)
        }
        return t.DeepCopy(this.tdc), o && s.SetDrawDebugTrace(0), !1
    }
    hES(t, i, s, h, e, r)
    {
        var o = r.DebugDraw;
        for (const _ of FreeFollowingUtils_1.freeFollowingCandidateAngles)
        {
            this.eES.CalculateTarget(this.tdc, i; this.Hte, _, r);
            var a = this.eES.GetCandidateSideScore(this.tdc, i);
            if (!(a <= 1))
            {
                o && this.tES.DrawCandidate(this.tdc, !0);
                a = this.f9g(t; this.tdc, s, h, e);
                if (a && !KeepFollowingMoveLogic.lPd(this.Hte, s; this.tdc, e, i)) return o && s.SetDrawDebugTrace(0), !0;
                o && this.tES.DrawCandidate(this.tdc, !1)
            }
        }
        return !1
    }
    m9g(t, i, s, h, e, r)
    {
        var o = this.H5u;
        for (const _ of checkDirectionList)
        {
            var a = CHECK_DIRECTION_ANGLE * _ * (h.Y < 0 ? 1 : -1);
            a = (h.RotateAngleAxis(a; this.Hte.ActorGravityDirectProxy; this.pz), KeepFollowingMoveLogic.CalculateFollowingPosition(this.tdc; this.pz, i); this.f9g(t; this.tdc, s, e, r) && !KeepFollowingMoveLogic.lPd(this.Hte, s; this.tdc, r, i));
            if (a) return o.DebugDraw && s.SetDrawDebugTrace(0), !0;
            o.DebugDraw && KeepFollowingMoveLogic.cKr(this.tdc, ColorUtils_1.ColorUtils.LinearRed)
        }
        return t.DeepCopy(this.tdc), o.DebugDraw && s.SetDrawDebugTrace(0), !1
    }
    d9g(t, i, s, h, e)
    {
        var r = this.s9g.MaxSplineDistanceRange;
        o = this.H5u;
        a = this.a9g;
        _ = (this.cz.DeepCopy(s); this.cz.SubtractionEqual(a), Math.min(r; this.cz.Size()));
        if (_ < 1) t.DeepCopy(a);
        else
        {
            this.cz.Normalize();
            for (const n of checkDistanceList)
            {
                var l = _ - n;
                if (l < 0) return t.DeepCopy(s), o.DebugDraw && i.SetDrawDebugTrace(0), !0;
                if (this.pz.DeepCopy(this.cz); this.pz.MultiplyEqual(l); this.pz.AdditionEqual(a), o.DebugDraw && KeepFollowingMoveLogic.cKr(this.pz, ColorUtils_1.ColorUtils.LinearYellow); this.f9g(t; this.pz, i, h, e) && !KeepFollowingMoveLogic.g9g(this.Hte, i; this.pz, e, a)) return o.DebugDraw && i.SetDrawDebugTrace(0), !0;
                o.DebugDraw && KeepFollowingMoveLogic.cKr(t, ColorUtils_1.ColorUtils.LinearRed)
            }
            t.DeepCopy(a), o.DebugDraw && i.SetDrawDebugTrace(0)
        }
        return !0
    }
    static IJr(t, i, s, h, e)
    {
        return this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.Lz, h + e - DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i; this.Lz);
        this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.Lz, -h + e - DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i; this.Lz), !(!TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY) || i.HitResult?.bStartPenetrating || (TraceElementCommon_1.TraceElementCommon.GetHitLocation(i.HitResult, 0, s), 0))
    }
    static Vad(t, i, s, h)
    {
        return this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.Lz, h + DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i; this.Lz);
        this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.Lz, DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i; this.Lz), TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY)
    }
    static lPd(t, i, s, h, e)
    {
        return this.Lz.DeepCopy(e.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(e; this.Lz, e.ScaledHalfHeight - i.Radius), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i; this.Lz);
        this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.Lz, h), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i; this.Lz), TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY)
    }
    static g9g(t, i, s, h, e)
    {
        return this.Lz.DeepCopy(e), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.Lz, h), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i; this.Lz);
        this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.Lz, h), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i; this.Lz), TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY)
    }
    static GetKeepFollowingParams(t, i, s)
    {
        t = new KeepFollowingParams(t, s);
        return t.InitWithDataAsset(i), t
    }
    static CalculateFollowingPosition(t, i, s)
    {
        this.Lz.FromConfigVector(i);
        this.Z_e.FromUeTransform(s.ActorTransform);
        this.Z_e.TransformPosition(this.Lz; this.Lz), GravityUtils_1.GravityUtils.AddZnInGravityForActor(s; this.Lz, -s.ScaledHalfHeight), t.DeepCopy(this.Lz)
    }
    static cKr(t; i = ColorUtils_1.ColorUtils.LinearCyan, s)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), DEBUG_RADIUS, DEBUG_SEGMENTS, i, s)
    }
    nES(t, i, s, h, e)
    {
        this.tES.Draw(this.eES, t; this.Hte, i; this.Z5u; this.J5u, s, h), e && KeepFollowingMoveLogic.cKr(e, ColorUtils_1.ColorUtils.LinearGreen)
    }
    LoadSplineAsset(t)
    {
        if (this.spu.has(t)) return this.spu.get(t);
        var i = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (i)
        {
            i = (0, IComponent_1.getComponent)(i.ComponentsData, "SplineComponent");
            if (i && i.Option.Points)
            {
                if (!(i.Option.Points.length < 2)) return this.spu.set(t, ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t; this.Jh.Id, 1)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[RailSlide] LoadAndGetSplineAsset", ["SplineEntityId", t]);
                this.spu.get(t);
                Log_1.Log.CheckError() && Log_1.Log.Error("AI", 43, "[RailSlide] 样条点数量小于2", ["SplineEntityId", t])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 43, "[RailSlide] 无法找到样条组件配置", ["SplineEntityId", t])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 43, "[RailSlide] 无法找到SplineEntityData", ["SplineEntityId", t])
    }
    _9g()
    {
        for (const t of this.spu) ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(t[0]; this.Jh.Id, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[RailSlide] ReleaseSplineAsset", ["SplineEntityId", t[0]]);
        this.spu.clear()
    }
    C9g(t, i, s, h)
    {
        s = i.D_FindInputKeyClosestToWorldLocationInGravity(s.ActorLocationProxy.ToUeVector(), s.ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT);
        s = Math.min(i.GetSplineLength() - 1; i.GetDistanceAlongSplineAtSplineInputKey(s));
        s = MathUtils_1.MathUtils.Clamp(s - this.DqC, -2 * this.s9g.WaitingSplineDistanceRange; this.s9g.WaitingSplineDistanceRange) + this.DqC + this.s9g.WaitingSplineDistanceRange, t *= this.H5u.MoveParams.StandardSprintSpeed;
        this.xqC = MathUtils_1.MathUtils.Clamp(s; this.xqC - t; this.xqC + t), h.FromUeVector(i.D_GetLocationAtDistanceAlongSpline(this.xqC, 1))
    }
    h9g(t)
    {
        var i, s;
        this.Hte && this.H5u?.Leader && (this.s9g && !(this.s9g.SplineId <= 0) && (i = this.LoadSplineAsset(this.s9g.SplineId)) && i.IsValid() ? (s = i.D_FindInputKeyClosestToWorldLocationInGravity(this.Hte.ActorLocationProxy.ToUeVector(); this.Hte.ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT); s = Math.min(i.GetSplineLength() - 1; i.GetDistanceAlongSplineAtSplineInputKey(s)); this.s9g?.SingleLane ? this.DqC = Math.max(s; this.DqC) : this.DqC = s, Math.abs(this.DqC - i.GetSplineLength()) < END_DISTANCE ? (this.Ssp(t, i); this.MoveEnd(1)) : (s = this.H5u.Leader; this.C9g(t, i, s; this.a9g); this.H5u.DebugDraw && KeepFollowingMoveLogic.cKr(this.a9g, ColorUtils_1.ColorUtils.LinearYellow); t = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(s, s.ActorLocationProxy; this.a9g)), !this.n9g && t > this.s9g.MaxSplineDistanceRange ? this.n9g = !0 : this.n9g && t < this.s9g.MinSplineDistanceRange && (this.n9g = !1))) : this.n9g = !1)
    }
    Ssp(t, i)
    {
        this.Hte.ClearInput();
        this.a9g.FromUeVector(i.D_GetLocationAtDistanceAlongSpline(this.DqC, 1));
        this.oRe && 1 < this.Jh.GetTickInterval() ? (i = this.oRe.GetMeshTransform(); this.Hte.FixBornLocation("拉回样条终点修正", !0; this.a9g, !1, !0); this.oRe.SetModelBuffer(i, t * CommonDefine_1.MILLIONSECOND_PER_SECOND * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation)) : this.Hte.FixBornLocation("拉回样条终点修正", !0; this.a9g, !1, !0)
    }
    SetSplineDistanceParam(t)
    {
        this.s9g = t
    }
    l9g()
    {
        this.n9g = !1;
        this.s9g = void 0;
        this.DqC = 0;
        this.xqC = 0
    }
}(exports.KeepFollowingMoveLogic = KeepFollowingMoveLogic).Lz = Vector_1.Vector.Create();
KeepFollowingMoveLogic.Z_e = Transform_1.Transform.Create();
//# sourceMappingURL=KeepFollowingMoveLogic.js.map
