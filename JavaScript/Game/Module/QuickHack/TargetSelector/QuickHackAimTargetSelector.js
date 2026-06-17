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
    QuickHackTargetSelector_1 = require("./QuickHackTargetSelector"),
    TRACE_INTERVAL = 200,
    TRACE_RADIUS = 22,
    TRACE_DISTANCE_MAX = 2e3,
    IGNORE_HACK_TRACE = "IgnoreHackTrace";
class QuickHackAimTargetSelector extends QuickHackTargetSelector_1.QuickHackTargetSelector {
    constructor() {
        super(...arguments), this.Mrp = 207, this.XGC = [], this.yig = [], this.GRp = void 0, this.ORp = void 0,
            this.Mon = void 0, this.bmp = 0, this.wmp = !1, this.FRp = void 0, this.jma = Vector2D_1.Vector2D
            .Create(), this.Kxr = Vector_1.Vector.Create(), this._ae = Vector_1.Vector.Create(), this.QEo =
            Vector_1.Vector.Create(), this.uae = Vector_1.Vector.Create(), this.cz = Vector_1.Vector.Create()
    }
    Init(t, e) {
        super.Init(t, e);
        t = UE.NewObject(UE.TraceLineElement.StaticClass()), t.WorldContextObject = GlobalData_1.GlobalData
            .World, t.bIsSingle = !1, e = UE.NewArray(UE.BuiltinByte), e.Add(QueryTypeDefine_1
                .KuroObjectTypeQuery.WorldStatic), e.Add(QueryTypeDefine_1.KuroObjectTypeQuery
                .WorldStaticIgnoreBullet), e.Add(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster), e.Add(
                QueryTypeDefine_1.KuroObjectTypeQuery.Pawn), e = (0, puerts_1.$ref)(e);
        t.SetObjectTypesQuery(e), this.Mon = t
    }
    Clear() {
        this.Mon = void 0, this.XGC.length = 0, this.yig.length = 0, this.ORp = void 0, this.GRp = void 0
    }
    UpdateTargetInfo(t) {
        return this.ORp || (this.ORp = {
            HackType: void 0,
            Targets: this.yig
        }), this.GRp || (this.GRp = {
            TargetIdToIndexMap: new Map,
            Targets: [],
            SignedScreenDistSquaredList: [],
            DistSquaredList: []
        }), this.wmp ? (this.wmp = !1, this.Irp()) : (0 < this.bmp ? this.bmp -= t : (this.Amp(), this
            .wmp = !0, this.bmp = TRACE_INTERVAL), !1)
    }
    Amp() {
        let t = void 0,
            e = void 0,
            i = !0;
        var r = new Map;
        for (const p of this.Coi()) {
            var s, h, a = p?.Actor;
            a?.IsValid() ? void 0 === (a = ModelManager_1.ModelManager.CreatureModel.GetEntityByChildActor(
                a)) || (s = a.Id, r.has(s)) || (h = this.Im(a), r.set(s, h), !h) || t && p.Distance > t
                .Distance || (t = p, e = a) : i = !1
        }
        this.FRp = e;
        var o = this.GRp.TargetIdToIndexMap,
            n = this.GRp.Targets,
            _ = this.GRp.SignedScreenDistSquaredList,
            c = this.GRp.DistSquaredList,
            u = (o.clear(), n.length = 0, _.length = 0, c.length = 0, Global_1.Global.CharacterCameraManager
                .D_GetCameraLocation());
        if (u) {
            this._ae.FromUeVector(u), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(
                this._ae, this.SelectRange, this.Mrp, this.XGC);
            let t = MathCommon_1.MathCommon.BigNumber;
            for (const m of this.XGC) {
                var l, T, d, C, v = m.Id;
                (r.get(v) ?? this.Im(m)) && this.NRp(m) && (d = this._Rr(m), this.ProjectWorldToScreen(d, this
                        .jma)) && (l = this.jma.X <= 0, T = this.jma.SizeSquared(), this.cz.FromUeVector(d),
                        this.cz.SubtractionEqual(this._ae), d = this.cz.SizeSquared(), C = n.length, o.set(v,
                        C), n[C] = m, _[C] = l ? -T : T, c[C] = d, !i) && !this.FRp && T <= this
                    .ScreenRadiusSquared && d < t && (t = d, e = m)
            }
            this.FRp = e
        }
    }
    Coi() {
        var t, e = [],
            i = Global_1.Global.CharacterCameraManager;
        return i && (t = i.D_GetCameraLocation(), this.Kxr.FromUeVector(t), t = this.SelectRange <=
            TRACE_DISTANCE_MAX ? this.SelectRange : TRACE_DISTANCE_MAX, this.cz.FromUeVector(i
                .D_GetActorForwardVector()), this.cz.MultiplyEqual(t), e.push(this.uoe(this.Kxr, Vector_1
                .Vector.ZeroVectorProxy, this.cz)), t = i.D_GetActorUpVector(), this.QEo.FromUeVector(t), e
            .push(this.uoe(this.Kxr, this.QEo, this.cz)), this.QEo.MultiplyEqual(-1), e.push(this.uoe(this
                .Kxr, this.QEo, this.cz)), t = i.D_GetActorRightVector(), this.QEo.FromUeVector(t), e.push(
                this.uoe(this.Kxr, this.QEo, this.cz)), this.QEo.MultiplyEqual(-1), e.push(this.uoe(this
                .Kxr, this.QEo, this.cz))), e
    }
    uoe(t, e, i) {
        this._ae.DeepCopy(e), this._ae.MultiplyEqual(TRACE_RADIUS), this._ae.AdditionEqual(t), this.uae
            .DeepCopy(this._ae), this.uae.AdditionEqual(i);
        e = this.Mon, TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, this._ae),
            TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, this.uae), t = TraceElementCommon_1
            .TraceElementCommon.LineTrace(e, "QuickHackAimTargetSelector");
        if (t) {
            i = e.HitResult;
            if (i.bBlockingHit) {
                var r = i.Actors,
                    s = i.DistanceArray,
                    h = i.GetHitCount();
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
        var t = this.FRp;
        if (!t?.Valid) return this.Hgp();
        var e = t.Entity.GetComponent(0);
        if (e.GetRemoveState()) return this.Hgp();
        if (0 < this.yig.length && this.yig[0].Id === t.Id) return !1;
        let i = void 0;
        return e.IsMonster() ? i = 0 : e.IsSceneItem() && (i = 1), void 0 !== i && (this.yig.length = 0, this
            .yig.push(t), this.ORp.HackType = i, !0)
    }
    Hgp() {
        return !(this.yig.length <= 0 || (this.yig.length = 0, this.ORp.HackType = void 0))
    }
    GetLockTargetInfo() {
        return this.ORp || (this.ORp = {
            HackType: void 0,
            Targets: this.yig
        }), this.ORp
    }
    GetOnScreenTargetInfo() {
        return this.GRp || (this.GRp = {
            TargetIdToIndexMap: new Map,
            Targets: [],
            SignedScreenDistSquaredList: [],
            DistSquaredList: []
        }), this.GRp
    }
    Im(t) {
        var e;
        return !!t.IsInit && !(e = (t = t.Entity)
                .GetComponent(0))
            .GetRemoveState() && !(!t.Active || (e.IsMonster() ? t.GetComponent(221)
                ?.HasTag(1659230325) || 2 !== CampUtils_1.CampUtils.GetCampRelationship(e.GetEntityCamp(),
                    0) || t.GetComponent(17)
                ?.IsDead() : !e.IsSceneItem() || !t.GetComponent(370) || !t.GetComponent(218)))
    }
    NRp(t) {
        var t = t.Entity,
            e = t.GetComponent(218);
        return e ? (e.TryRefreshShowActor(), void 0 !== (e = e.CurLevelPrefabShowActor) && e.IsValid() && e
                .WasRecentlyRenderedOnScreen()) : t.GetComponent(1)
            ?.Owner?.WasRecentlyRenderedOnScreen() ?? !1
    }
    _Rr(t) {
        var e = t.Entity.GetComponent(218);
        if (e) {
            e = e.GetReferenceActor("Center");
            if (e) return e.D_K2_GetActorLocation()
        }
        return t.Entity.GetComponent(1)
            .ActorLocation
    }
}
exports.QuickHackAimTargetSelector = QuickHackAimTargetSelector;
//# sourceMappingURL=QuickHackAimTargetSelector.js.map
