"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RangeCheck = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager");
class SRangeContainer {
    constructor() {
        this.RangeComponentShape = void 0, this.uWs = [], this.RangeComponentShape = void 0
    }
    Clear() {
        this.uWs.length = 0
    }
    CheckPositionReached(e) {
        for (const t of this.uWs)
            if (t.CheckPositionReached(e)) return !0;
        return !1
    }
    MakeRange(e) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e);
        if (t) {
            var r = (0, IComponent_1.getComponent)(t.ComponentsData, "RangeComponent");
            if (r) switch (this.RangeComponentShape = r.Shape, r.Shape.Type) {
                case "Sphere":
                    var i = new SSphereRange;
                    return this.TqC(i, t, r.Shape);
                case "Box":
                    i = new SBoxRange;
                    return this.TqC(i, t, r.Shape);
                case "Cylinder":
                    i = new SCylinderRange;
                    return this.TqC(i, t, r.Shape);
                case "Volume":
                    i = new SVolumeRange;
                    return this.TqC(i, t, r.Shape);
                case "Combination": {
                    let e = !0;
                    for (const s of r.Shape.CombinationShapes) switch (s.Type) {
                        case "Sphere":
                            var o = new SSphereRange;
                            e = e && this.TqC(o, t, s);
                            break;
                        case "Box":
                            o = new SBoxRange;
                            e = e && this.TqC(o, t, s)
                    }
                    return e
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Controller", 72,
                `[RangeCheck] MakeRange 但是 entityPbId:${e}, 没有RangeComponent`)
        }
        return !1
    }
    TqC(e, t, r) {
        return !(!e || !e.MakeRange(t, r) || (this.uWs.push(e), 0))
    }
}
class SRange {
    CheckPositionReached(e) {
        return !1
    }
    MakeRange(e, t) {
        return !1
    }
}
class SBoxRange extends SRange {
    constructor() {
        super(...arguments), this.RqC = Vector_1.Vector.Create(0, 0, 0), this.LqC = Vector_1.Vector.Create(0, 0, 0),
            this.bqC = Vector_1.Vector.Create(0, 0, 0), this.wqC = Vector_1.Vector.Create(0, 0, 0), this.PqC = 0,
            this.AqC = 0
    }
    CheckPositionReached(e) {
        var t, r, i, o;
        return !!e && !(this.PqC < e.Z || this.AqC > e.Z) && (t = this.RqC, r = this.LqC, i = this.bqC, o = this
                .wqC, !!(t && r && i && o)) && 0 <= this.KGo(e, t, r) * this.KGo(e, o, i) && 0 <= this.KGo(e, r,
            o) * this.KGo(e, i, t)
    }
    MakeRange(e, t) {
        var r, i, o;
        return "Box" === t.Type && (r = e.Transform.Pos, e = e.Transform.Rot, i = t.Center, o = t.Size, t = t
            .Rotator, e = Rotator_1.Rotator.Create(e?.Y ?? 0 + (t?.Y ?? 0), e?.Z ?? 0 + (t?.Z ?? 0), e?.X ?? 0 +
                (t?.X ?? 0))
            .Quaternion(), t = Vector_1.Vector.Create(r.X + (i?.X ?? 0), r.Y + (i?.Y ?? 0), r.Z + (i?.Z ?? 0)),
            r = Transform_1.Transform.Create(e, t, Vector_1.Vector.OneVector), i = Vector_1.Vector.Create(), e =
            Vector_1.Vector.Create(o.X, -o.Y, -o.Z), r.TransformPosition(e, i), this.RqC.Set(i.X, i.Y, i.Z), e
            .Set(-o.X, -o.Y, -o.Z), r.TransformPosition(e, i), this.LqC.Set(i.X, i.Y, i.Z), e.Set(o.X, o.Y, -o
                .Z), r.TransformPosition(e, i), this.bqC.Set(i.X, i.Y, i.Z), e.Set(-o.X, o.Y, -o.Z), r
            .TransformPosition(e, i), this.wqC.Set(i.X, i.Y, i.Z), e.Set(-o.X, o.Y, o.Z), r.TransformPosition(e,
                i), t = i.Z, e.Set(-o.X, o.Y, -o.Z), r.TransformPosition(e, i), o = i.Z, this.PqC = t, this
            .AqC = o, !0)
    }
    KGo(e, t, r) {
        return (r.X - t.X) * (e.Y - t.Y) - (e.X - t.X) * (r.Y - t.Y)
    }
}
class SSphereRange {
    constructor() {
        this.Znl = -0, this.l$t = void 0, this.Znl = 0, this.l$t = Vector_1.Vector.Create(0, 0, 0)
    }
    CheckPositionReached(e) {
        return !!this.l$t && Vector_1.Vector.Distance(e, this.l$t) < this.Znl
    }
    MakeRange(e, t) {
        var r;
        return "Sphere" === t.Type && (r = t.Center, e = e.Transform.Pos, this.l$t = Vector_1.Vector.Create(e.X + (r
            ?.X ?? 0), e.Y + (r?.Y ?? 0), e.Z + (r?.Z ?? 0)), this.Znl = t.Radius, !0)
    }
}
class SCylinderRange {
    constructor() {
        this.p$t = 0, this.v$t = 0, this.l$t = void 0
    }
    CheckPositionReached(e) {
        return !!this.l$t && !(Vector_1.Vector.Dist2D(e, this.l$t) > this.p$t) && (e = e.Z - this.l$t.Z) <= this
            .v$t / 2 && e >= -this.v$t / 2
    }
    MakeRange(e, t) {
        var r;
        return "Cylinder" === t.Type && (r = t.Center, e = e.Transform.Pos, this.l$t = Vector_1.Vector.Create(e.X +
                (r?.X ?? 0), e.Y + (r?.Y ?? 0), e.Z + (r?.Z ?? 0)), this.p$t = t.Radius, this.v$t = t.Height, !
            0)
    }
}
class SVolumeRange {
    constructor() {
        this.VolumeKey = void 0, this.UqC = 0
    }
    CheckPositionReached(e) {
        if (!this.VolumeKey) return Log_1.Log.CheckError() && Log_1.Log.Error("Controller", 72,
            `[RangeCheck] CheckReachedPosition Volume 但是 entityPbId:${this.UqC} 没有配置VolumeKey`), !1;
        var t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
            .KuroTriggerVolumeManager.StaticClass());
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Controller", 72,
            "[RangeCheck] CheckReachedPosition Volume 但是KuroTriggerVolumeManager无效"), !1;
        t = t.GetKuroTriggerVolume(FNameUtil_1.FNameUtil.GetDynamicFName(this.VolumeKey));
        if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Controller", 72,
            `[RangeCheck] CheckReachedPosition Volume 但是${this.UqC}:${this.VolumeKey}不存在`), !1;
        e = ActorSystem_1.ActorSystem.Get(UE.TriggerSphere.StaticClass(), new UE.TransformDouble(e.ToUeVector()));
        if (!e) return !1;
        let r = !1;
        var i = (0, puerts_1.$ref)(void 0);
        return t.GetOverlappingActors(i), -1 !== (0, puerts_1.$unref)(i)
            .FindIndex(e) && (r = !0), ActorSystem_1.ActorSystem.Put("CheckReachedPosition Volume", e), r
    }
    MakeRange(e, t) {
        return "Volume" === t.Type && (this.VolumeKey = t.VolumeKey, this.UqC = e.Id, !0)
    }
}
class RangeCheck {
    constructor() {
        this.RangeMap = void 0, this.PlayerPosition = void 0, this.RangeMap = new Map
    }
    OnInit() {
        return !0
    }
    OnClear() {
        for (var [, e] of this.RangeMap) e.Clear();
        return this.RangeMap.clear(), !(this.RangeMap = void 0)
    }
    GetOrAdd(e) {
        if (!this.RangeMap) return this.MakeRange(e) ? this.RangeMap.get(e) : void 0;
        if (!this.RangeMap.get(e) && !this.MakeRange(e)) return;
        return this.RangeMap.get(e)
    }
    MakeRange(e) {
        var t = new SRangeContainer;
        return t.MakeRange(e), this.RangeMap.set(e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Controller", 45,
            "EntityRange创建成功", ["entityId", e]), !0
    }
    MapCheckReached() {
        const r = new Array;
        return this.RangeMap?.forEach((e, t) => {
            this.CheckReached(t) && r.push(t)
        }), r
    }
    CheckReached(e) {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return !!(t && e && (this.PlayerPosition = t.Entity.GetComponent(1)
            ?.ActorLocationProxy, this.PlayerPosition) && (t = this.RangeMap.get(e))) && t.CheckPositionReached(
            this.PlayerPosition)
    }
    Remove(e) {
        this.RangeMap && this.RangeMap.get(e) && this.RangeMap.delete(e)
    }
    MapCheckReachedPosition(r) {
        let i = void 0;
        return this.RangeMap?.forEach((e, t) => {
            this.CheckReachedPosition(t, r) && (i = t)
        }), i
    }
    CheckReachedPosition(e, t) {
        return !!e && !!(e = this.RangeMap.get(e)) && e.CheckPositionReached(t)
    }
}
exports.RangeCheck = RangeCheck;
//# sourceMappingURL=RangeCheck.js.map
