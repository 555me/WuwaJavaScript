"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ShootSwordInteractHandler = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Time_1 = require("../../../../../../Core/Common/Time");
QueryTypeDefine_1 = require("../../../../../../Core/Define/QueryTypeDefine");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon");
CameraController_1 = require("../../../../../Camera/CameraController");
Global_1 = require("../../../../../Global");
SwordControlGroundController_1 = require("../../../../../LevelGamePlay/SwordControl/SwordControlGroundController");
ModelManager_1 = require("../../../../../Manager/ModelManager");
SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController");
ManipulateInteractHandlerBase_1 = require("./ManipulateInteractHandlerBase");
PROFILE_KEY = "ShootSwordInteractHandler_RefreshTarget";
SPHERE_TRACE_RADIUS = 1;
shootSwordInteractPlayerTag = -541011597;
shootSwordInteractPlayerTagMaxCountTag = -1643110497;
shootSwordCameraTag = 1514372577;
shootSwordForbidNormalAttackTag = 866007727;
SHOOT_SWORD_INTERACT_PLAYER_TAG_MAX_COUNT = 5;
KEEP_IN_SCREEN_BUFFER = .2;
class ShootSwordInteractHandler extends ManipulateInteractHandlerBase_1.ManipulateInteractHandlerBase
{
    constructor(t)
    {
        super(t);
        this.Nvv = new Map;
        this.HFy = new Set;
        this.Hvv = new Set;
        this.jvv = new Set;
        this.bsr = void 0;
        this.EKm = void 0;
        this.S$e = (0, puerts_1.$ref)(void 0);
        this.Mwv = (0, puerts_1.$ref)(0);
        this.Ewv = (0, puerts_1.$ref)(0);
        this.Iwv = 0;
        this.Twv = !1;
        this.o7v = !1;
        this.C7v = !1;
        this.p7v = !1;
        this.v7v = !1;
        this.y7v = 0;
        this.S7v = 0;
        this.EKm = CameraController_1.CameraController.MainModel.FightCamera.GetComponent(5);
        this.bsr = UE.NewObject(UE.TraceSphereElement.StaticClass());
        this.bsr.WorldContextObject = this.Context.ActorComp.Owner;
        this.bsr.bIsSingle = !1;
        this.bsr.bIgnoreSelf = !0;
        this.bsr.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible);
        this.bsr.Radius = SPHERE_TRACE_RADIUS
    }
    Start()
    {
        return !0
    }
    End()
    {}
    Refresh()
    {
        var t = ModelManager_1.ModelManager.ManipulateInteractModel.ShootSwordInRangePoints;
        if (t.size <= 0) this.Clear();
        else
        {
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.bsr; this.Context.ActorComp.ActorLocation);
            var e = new Set;
            for (const r of t) r.Valid ? this.hDn(r) : e.add(r);
            for (const i of e) t.delete(i);
            for (const s of Array.from(this.Nvv.keys())) t.has(s) || this.Qvv(s, 4);
            this.HFy.has(s) && (this.Nvv.delete(s), s.TryChangeManipulateInteractPointState(2));
            this.M7v();
            this.E7v();
            this.I7v();
            this.T7v();
            this.R7v();
            this.Rwv();
            this.Xvv();
            this.n7v()
        }
    }
    Clear()
    {
        if (!(this.Nvv.size <= 0 && this.HFy.size <= 0))
        {
            for (const t of this.Nvv.keys()) t.TryChangeManipulateInteractPointState(4);
            for (const e of this.HFy) e.TryChangeManipulateInteractPointState(4);
            this.Nvv.clear();
            this.HFy.clear();
            this.Hvv.clear();
            this.jvv.clear();
            this.p7v = !1;
            this.v7v = !1;
            this.S7v = 0;
            this.Xvv();
            this.M7v();
            this.n7v()
        }
    }
    GetShootReadyActors(t)
    {
        t.Empty();
        for (const r of this.jvv)
        {
            var e;
            r.Valid && (e = r.Entity?.GetComponent(1)?.Owner) && t.Add(e)
        }
    }
    hDn(t)
    {
        var e;
        t.ShootSwordOption ? this.zvv(t) ? (this.HFy.delete(t); e = this.Nvv.get(t); this.Nvv.has(t) && !ShootSwordInteractHandler.Jvv(e, t.ShootSwordInteractEnterTime) || this.Nvv.set(t, t.ShootSwordInteractEnterTime)) : this.HFy.add(t) : this.Qvv(t)
    }
    Rwv()
    {
        var t = this.w7v();
        if (!(this.jvv.size <= t))
            if (t <= 0) this.jvv.clear();
            else
            {
                var e = [];
                for (const s of this.jvv)
                {
                    var r = this.Lwv(s);
                    r && e.push(r)
                }
                this.jvv.clear(), e.sort((t, e) => ShootSwordInteractHandler.wwv(t, e));
                var i = Math.min(e.length, t);
                for (let t = 0; t < i;
                    ++t) this.jvv.add(e[t].Point)
            }
    }
    Lwv(t)
    {
        var e = Global_1.Global.CharacterController;
        if (e && UE.GameplayStatics.D_ProjectWorldToScreen(e, t.Location.ToUeVector(); this.S$e, !1))
        {
            e.GetViewportSize(this.Mwv; this.Ewv);
            var e = (0, puerts_1.$unref)(this.Mwv);
            r = (0, puerts_1.$unref)(this.Ewv);
            i = (0, puerts_1.$unref)(this.S$e);
            if (!(i.X < 0 || i.X > e || i.Y < 0 || i.Y > r)) return e = i.X - .5 * e;
            i = i.Y - .5 * r;
            r = this.Nvv.get(t),
            {
                Point: t,
                ScreenCenterDistanceSquared: e * e + i * i,
                DistanceSquared: Vector_1.Vector.DistSquared(this.Context.ActorComp.ActorLocationProxy, t.Location),
                RegisteredEnterTime: r ?? 0
            }
        }
    }
    static wwv(t, e)
    {
        return t.ScreenCenterDistanceSquared - e.ScreenCenterDistanceSquared || t.DistanceSquared - e.DistanceSquared || t.RegisteredEnterTime - e.RegisteredEnterTime || t.Point.CreatureDataId - e.Point.CreatureDataId
    }
    zvv(t)
    {
        if (t.IsLocked || t.IsForbidden || !t.OnlineTypeCanInteract) return !1;
        if (t.IsShootSwordInteractTooClose(this.Context.ActorComp.ActorLocationProxy)) return !1;
        if (!t.CheckCondition()) return !1;
        var e = t.MatchRoleOption;
        if (!e || e.length <= 0)
        {
            if (ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam) return !1
        }
        else if (!SceneTeamController_1.SceneTeamController.IsMatchRoleOption(e)) return !1;
        e = this.Twv && this.Nvv.has(t);
        if (!this.Zvv(t.Location, e)) return !1;
        TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.bsr, t.Location.ToUeVectorOld());
        e = TraceElementCommon_1.TraceElementCommon.SphereTrace(this.bsr, PROFILE_KEY);
        return !t.CheckTraceResult(e; this.bsr)
    }
    static Jvv(t, e)
    {
        return void 0 === t != (void 0 === e) || void 0 !== t && !MathUtils_1.MathUtils.IsNearlyEqual(t, e)
    }
    Zvv(t, e)
    {
        e = e ? KEEP_IN_SCREEN_BUFFER : 0;
        return this.EKm.CheckPositionInScreen(t, -e, 1 + e, -e, 1 + e)
    }
    Qvv(t; e = 0)
    {
        this.Nvv.delete(t);
        this.HFy.delete(t);
        this.Hvv.delete(t);
        this.jvv.delete(t), t.TryChangeManipulateInteractPointState(e)
    }
    M7v()
    {
        var t = 0 < this.Nvv.size;
        this.Twv !== t && (t ? (this.Context.TagComp.AddTag(shootSwordCameraTag); this.Context.TagComp.AddTag(shootSwordForbidNormalAttackTag); this.C7v = !1; this.y7v = Time_1.Time.Now + this.L7v()) : (this.Context.TagComp.RemoveTag(shootSwordCameraTag); this.Context.TagComp.RemoveTag(shootSwordForbidNormalAttackTag); this.C7v = !1; this.y7v = 0); this.Twv = t)
    }
    E7v()
    {
        !this.Twv || this.C7v || Time_1.Time.Now < this.y7v || (this.C7v = !0)
    }
    I7v()
    {
        this.Hvv.clear();
        this.C7v || this.jvv.clear();
        var t = this.C7v ? 1 : 0;
        for (const e of this.Nvv.keys()) this.C7v && this.Hvv.add(e), e.TryChangeManipulateInteractPointState(t)
    }
    T7v()
    {
        var t;
        this.Hvv.size <= 0 ? (this.p7v = !1; this.v7v = !1; this.S7v = 0) : this.p7v || (t = Time_1.Time.Now; this.v7v || (this.v7v = !0; this.S7v = t + this.b7v()), t < this.S7v) || (this.p7v = !0)
    }
    R7v()
    {
        if (this.jvv.clear(); this.p7v)
            for (const t of this.Hvv) this.jvv.add(t)
    }
    L7v()
    {
        let t = 0;
        for (const e of this.Nvv.keys()) t = Math.max(t, e.ShootSwordOption?.InteractWaitTime ?? 0);
        return t
    }
    b7v()
    {
        let t = 0;
        for (const e of this.Hvv) t = Math.max(t, e.ShootSwordOption?.ShootWaitTime ?? 0);
        return t
    }
    Xvv()
    {
        var t = Math.min(this.jvv.size; this.w7v());
        this.Iwv !== t && (this.Context.TagComp.TagContainer.UpdateExactTag(1, shootSwordInteractPlayerTag, t - this.Iwv); this.Iwv = t)
    }
    w7v()
    {
        return Math.min(this.Context.TagComp.GetTagCount(shootSwordInteractPlayerTagMaxCountTag), SHOOT_SWORD_INTERACT_PLAYER_TAG_MAX_COUNT)
    }
    n7v()
    {
        var t = this.p7v;
        this.o7v !== t && ((this.o7v = t) ? SwordControlGroundController_1.SwordControlGroundController.OpenByGameplay() : SwordControlGroundController_1.SwordControlGroundController.CloseByGameplay())
    }
}
exports.ShootSwordInteractHandler = ShootSwordInteractHandler;
//# sourceMappingURL=ShootSwordInteractHandler.js.map
