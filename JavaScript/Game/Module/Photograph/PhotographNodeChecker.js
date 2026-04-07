"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhotographNodeChecker = exports.PhotoTargetCandidate = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringBuilder_1 = require("../../../Core/Utils/StringBuilder"),
    IQuest_1 = require("../../../UniverseEditor/Interface/IQuest"),
    IUtil_1 = require("../../../UniverseEditor/Interface/IUtil"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TimeOfDayDefine_1 = require("../TimeOfDay/TimeOfDayDefine"),
    PhotographController_1 = require("./PhotographController"),
    PART = "_part_",
    CUSTOM = "_custom_",
    TAGGED = "_tagged_",
    REQUIRED = "_required_";
class PhotoTargetCandidate {
    constructor(t, r) {
        this.Jh = t, this.OC = r
    }
    GetPosition() {
        var t;
        return void 0 !== this.Jh ? (this.Jh.Entity?.GetComponent(1))?.ActorLocationProxy : void 0 !== this.OC ? (t = this.OC.D_K2_GetActorLocation(), Vector_1.Vector.Create(t.X, t.Y, t.Z)) : void 0
    }
    GetPbDataId() {
        return this.Jh?.PbDataId
    }
    GetActor() {
        return void 0 !== this.Jh ? (this.Jh.Entity?.GetComponent(1))?.Owner : this.OC
    }
    static CreateFromEntity(t) {
        return new PhotoTargetCandidate(t, void 0)
    }
    static CreateFromActor(t) {
        return new PhotoTargetCandidate(void 0, t)
    }
}
exports.PhotoTargetCandidate = PhotoTargetCandidate;
class PhotographNodeChecker {
    constructor() {
        this.D$C = [], this.x$C = [], this.B$C = new StringBuilder_1.StringBuilder, this.k$C = [t => this.q$C(t), t => this.G$C(t), t => this.O$C(t), t => this.F$C(t), t => this.N$C(t)]
    }
    V$C(...t) {
        return this.B$C.Clear(), this.B$C.Append(...t), this.B$C.ToString()
    }
    CheckPhotographNode(t) {
        this.D$C.length = 0;
        var r = t.OverrideConfig;
        if (r)
            for (const e of this.k$C)
                if (!e(r)) return !1;
        return !0
    }
    q$C(t) {
        t = t.TimeCondition;
        if (!t) return !0;
        var r = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Minute,
            e = t.TimeRange.Start.Hour * TimeOfDayDefine_1.TOD_MINUTE_PER_HOUR + t.TimeRange.Start.Min,
            i = t.TimeRange.End.Hour * TimeOfDayDefine_1.TOD_MINUTE_PER_HOUR + t.TimeRange.End.Min;
        let o = !1;
        return (o = i < e ? e <= r || r <= i : e < i ? e <= r && r <= i : r === e) === ("Eq" === t.Compare)
    }
    G$C(t) {
        return !0
    }
    O$C(t) {
        var r, t = t.FovCondition;
        return !t || !(r = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure()) || MathUtils_1.MathUtils.InRangeArray(r.GetFov(), [t.MinFov, t.MaxFov])
    }
    F$C(t) {
        t = t.SequenceCondition?.SequencePath;
        return !t || ModelManager_1.ModelManager.PhotographModel.SequenceInValidSectionSet.has(t)
    }
    H$C(t, r) {
        var e, i = t.GetPosition();
        return !!i && (e = this.j$C(t, r), this.$$C(i, r, e, t.GetActor()))
    }
    $$C(t, r, e, i) {
        var o = ModelManager_1.ModelManager.PhotographModel.CameraTransformProxy.GetLocation(),
            a = r.TargetCameraDistanceCondition?.MaxDistance;
        if (void 0 !== a) {
            var s = t.X - o.X,
                n = t.Y - o.Y,
                o = t.Z - o.Z;
            if (a * a < s * s + n * n + o * o) return !1
        }
        a = r.TargetPosCondition;
        return !(a?.Range && !this.IsInRange(t, a.Range) || !ControllerHolder_1.ControllerHolder.PhotographController.CheckInUi(t)) && (s = t.ToUeVectorOld(!0), ControllerHolder_1.ControllerHolder.PhotographController.CheckLineTrace(s, e, i))
    }
    j$C(t, r) {
        var e = this.x$C;
        return e.length = 0, r.Type === IQuest_1.ETakePhoto2TargetType.Entity ? e.push(r.EntityId) : r.Type === IQuest_1.ETakePhoto2TargetType.PhotoTargetEntity ? e.push(r.EntityId) : r.Type === IQuest_1.ETakePhoto2TargetType.TaggedEntity && void 0 !== (r = t.GetPbDataId()) && e.push(r), e
    }
    W$C(t) {
        switch (t.Type) {
            case IQuest_1.ETakePhoto2TargetType.Entity:
                return this.K$C(t);
            case IQuest_1.ETakePhoto2TargetType.PhotoTargetEntity:
                return this.Q$C(t);
            case IQuest_1.ETakePhoto2TargetType.TaggedEntity:
                return this.X$C(t);
            case IQuest_1.ETakePhoto2TargetType.TaggedActor:
                return this.Y$C(t);
            default:
                return !0
        }
    }
    K$C(r) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r.EntityId);
        if (!t?.Entity?.Valid) return !1;
        if (!this.z$C(t, r.TargetPlayMontageCondition)) return !1;
        if (!this.J$C(t, r.TargetAnsTagCondition)) return !1;
        var e = this.Z$C(r);
        if (!e.Satisfied) return !1;
        var t = PhotoTargetCandidate.CreateFromEntity(t),
            i = this.H$C(t, r);
        if (i)
            if (0 < e.PartPositions.length)
                for (let t = 0; t < e.PartPositions.length; t++) {
                    var o = e.PartPositions[t];
                    o && this.D$C.push({
                        Position: o,
                        IsOptional: r.IsOptionalTarget ?? !1,
                        Id: this.V$C(r.EntityId, PART, t)
                    })
                } else {
                    t = t.GetPosition();
                    t && this.D$C.push({
                        Position: t,
                        IsOptional: r.IsOptionalTarget ?? !1,
                        Id: String(r.EntityId)
                    })
                }
        return i
    }
    Q$C(t) {
        var r = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.EntityId);
        if (!r?.Entity?.Valid) return !1;
        var r = PhotoTargetCandidate.CreateFromEntity(r),
            e = PhotographController_1.PhotographController.GetAllCheckPoints(t.EntityId);
        if (!e || 0 === e.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Photograph", 26, "[PhotographNodeChecker] 获取拍照目标实体检查点失败", ["EntityId", t.EntityId]), !1;
        var i = this.j$C(r, t),
            o = r.GetActor();
        let a = !0;
        var s = [];
        for (const n of e) this.$$C(n, t, i, o) ? s.push(n) : a = !1;
        return this.eWC(t, s, r, a), a
    }
    eWC(t, i, r, o) {
        var e = PhotographController_1.PhotographController.GetPointType(t.EntityId),
            a = e?.Type,
            s = t.IsOptionalTarget ?? !1,
            n = String(t.EntityId);
        switch (a) {
            case "EntityZero":
                var h = r.GetPosition();
                return void(h && o && this.D$C.push({
                    Position: h,
                    IsOptional: s,
                    Id: n
                }));
            case "RequiredPointsCenter": {
                if (0 === i.length || !o) return;
                let t = 0,
                    r = 0,
                    e = 0;
                for (const g of i) t += g.X, r += g.Y, e += g.Z;
                h = i.length;
                return void this.D$C.push({
                    Position: Vector_1.Vector.Create(t / h, r / h, e / h),
                    IsOptional: s,
                    Id: n
                })
            }
            case "CustomPoints":
                var _ = e?.Points;
                if (!_?.length || !o) return;
                var u = PhotographController_1.PhotographController.GetCheckEntityPosition(t.EntityId);
                if (!u) return;
                for (let t = 0; t < _.length; t++) {
                    var l = _[t],
                        d = (u.X ?? 0) + (l?.X ?? 0),
                        v = (u.Y ?? 0) + (l?.Y ?? 0),
                        l = (u.Z ?? 0) + (l?.Z ?? 0);
                    this.D$C.push({
                        Position: Vector_1.Vector.Create(d, v, l),
                        IsOptional: s,
                        Id: this.V$C(n, CUSTOM, t)
                    })
                }
                return;
            default:
                for (let t = 0; t < i.length; t++) this.D$C.push({
                    Position: i[t],
                    IsOptional: s,
                    Id: this.V$C(n, REQUIRED, t)
                })
        }
    }
    X$C(r) {
        var e = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
        if (!e?.length) return r.TargetSatisfiedCount <= 0;
        var i = r.TargetSatisfiedCount;
        let o = 0;
        for (let t = 0; t < e.length; t++) {
            var a = e[t];
            if (a?.Entity?.Valid) {
                var s = a.Entity.GetComponent(0)?.GetBaseInfo()?.Category;
                if (s && (0, IUtil_1.matchCategory)(r.EntityCategory, s) && this.z$C(a, r.TargetPlayMontageCondition) && this.J$C(a, r.TargetAnsTagCondition)) {
                    s = PhotoTargetCandidate.CreateFromEntity(a);
                    if (this.H$C(s, r)) {
                        s = s.GetPosition();
                        if (s && this.D$C.push({
                                Position: s,
                                IsOptional: r.IsOptionalTarget ?? !1,
                                Id: this.V$C(a.PbDataId, TAGGED, t)
                            }), ++o >= i) return !0
                    }
                }
            }
        }
        return o >= i
    }
    Y$C(r) {
        var e = r.TargetSatisfiedCount;
        if (e <= 0) return !0;
        var i = UE.NewArray(UE.Actor),
            t = (0, puerts_1.$ref)(i);
        UE.KuroCollectActorComponent.GetActorsWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(r.Tag), 0, t), i = (0, puerts_1.$unref)(t);
        let o = 0;
        for (let t = 0; t < i.Num(); t++) {
            var a = i.Get(t);
            if (a?.IsValid()) {
                a = PhotoTargetCandidate.CreateFromActor(a);
                if (this.H$C(a, r)) {
                    a = a.GetPosition();
                    if (a && this.D$C.push({
                            Position: a,
                            IsOptional: r.IsOptionalTarget ?? !1,
                            Id: this.V$C(r.Tag, t)
                        }), ++o >= e) return !0
                }
            }
        }
        return !1
    }
    z$C(t, r) {
        return !r?.MontagePath || !!(t = t.Entity?.GetComponent(49)) && t.MontageManager.GetCurrentMontagePath() === r.MontagePath
    }
    J$C(t, r) {
        return !r?.MontageTag || !!(t = ModelManager_1.ModelManager.PhotographModel.MontageTagSet.get(t.PbDataId)) && t.has(r.MontageTag)
    }
    Z$C(i) {
        var t = {
            Satisfied: !0,
            PartPositions: []
        };
        if (i.TargetPartCondition && 0 !== i.TargetPartCondition.Tags.length)
            for (const n of i.TargetPartCondition.Tags) {
                var o = UE.NewArray(UE.Actor),
                    a = (0, puerts_1.$ref)(o);
                UE.KuroCollectActorComponent.GetActorsWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(n), 0, a), o = (0, puerts_1.$unref)(a);
                let r = !1,
                    e = void 0;
                for (let t = 0; t < o.Num(); t++) {
                    var s = o.Get(t);
                    if (s?.IsValid()) {
                        s = PhotoTargetCandidate.CreateFromActor(s);
                        if (this.H$C(s, i)) {
                            r = !0, e = s.GetPosition();
                            break
                        }
                    }
                }
                r ? e && t.PartPositions.push(e) : t.Satisfied = !1
            }
        return t
    }
    N$C(t) {
        t = t.PhotoTargets;
        if (!t || 0 === t.length) return !0;
        let r = !0;
        for (const i of t) {
            var e = this.W$C(i);
            i.IsOptionalTarget || (r = r && e)
        }
        return r
    }
    IsInRange(t, r) {
        switch (r.Type) {
            case "CircleRange":
                var e = r.Pos,
                    i = e.X ?? 0,
                    e = e.Z ?? 0,
                    o = r.Radius ?? 0,
                    i = t.X - i,
                    e = t.Z - e;
                return i * i + e * e <= o * o;
            case "BoxRange":
                var i = r.Pos,
                    e = r.Size,
                    o = i.X ?? 0,
                    a = i.Y ?? 0,
                    i = i.Z ?? 0,
                    s = e?.X ?? 0,
                    n = e?.Y ?? 0,
                    e = e?.Z ?? 0,
                    h = r.Rotator;
                if (!h) return Math.abs(t.X - o) <= s && Math.abs(t.Y - a) <= n && Math.abs(t.Z - i) <= e;
                MathUtils_1.MathUtils.CommonTempVector.Set(t.X - o, t.Y - a, t.Z - i), MathUtils_1.MathUtils.CommonTempRotator.Set(h.X ?? 0, h.Y ?? 0, h.Z ?? 0), MathUtils_1.MathUtils.CommonTempRotator.Quaternion(MathUtils_1.MathUtils.CommonTempQuat), MathUtils_1.MathUtils.CommonTempQuat.UnRotateVector(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempVector2);
                o = MathUtils_1.MathUtils.CommonTempVector2.X, a = MathUtils_1.MathUtils.CommonTempVector2.Y, i = MathUtils_1.MathUtils.CommonTempVector2.Z;
                return Math.abs(o) <= s && Math.abs(a) <= n && Math.abs(i) <= e;
            case "Cylinder":
                var h = r.Pos,
                    o = r.Radius ?? 0,
                    s = r.Height ?? 0,
                    a = h.X ?? 0,
                    n = h.Y ?? 0,
                    i = h.Z ?? 0,
                    e = s / 2,
                    h = t.X - a,
                    s = t.Z - i;
                return o * o < h * h + s * s ? !1 : -e <= (a = t.Y - n) && a <= e;
            default:
                return !1
        }
    }
    GetLastSatisfiedTrackingPoints() {
        return this.D$C
    }
}
exports.PhotographNodeChecker = PhotographNodeChecker;
//# sourceMappingURL=PhotographNodeChecker.js.map