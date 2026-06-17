"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhotographNodeChecker = exports.PhotoTargetCandidate = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringBuilder_1 = require("../../../Core/Utils/StringBuilder");
IQuest_1 = require("../../../UniverseEditor/Interface/IQuest");
IUtil_1 = require("../../../UniverseEditor/Interface/IUtil");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
TimeOfDayDefine_1 = require("../TimeOfDay/TimeOfDayDefine");
PART = "_part_";
CUSTOM = "_custom_";
TAGGED = "_tagged_";
REQUIRED = "_required_";
class PhotoTargetCandidate
{

    constructor(t, r)
    {

        this.Jh = t;
        this.OC = r
    }
    GetPosition()
    {

        var t;
        return void 0 !== this.Jh ? (this.Jh.Entity?.GetComponent(1))?.ActorLocationProxy : void 0 !== this.OC ? (t = this.OC.D_K2_GetActorLocation(), Vector_1.Vector.Create(t.X, t.Y, t.Z)) : void 0
    }
    GetPbDataId()
    {

        return this.Jh?.PbDataId
    }
    GetActor()
    {

        return void 0 !== this.Jh ? (this.Jh.Entity?.GetComponent(1))?.Owner : this.OC
    }
    static CreateFromEntity(t)
    {

        return new PhotoTargetCandidate(t, void 0)
    }
    static CreateFromActor(t)
    {

        return new PhotoTargetCandidate(void 0, t)
    }
}
exports.PhotoTargetCandidate = PhotoTargetCandidate;
class PhotographNodeChecker
{

