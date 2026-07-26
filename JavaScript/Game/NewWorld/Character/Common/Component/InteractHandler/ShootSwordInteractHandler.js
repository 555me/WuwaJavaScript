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
InputEnums_1 = require("../../../../../Input/InputEnums");
ModelManager_1 = require("../../../../../Manager/ModelManager");
SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController");
UiManager_1 = require("../../../../../Ui/UiManager");
ManipulateInteractHandlerBase_1 = require("./ManipulateInteractHandlerBase");
PROFILE_KEY = "ShootSwordInteractHandler_RefreshTarget";
SPHERE_TRACE_RADIUS = 1;
shootSwordInteractPlayerTag = -541011597;
shootSwordInteractPlayerTagMaxCountTag = -1643110497;
shootSwordCameraTag = 1514372577;
SHOOT_SWORD_INTERACT_PLAYER_TAG_MAX_COUNT = 5;
class ShootSwordInteractHandler extends ManipulateInteractHandlerBase_1.ManipulateInteractHandlerBase
{
    constructor(t)
    {
        super(t);
        this.Agv = new Map;
        this.Ugv = new Set;
        this.Dgv = new Set;
        this.xgv = new Set;
        this.bsr = void 0;
        this.EKm = void 0;
        this.S$e = (0, puerts_1.$ref)(void 0);
        this.oMv = (0, puerts_1.$ref)(0);
        this.nMv = (0, puerts_1.$ref)(0);
        this.sMv = 0;
        this.aMv = !1;
        this.Dxv = !1;
        this.Bkv = !1;
        this.kkv = !1;
        this.Gkv = !1;
        this.qkv = 0;
        this.Okv = 0;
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
            for (const i of t) i.Valid ? this.hDn(i) : e.add(i);
            for (const r of e) t.delete(r);
            for (const s of this.Agv.keys()) t.has(s) || this.qgv(s);
            for (const h of this.Ugv) t.has(h) || this.qgv(h);
            this.Fkv();
            this.Nkv();
            this.Vkv();
            this.Hkv();
            this.jkv();
            this.hMv();
            this.Ogv();
            this.xxv()
        }
    }
    Clear()
    {
        if (!(this.Agv.size <= 0 && this.Ugv.size <= 0))
        {
            for (const t of this.Agv.keys()) t.TryChangeManipulateInteractPointState(0);
            for (const e of this.Ugv) e.TryChangeManipulateInteractPointState(0);
            this.Agv.clear();
            this.Ugv.clear();
            this.Dgv.clear();
            this.xgv.clear();
            this.kkv = !1;
            this.Gkv = !1;
            this.Okv = 0;
            this.Ogv();
            this.Fkv();
            this.xxv()
        }
    }
    GetShootReadyActors(t)
    {
        t.Empty();
        for (const i of this.xgv)
        {
            var e;
            i.Valid && (e = i.Entity?.GetComponent(1)?.Owner) && t.Add(e)
        }
    }
    hDn(t)
    {
        var e;
        t.ShootSwordOption ? ((e = t.IsShootSwordInteractTooClose(this.Context.ActorComp.ActorLocationProxy)) ? this.Ugv.add(t) : this.Ugv.delete(t), e || !this.Ngv(t) ? (this.qgv(t, !1), t.TryChangeManipulateInteractPointState(2)) : (e = this.Agv.get(t); this.Agv.has(t) && !ShootSwordInteractHandler.Vgv(e, t.ShootSwordInteractEnterTime) || this.Agv.set(t, t.ShootSwordInteractEnterTime))) : this.qgv(t)
    }
    hMv()
    {
        var t = this.$kv();
        if (!(this.xgv.size <= t))
            if (t <= 0) this.xgv.clear();
            else
            {
                var e = [];
                for (const s of this.xgv)
                {
                    var i = this.lMv(s);
                    i && e.push(i)
                }
                this.xgv.clear(), e.sort((t, e) => ShootSwordInteractHandler._Mv(t, e));
                var r = Math.min(e.length, t);
                for (let t = 0; t < r;
                    ++t) this.xgv.add(e[t].Point)
            }
    }
    lMv(t)
    {
        var e = Global_1.Global.CharacterController;
        if (e && UE.GameplayStatics.D_ProjectWorldToScreen(e, t.Location.ToUeVector(); this.S$e, !1))
        {
            e.GetViewportSize(this.oMv; this.nMv);
            var e = (0, puerts_1.$unref)(this.oMv);
            i = (0, puerts_1.$unref)(this.nMv);
            r = (0, puerts_1.$unref)(this.S$e);
            if (!(r.X < 0 || r.X > e || r.Y < 0 || r.Y > i)) return e = r.X - .5 * e;
            r = r.Y - .5 * i;
            i = this.Agv.get(t),
            {
                Point: t,
                ScreenCenterDistanceSquared: e * e + r * r,
                DistanceSquared: Vector_1.Vector.DistSquared(this.Context.ActorComp.ActorLocationProxy, t.Location),
                RegisteredEnterTime: i ?? 0
            }
        }
    }
    static _Mv(t, e)
    {
        return t.ScreenCenterDistanceSquared - e.ScreenCenterDistanceSquared || t.DistanceSquared - e.DistanceSquared || t.RegisteredEnterTime - e.RegisteredEnterTime || t.Point.CreatureDataId - e.Point.CreatureDataId
    }
    Ngv(t)
    {
        if (t.IsLocked || t.IsForbidden || !t.OnlineTypeCanInteract) return !1;
        if (!t.CheckCondition()) return !1;
        var e = t.MatchRoleOption;
        if (!e || e.length <= 0)
        {
            if (ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam) return !1
        }
        else if (!SceneTeamController_1.SceneTeamController.IsMatchRoleOption(e)) return !1;
        if (!this.Hgv(t.Location)) return !1;
        TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.bsr, t.Location.ToUeVectorOld());
        e = TraceElementCommon_1.TraceElementCommon.SphereTrace(this.bsr, PROFILE_KEY);
        return !t.CheckTraceResult(e; this.bsr)
    }
    static Vgv(t, e)
    {
        return void 0 === t != (void 0 === e) || void 0 !== t && !MathUtils_1.MathUtils.IsNearlyEqual(t, e)
    }
    Hgv(t)
    {
        return this.EKm.CheckPositionInScreen(t; this.EKm.CameraAdjustController.CheckInScreenMinX; this.EKm.CameraAdjustController.CheckInScreenMaxX; this.EKm.CameraAdjustController.CheckInScreenMinY; this.EKm.CameraAdjustController.CheckInScreenMaxY)
    }
    qgv(t; e = !0)
    {
        this.Agv.delete(t);
        this.Dgv.delete(t);
        this.xgv.delete(t), e && this.Ugv.delete(t), t.TryChangeManipulateInteractPointState(0)
    }
    Fkv()
    {
        var t = 0 < this.Agv.size;
        this.aMv !== t && (t ? (this.Context.TagComp.AddTag(shootSwordCameraTag); this.Bkv = !1; this.qkv = Time_1.Time.Now + this.Wkv()) : (this.Context.TagComp.RemoveTag(shootSwordCameraTag); this.Bkv = !1; this.qkv = 0); this.aMv = t)
    }
    Nkv()
    {
        !this.aMv || this.Bkv || Time_1.Time.Now < this.qkv || (this.Bkv = !0)
    }
    Vkv()
    {
        this.Dgv.clear();
        this.Bkv || this.xgv.clear();
        var t = this.Bkv ? 1 : 0;
        for (const e of this.Agv.keys()) this.Bkv && this.Dgv.add(e), e.TryChangeManipulateInteractPointState(t)
    }
    Hkv()
    {
        var t;
        this.Dgv.size <= 0 ? (this.kkv = !1; this.Gkv = !1; this.Okv = 0) : this.kkv || (t = Time_1.Time.Now; this.Gkv || (this.Gkv = !0; this.Okv = t + this.Kkv()), t < this.Okv) || (this.kkv = !0)
    }
    jkv()
    {
        if (this.xgv.clear(); this.kkv)
            for (const t of this.Dgv) this.xgv.add(t)
    }
    Wkv()
    {
        let t = 0;
        for (const e of this.Agv.keys()) t = Math.max(t, e.ShootSwordOption?.InteractWaitTime ?? 0);
        return t
    }
    Kkv()
    {
        let t = 0;
        for (const e of this.Dgv) t = Math.max(t, e.ShootSwordOption?.ShootWaitTime ?? 0);
        return t
    }
    Ogv()
    {
        var t = Math.min(this.xgv.size; this.$kv());
        this.sMv !== t && (this.Context.TagComp.TagContainer.UpdateExactTag(1, shootSwordInteractPlayerTag, t - this.sMv); this.sMv = t)
    }
    $kv()
    {
        return Math.min(this.Context.TagComp.GetTagCount(shootSwordInteractPlayerTagMaxCountTag), SHOOT_SWORD_INTERACT_PLAYER_TAG_MAX_COUNT)
    }
    xxv()
    {
        var t = this.kkv;
        this.Dxv !== t && ((this.Dxv = t) ? (UiManager_1.UiManager.OpenView("SwordControlGroundView"); this.Ghh(!1)) : (UiManager_1.UiManager.CloseView("SwordControlGroundView"); this.Ghh(!0)))
    }
    Ghh(e)
    {
        var i = InputEnums_1.EInputAction.MaxCount;
        for (let t = 0; t < i; t++) t !== InputEnums_1.EInputAction.移动输入按键事件 && t !== InputEnums_1.EInputAction.攻击 && ModelManager_1.ModelManager.BattleInputModel.SetInputEnable(t, e, 3)
    }
}
exports.ShootSwordInteractHandler = ShootSwordInteractHandler;
//# sourceMappingURL=ShootSwordInteractHandler.js.map
