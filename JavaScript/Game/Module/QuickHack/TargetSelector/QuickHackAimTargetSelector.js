"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackAimTargetSelector = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CampUtils_1 = require("../../../NewWorld/Character/Common/Blueprint/Utils/CampUtils"),
    HudUnitUtils_1 = require("../../HudUnit/Utils/HudUnitUtils"),
    QuickHackTargetSelector_1 = require("./QuickHackTargetSelector"),
    TRACE_INTERVAL = 200,
    AIM_RADIUS = 100,
    TRACE_RADIUS = 22,
    TRACE_DISTANCE_MAX = 2e3,
    IGNORE_HACK_TRACE = "IgnoreHackTrace";
class QuickHackAimTargetSelector extends QuickHackTargetSelector_1.QuickHackTargetSelector {
    constructor() {
        super(...arguments), this.Mrp = 207, this.XGC = [], this.yig = [], this.FIp = void 0, this.NIp = void 0, this.Mon = void 0, this.Mdp = 0, this.Edp = !1, this.VIp = void 0, this.jma = Vector2D_1.Vector2D.Create(), this.Kxr = Vector_1.Vector.Create(), this._ae = Vector_1.Vector.Create(), this.QEo = Vector_1.Vector.Create(), this.uae = Vector_1.Vector.Create(), this.cz = Vector_1.Vector.Create()
    }
    Init(t) {
        super.Init(t);
        var t = UE.NewObject(UE.TraceSphereElement.StaticClass()),
            i = (t.WorldContextObject = GlobalData_1.GlobalData.World, t.bIsSingle = !1, UE.NewArray(UE.BuiltinByte)),
            i = (i.Add(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), i.Add(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet), i.Add(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster), i.Add(QueryTypeDefine_1.KuroObjectTypeQuery.Pawn), (0, puerts_1.$ref)(i));
        t.SetObjectTypesQuery(i), this.Mon = t
    }
    Clear() {
        this.Mon = void 0, this.XGC.length = 0, this.yig.length = 0, this.NIp = void 0, this.FIp = void 0
    }
    UpdateTargetInfo(t) {
        return this.NIp || (this.NIp = {
            HackType: void 0,
            Targets: this.yig
        }), this.FIp || (this.FIp = {
            TargetIdToIndexMap: new Map,
            Targets: [],
            SignedScreenDistSquaredList: [],
            DistSquaredList: []
        }), this.Edp ? (this.Edp = !1, this.Irp()) : (0 < this.Mdp ? this.Mdp -= t : (this.Tdp(), this.Edp = !0, this.Mdp = TRACE_INTERVAL), !1)
    }
    Tdp() {
        let t = void 0,
            i = void 0,
            e = !0;
        var r = new Map;
        for (const U of this.Coi()) {
            var s, h, a = U?.Actor;
            a?.IsValid() ? void 0 === (a = ModelManager_1.ModelManager.CreatureModel.GetEntityByChildActor(a)) || (s = a.Id, r.has(s)) || (h = this.Im(a), r.set(s, h), !h) || t && U.Distance > t.Distance || (t = U, i = a) : e = !1
        }
        this.VIp = i;
        var o = this.FIp.TargetIdToIndexMap,
            n = this.FIp.Targets,
            _ = this.FIp.SignedScreenDistSquaredList,
            u = this.FIp.DistSquaredList,
            c = (o.clear(), n.length = 0, _.length = 0, u.length = 0, Global_1.Global.CharacterCameraManager.D_GetCameraLocation());
        if (c) {
            this._ae.FromUeVector(c), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(this._ae, this.SelectRange, this.Mrp, this.XGC);
            let t = MathCommon_1.MathCommon.BigNumber;
            var l = AIM_RADIUS * AIM_RADIUS;
            for (const A of this.XGC) {
                var T, d, v, C, p, m = A.Id;
                (r.get(m) ?? this.Im(A)) && this.HIp(A) && (C = this._Rr(A), T = HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(C, this.jma), d = this.jma.X <= 0, v = this.jma.SizeSquared(), this.cz.FromUeVector(C), this.cz.SubtractionEqual(this._ae), C = this.cz.SizeSquared(), p = n.length, o.set(m, p), n[p] = A, _[p] = d ? -v : v, u[p] = C, !e) && !this.VIp && T && v <= l && C < t && (t = C, i = A)
            }
            this.VIp = i
        }
    }
    Coi() {
        var t, i = [],
            e = Global_1.Global.CharacterCameraManager;
        return e && (t = e.D_GetCameraLocation(), this.Kxr.FromUeVector(t), t = this.SelectRange <= TRACE_DISTANCE_MAX ? this.SelectRange : TRACE_DISTANCE_MAX, this.cz.FromUeVector(e.D_GetActorForwardVector()), this.cz.MultiplyEqual(t), i.push(this.uoe(this.Kxr, Vector_1.Vector.ZeroVectorProxy, this.cz)), t = e.D_GetActorUpVector(), this.QEo.FromUeVector(t), i.push(this.uoe(this.Kxr, this.QEo, this.cz)), this.QEo.MultiplyEqual(-1), i.push(this.uoe(this.Kxr, this.QEo, this.cz)), t = e.D_GetActorRightVector(), this.QEo.FromUeVector(t), i.push(this.uoe(this.Kxr, this.QEo, this.cz)), this.QEo.MultiplyEqual(-1), i.push(this.uoe(this.Kxr, this.QEo, this.cz))), i
    }
    uoe(t, i, e) {
        this._ae.DeepCopy(i), this._ae.MultiplyEqual(TRACE_RADIUS), this._ae.AdditionEqual(t), this.uae.DeepCopy(this._ae), this.uae.AdditionEqual(e);
        i = this.Mon, TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, this._ae), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, this.uae), t = TraceElementCommon_1.TraceElementCommon.LineTrace(i, "QuickHackAimTargetSelector");
        if (t) {
            e = i.HitResult;
            if (e.bBlockingHit) {
                var r = e.Actors,
                    s = e.DistanceArray,
                    h = e.GetHitCount();
                for (let t = 0; t < h; t++) {
                    var a = r.Get(t);
                    if (!a.ActorHasTag(FNameUtil_1.FNameUtil.GetDynamicFName(IGNORE_HACK_TRACE))) return {
                        Actor: a,
                        Distance: s.Get(t)
                    }
                }
            }
        }
    }
    Irp() {
        var t = this.VIp;
        if (!t?.Valid) return this.Dmp();
        var i = t.Entity.GetComponent(0);
        if (i.GetRemoveState()) return this.Dmp();
        if (0 < this.yig.length && this.yig[0].Id === t.Id) return !1;
        let e = void 0;
        return i.IsMonster() ? e = 0 : i.IsSceneItem() && (e = 1), void 0 !== e && (this.yig.length = 0, this.yig.push(t), this.NIp.HackType = e, !0)
    }
    Dmp() {
        return !(this.yig.length <= 0 || (this.yig.length = 0, this.NIp.HackType = void 0))
    }
    GetLockTargetInfo() {
        return this.NIp || (this.NIp = {
            HackType: void 0,
            Targets: this.yig
        }), this.NIp
    }
    GetOnScreenTargetInfo() {
        return this.FIp || (this.FIp = {
            TargetIdToIndexMap: new Map,
            Targets: [],
            SignedScreenDistSquaredList: [],
            DistSquaredList: []
        }), this.FIp
    }
    Im(t) {
        var i;
        return !!t.IsInit && !((i = (t = t.Entity).GetComponent(0)).GetRemoveState() || (i.IsMonster() ? 2 !== CampUtils_1.CampUtils.GetCampRelationship(i.GetEntityCamp(), 0) || t.GetComponent(17)?.IsDead() : !i.IsSceneItem() || !t.GetComponent(366) || !t.GetComponent(217)))
    }
    HIp(t) {
        var t = t.Entity,
            i = t.GetComponent(217);
        return i ? (i.TryRefreshShowActor(), void 0 !== (i = i.CurLevelPrefabShowActor) && i.IsValid() && i.WasRecentlyRenderedOnScreen()) : t.GetComponent(1)?.Owner?.WasRecentlyRenderedOnScreen() ?? !1
    }
    _Rr(t) {
        var i = t.Entity.GetComponent(217);
        if (i) {
            i = i.GetReferenceActor("Center");
            if (i) return i.D_K2_GetActorLocation()
        }
        return t.Entity.GetComponent(1).ActorLocation
    }
}
exports.QuickHackAimTargetSelector = QuickHackAimTargetSelector;
//# sourceMappingURL=QuickHackAimTargetSelector.js.map