    constructor()
    {

        this.WzC = [];
        this.KzC = [];
        this.QzC = new StringBuilder_1.StringBuilder;
        this.XzC = [t => this.YzC(t);
t => this.zzC(t);
t => this.JzC(t);
t => this.ZzC(t);
t => this.eJC(t)]
    }
    tJC(...t)
    {

        return this.QzC.Clear();
        this.QzC.Append(...t);
        this.QzC.ToString()
    }
    CheckPhotographNode(t)
    {

        this.WzC.length = 0;
        var r = t.OverrideConfig;
        if (r)
            for (const e of this.XzC)
                if (!e(r)) return !1;
        return !0
    }
    YzC(t)
    {

        t = t.TimeCondition;
        if (!t) return !0;
        var r = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Minute;
        e = t.TimeRange.Start.Hour * TimeOfDayDefine_1.TOD_MINUTE_PER_HOUR + t.TimeRange.Start.Min;
        i = t.TimeRange.End.Hour * TimeOfDayDefine_1.TOD_MINUTE_PER_HOUR + t.TimeRange.End.Min;
        let a = !1;
        return (a = i < e ? e <= r || r <= i : e < i ? e <= r && r <= i : r === e) === ("Eq" === t.Compare)
    }
    zzC(t)
    {

        return !0
    }
    JzC(t)
    {

        var r;
        t = t.FovCondition;
        return !t || !(r = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure()) || MathUtils_1.MathUtils.InRangeArray(r.GetFov(), [t.MinFov, t.MaxFov])
    }
    ZzC(t)
    {

        t = t.SequenceCondition?.SequencePath;
        return !t || ModelManager_1.ModelManager.PhotographModel.SequenceInValidSectionSet.has(t)
    }
    iJC(t, r)
    {

        var e;
        i = t.GetPosition();
        return !!i && (e = this.rJC(t, r); this.oJC(i, r, e; t.GetActor()))
    }
    oJC(t, r, e, i)
    {

        var a = ModelManager_1.ModelManager.PhotographModel.CameraTransformProxy.GetLocation();
        o = r.TargetCameraDistanceCondition?.MaxDistance;
        if (void 0 !== o)
        {

            var s = t.X - a.X;
            n = t.Y - a.Y;
            a = t.Z - a.Z;
            if (o * o < s * s + n * n + a * a) return !1
        }
        o = r.TargetPosCondition;
        return !(o?.Range && !this.IsInRange(t, o.Range) || !ControllerHolder_1.ControllerHolder.PhotographController.CheckInUi(t)) && (s = t.ToUeVectorOld(!0), ControllerHolder_1.ControllerHolder.PhotographController.CheckLineTrace(s, e, i))
    }
    rJC(t, r)
    {

        var e = this.KzC;
        return e.length = 0;
        r.Type === IQuest_1.ETakePhoto2TargetType.Entity ? e.push(r.EntityId) : r.Type === IQuest_1.ETakePhoto2TargetType.PhotoTargetEntity ? e.push(r.EntityId) : r.Type === IQuest_1.ETakePhoto2TargetType.TaggedEntity && void 0 !== (r = t.GetPbDataId()) && e.push(r), e
    }
    nJC(t)
    {

        switch (t.Type)
        {

            case IQuest_1.ETakePhoto2TargetType.Entity:
                return this.sJC(t);
            case IQuest_1.ETakePhoto2TargetType.PhotoTargetEntity:
                return this.aJC(t);
            case IQuest_1.ETakePhoto2TargetType.TaggedEntity:
                return this.hJC(t);
            case IQuest_1.ETakePhoto2TargetType.TaggedActor:
                return this.lJC(t);
            default:
                return !0
        }
    }
    sJC(r)
    {

        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r.EntityId);
        if (!t?.Entity?.Valid) return !1;
        if (!this._JC(t, r.TargetPlayMontageCondition)) return !1;
        if (!this.uJC(t, r.TargetAnsTagCondition)) return !1;
        var e = this.cJC(r);
        if (!e.Satisfied) return !1;
        var t = PhotoTargetCandidate.CreateFromEntity(t);
        i = this.iJC(t, r);
        if (i)
            if (0 < e.PartPositions.length)
                for (let t = 0; t < e.PartPositions.length; t++)
                {

                    var a = e.PartPositions[t];
                    a && this.WzC.push(
                    {

                        Position: a,
                        IsOptional: r.IsOptionalTarget ?? !1,
                        Id: this.tJC(r.EntityId, PART, t)
                    })
                }
        else
        {

            t = t.GetPosition();
            t && this.WzC.push(
            {

                Position: t,
                IsOptional: r.IsOptionalTarget ?? !1,
                Id: String(r.EntityId)
            })
        }
        return i
    }
    aJC(t)
    {

        var r = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.EntityId);
        if (!r?.Entity?.Valid) return !1;
        var r = PhotoTargetCandidate.CreateFromEntity(r);
        e = ControllerHolder_1.ControllerHolder.PhotographController.GetAllCheckPoints(t.EntityId);
        if (!e || 0 === e.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Photograph", 26, "[PhotographNodeChecker] 获取拍照目标实体检查点失败", ["EntityId", t.EntityId]), !1;
        var i = this.rJC(r, t);
        a = r.GetActor();
        let o = !0;
        var s = [];
        for (const n of e) this.oJC(n, t, i, a) ? s.push(n) : o = !1;
        return this.dJC(t, s, r, o), o
    }
    dJC(t, i, r, a)
    {

        var e = ControllerHolder_1.ControllerHolder.PhotographController.GetPointType(t.EntityId);
        o = e?.Type;
        s = t.IsOptionalTarget ?? !1;
        n = String(t.EntityId);
        switch (o)
        {

            case "EntityZero":
                var h = r.GetPosition();
                return void(h && a && this.WzC.push(
                {

                    Position: h,
                    IsOptional: s,
                    Id: n
                }));
            case "RequiredPointsCenter":
            {

                if (0 === i.length || !a) return;
                let t = 0;
                r = 0;
                e = 0;
                for (const f of i) t += f.X, r += f.Y, e += f.Z;
                h = i.length;
                return void this.WzC.push(
                {

                    Position: Vector_1.Vector.Create(t / h, r / h, e / h),
                    IsOptional: s,
                    Id: n
                })
            }
            case "CustomPoints":
                var _ = e?.Points;
                if (!_?.length || !a) return;
                var u = ControllerHolder_1.ControllerHolder.PhotographController.GetCheckEntityPosition(t.EntityId);
                if (!u) return;
                for (let t = 0; t < _.length; t++)
                {

                    var d = _[t];
                    l = (u.X ?? 0) + (d?.X ?? 0);
                    v = (u.Y ?? 0) + (d?.Y ?? 0);
                    d = (u.Z ?? 0) + (d?.Z ?? 0);
                    this.WzC.push(
                    {

                        Position: Vector_1.Vector.Create(l, v, d),
                        IsOptional: s,
                        Id: this.tJC(n, CUSTOM, t)
                    })
                }
                return;
            default:
                for (let t = 0; t < i.length; t++) this.WzC.push(
                {

                    Position: i[t],
                    IsOptional: s,
                    Id: this.tJC(n, REQUIRED, t)
                })
        }
    }
    hJC(r)
    {

        var e = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
        if (!e?.length) return r.TargetSatisfiedCount <= 0;
        var i = r.TargetSatisfiedCount;
        let a = 0;
        for (let t = 0; t < e.length; t++)
        {

            var o = e[t];
            if (o?.Entity?.Valid)
            {

                var s = o.Entity.GetComponent(0)?.GetBaseInfo()?.Category;
                if (s && (0, IUtil_1.matchCategory)(r.EntityCategory, s) && this._JC(o, r.TargetPlayMontageCondition) && this.uJC(o, r.TargetAnsTagCondition))
                {

                    s = PhotoTargetCandidate.CreateFromEntity(o);
                    if (this.iJC(s, r))
                    {

                        s = s.GetPosition();
                        if (s && this.WzC.push(
                            {

                                Position: s,
                                IsOptional: r.IsOptionalTarget ?? !1,
                                Id: this.tJC(o.PbDataId, TAGGED, t)
                            }), ++a >= i) return !0
                    }
                }
            }
        }
        return a >= i
    }
    lJC(r)
    {

        var e = r.TargetSatisfiedCount;
        if (e <= 0) return !0;
        var i = UE.NewArray(UE.Actor);
        t = (0, puerts_1.$ref)(i);
        UE.KuroCollectActorComponent.GetActorsWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(r.Tag), 0, t);
        i = (0, puerts_1.$unref)(t);
        let a = 0;
        for (let t = 0; t < i.Num(); t++)
        {

            var o = i.Get(t);
            if (o?.IsValid())
            {

                o = PhotoTargetCandidate.CreateFromActor(o);
                if (this.iJC(o, r))
                {

                    o = o.GetPosition();
                    if (o && this.WzC.push(
                        {

                            Position: o,
                            IsOptional: r.IsOptionalTarget ?? !1,
                            Id: this.tJC(r.Tag, t)
                        }), ++a >= e) return !0
                }
            }
        }
        return !1
    }
    _JC(t, r)
    {

        return !r?.MontagePath || !!(t = t.Entity?.GetComponent(49)) && t.MontageManager.GetCurrentMontagePath() === r.MontagePath
    }
    uJC(t, r)
    {

        return !r?.MontageTag || !!(t = ModelManager_1.ModelManager.PhotographModel.MontageTagSet.get(t.PbDataId)) && t.has(r.MontageTag)
    }
    cJC(i)
    {

        var t = {

            Satisfied: !0,
            PartPositions: []
        };
        if (i.TargetPartCondition && 0 !== i.TargetPartCondition.Tags.length)
            for (const n of i.TargetPartCondition.Tags)
            {

                var a = UE.NewArray(UE.Actor);
                o = (0, puerts_1.$ref)(a);
                UE.KuroCollectActorComponent.GetActorsWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(n), 0, o);
                a = (0, puerts_1.$unref)(o);
                let r = !1;
                e = void 0;
                for (let t = 0; t < a.Num(); t++)
                {

                    var s = a.Get(t);
                    if (s?.IsValid())
                    {

                        s = PhotoTargetCandidate.CreateFromActor(s);
                        if (this.iJC(s, i))
                        {

                            r = !0;
                            e = s.GetPosition();
                            break
                        }
                    }
                }
                r ? e && t.PartPositions.push(e) : t.Satisfied = !1
            }
        return t
    }
    eJC(t)
    {

        t = t.PhotoTargets;
        if (!t || 0 === t.length) return !0;
        let r = !0;
        for (const i of t)
        {

            var e = this.nJC(i);
            i.IsOptionalTarget || (r = r && e)
        }
        return r
    }
    IsInRange(t, r)
    {

        switch (r.Type)
        {

            case "CircleRange":
                var e = r.Pos;
                i = e.X ?? 0;
                e = e.Z ?? 0;
                a = r.Radius ?? 0;
                i = t.X - i;
                e = t.Z - e;
                return i * i + e * e <= a * a;
            case "BoxRange":
                var i = r.Pos;
                e = r.Size;
                a = i.X ?? 0;
                o = i.Y ?? 0;
                i = i.Z ?? 0;
                s = e?.X ?? 0;
                n = e?.Y ?? 0;
                e = e?.Z ?? 0;
                h = r.Rotator;
                if (!h) return Math.abs(t.X - a) <= s && Math.abs(t.Y - o) <= n && Math.abs(t.Z - i) <= e;
                MathUtils_1.MathUtils.CommonTempVector.Set(t.X - a, t.Y - o, t.Z - i), MathUtils_1.MathUtils.CommonTempRotator.Set(h.X ?? 0, h.Y ?? 0, h.Z ?? 0), MathUtils_1.MathUtils.CommonTempRotator.Quaternion(MathUtils_1.MathUtils.CommonTempQuat), MathUtils_1.MathUtils.CommonTempQuat.UnRotateVector(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempVector2);
                a = MathUtils_1.MathUtils.CommonTempVector2.X;
                o = MathUtils_1.MathUtils.CommonTempVector2.Y;
                i = MathUtils_1.MathUtils.CommonTempVector2.Z;
                return Math.abs(a) <= s && Math.abs(o) <= n && Math.abs(i) <= e;
            case "Cylinder":
                var h = r.Pos;
                a = r.Radius ?? 0;
                s = r.Height ?? 0;
                o = h.X ?? 0;
                n = h.Y ?? 0;
                i = h.Z ?? 0;
                e = s / 2;
                h = t.X - o;
                s = t.Z - i;
                return a * a < h * h + s * s ? !1 : -e <= (o = t.Y - n) && o <= e;
            default:
                return !1
        }
    }
    GetLastSatisfiedTrackingPoints()
    {

        return this.WzC
    }
}
exports.PhotographNodeChecker = PhotographNodeChecker;
//# sourceMappingURL=PhotographNodeChecker.js.map
