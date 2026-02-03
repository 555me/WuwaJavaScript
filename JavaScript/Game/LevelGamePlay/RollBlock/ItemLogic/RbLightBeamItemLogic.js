"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RbLightBeamItemLogic = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SceneInteractionManager_1 = require("../../../Render/Scene/Interaction/SceneInteractionManager"),
    GameSplineUtils_1 = require("../../Common/GameSplineUtils"),
    RbItemLogicBase_1 = require("./RbItemLogicBase"),
    LIGHT_BEAM_BOX_EXTENT_WIDTH = 5,
    LIGHT_BEAM_BOX_EXTENT_HEIGHT = 5;
class RbLightBeamItemLogic extends RbItemLogicBase_1.RbItemLogicBase {
    constructor() {
        super(...arguments), this.zln = void 0, this.rvi = void 0, this.jUn = void 0, this.h3g = void 0, this.lsg = UE.NewArray(UE.VectorDouble), this.UAe = Vector_1.Vector.Create(0, 0, 0), this.mWi = void 0, this.vtn = void 0, this._sg = Vector_1.Vector.Create(0, LIGHT_BEAM_BOX_EXTENT_WIDTH, LIGHT_BEAM_BOX_EXTENT_HEIGHT), this.usg = UE.NewArray(UE.VectorDouble), this.GAg = UE.NewArray(UE.VectorDouble), this.l3g = new UE.VectorDouble, this.csg = !1, this.Nmn = (t, e) => {
            var i;
            this.csg || (i = this.ftn(e)) && i.Id === this.Owner.Entity.Id || (this._3g(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RollBlock", 93, "[RbLightBeamItemLogic] OnActorOverlapCallback", ["CreatureDataId", this.Owner.CreatureDataId], ["actor", e.GetName()], ["selfEntity", this.Owner.Entity.Id], ["actorEntity", i?.Id], ["impactPoint", this.l3g]))
        }, this.F0n = t => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("RollBlock", 93, "[RbLightBeamItemLogic] SceneItemLockPropChange", ["isLock", t], ["CreatureDataId", this.Owner.CreatureDataId], ["selfEntity", this.Owner.Entity.Id]), t ? (this.u3g(), this.lsg.Empty(), this.usg.Empty(), this.v$m()) : (this._3g(), this.p$m())
        }
    }
    Start(t) {
        var e = this.Owner.ActorTransform,
            e = (this.zln = e.GetLocation(), this.vtn = this.Owner.Entity.GetComponent(91), t);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RollBlock", 93, "[RbLightBeamItemLogic.Start] 激光机关初始化", ["CreatureDataId", this.Owner.CreatureDataId], ["selfEntity", this.Owner.Entity.Id], ["LaserPoints", e.rYf]), this.gsg(e.rYf), 1 < this.lsg.Num() && (this.Csg(), this._3g()), this.p$m(), EventSystem_1.EventSystem.AddWithTarget(this.Owner.Entity, EventDefine_1.EEventName.OnSceneItemLockPropChange, this.F0n)
    }
    End() {
        this.u3g(), this.lsg.Empty(), this.usg.Empty(), this.mWi = void 0, this.v$m(), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner.Entity, EventDefine_1.EEventName.OnSceneItemLockPropChange, this.F0n)
    }
    OnStateChange(t) {
        -1278190765 === t && (this.u3g(), this.v$m(), this.lsg.Empty(), this.usg.Empty(), this.mWi = void 0)
    }
    OnRbItemUpdate(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RollBlock", 93, "[RbLightBeamItemLogic.OnRbItemUpdate] 激光机关更新", ["CreatureDataId", this.Owner.CreatureDataId], ["selfEntity", this.Owner.Entity.Id], ["LaserPoints", t.rYf]), t = this.gsg(t.rYf);
        this.csg = !0, 1 < this.lsg.Num() && (t && this.Csg(), this._3g(), this.c3g()), this.csg = !1
    }
    gsg(t) {
        if (0 < t.length) {
            var e = Vector_1.Vector.Create(t[0]),
                t = Vector_1.Vector.Create(t[t.length - 1]);
            if (0 < this.usg.Num()) {
                var i = Vector_1.Vector.Create(this.GAg.Get(0)),
                    s = Vector_1.Vector.Create(this.GAg.Get(this.GAg.Num() - 1));
                if (e.Equals(i, MathCommon_1.MathCommon.KindaSmallNumber) && t.Equals(s, MathCommon_1.MathCommon.KindaSmallNumber)) return !1
            }
            this.lsg.Empty(), this.usg.Empty(), this.GAg.Empty(), this.lsg.Add(new UE.VectorDouble(e.X - this.zln.X, e.Y - this.zln.Y, e.Z - this.zln.Z));
            i = new UE.VectorDouble(e.X, e.Y, e.Z);
            return this.usg.Add(i), this.GAg.Add(i), e.Equals(t, MathCommon_1.MathCommon.KindaSmallNumber) || (this.lsg.Add(new UE.VectorDouble(t.X - this.zln.X, t.Y - this.zln.Y, t.Z - this.zln.Z)), s = new UE.VectorDouble(t.X, t.Y, t.Z), this.usg.Add(s), this.GAg.Add(s)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RollBlock", 93, "[RbLightBeamItemLogic.UpdatePoints] 激光点更新", ["CreatureDataId", this.Owner.CreatureDataId], ["FirstPoint", e], ["LastPoint", t]), !0
        }
        return !1
    }
    _3g() {
        this.d3g(), this.l3g.Equals(this.usg.Get(this.usg.Num() - 1), MathCommon_1.MathCommon.KindaSmallNumber) && this.rvi || (this.usg.Set(this.usg.Num() - 1, this.l3g), this.lsg.Set(this.lsg.Num() - 1, this.l3g.op_Subtraction(this.zln)), this.fsg())
    }
    Csg() {
        var t = this.usg.Get(0),
            e = this.usg.Get(this.usg.Num() - 1),
            i = MathUtils_1.MathUtils.GetCenterOfPoints([Vector_1.Vector.Create(t), Vector_1.Vector.Create(e)]),
            i = this.Owner.ActorComp.ActorTransform.InverseTransformPosition(i.ToUeVector()),
            t = t.op_Subtraction(e).Size();
        this._sg.X = .5 * t, this.vtn.UpdateBoxRange(i, this._sg.ToUeVector())
    }
    d3g() {
        this.WYr(this.GAg.Get(0), this.GAg.Get(this.GAg.Num() - 1)), TraceElementCommon_1.TraceElementCommon.BoxTrace(this.mWi, "[RbLightBeamItemLogic.UpdateLightBeam]");
        var t = this.mWi.HitResult;
        if (t && t.bBlockingHit && t.Actors.Get(0)?.IsValid()) return this.l3g.X = t.ImpactPointX_Array.Get(0), this.l3g.Y = t.ImpactPointY_Array.Get(0), void(this.l3g.Z = t.ImpactPointZ_Array.Get(0));
        t = this.GAg.Num() - 1;
        this.l3g.X = this.GAg.Get(t).X, this.l3g.Y = this.GAg.Get(t).Y, this.l3g.Z = this.GAg.Get(t).Z
    }
    c3g() {
        var t, e, i, s, h;
        this.h3g || 0 !== this.lsg.Num() && (t = ControllerHolder_1.ControllerHolder.RollBlockController.GameplaySetting?.LightBeamStartEffect.ToAssetPathName()) && (e = new UE.TransformDouble, s = this.usg.Get(0), h = this.usg.Get(this.usg.Num() - 1), (h = Vector_1.Vector.Create(h.op_Subtraction(s))).Normalize(), i = MathUtils_1.MathUtils.GetAngleByVectorDot(Vector_1.Vector.LeftVectorProxy, h), i = new UE.Rotator(0, i, 0), s = s.op_Addition(h.ToUeVector().op_Multiply(50)), e.SetTranslation(s), e.SetRotation(i.Quaternion()), h = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, e, t, "[RbLightBeamItemLogic] HitEffect]", new EffectContext_1.EffectContext(this.Owner.Entity.Id)), EffectSystem_1.EffectSystem.GetEffectActor(h).K2_AttachToActor(this.Owner.ActorComp.Owner, void 0, 1, 1, 1, !1), this.h3g = h)
    }
    fsg() {
        if (this.m3g(), 0 !== this.lsg?.Num()) {
            var e = ControllerHolder_1.ControllerHolder.RollBlockController.GameplaySetting?.LightBeamEffect.ToAssetPathName();
            if (this.UAe.FromUeVector(this.zln), e) {
                var i = GameSplineUtils_1.GameSplineUtils.GenerateGuideEffect(this.UAe, this.lsg, e);
                if (!i) return void(Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 93, "[RbLightBeamItemLogic] GenerateGuideEffect failed", ["CreatureDataId", this.Owner.CreatureDataId], ["EffectPath", e]));
                this.rvi = i.EffectHandle;
                var s = i.SplineComp;
                if (s) {
                    var h = s.GetNumberOfSplinePoints();
                    for (let t = 0; t < h; t++) s.SetSplinePointType(t, 0, !1);
                    s.UpdateSpline()
                }
            }
            e = this.GAg.Get(this.GAg.Num() - 1), i = this.usg.Get(this.usg.Num() - 1);
            let t = void 0;
            var r = new UE.TransformDouble;
            e.Equals(i, MathCommon_1.MathCommon.KindaSmallNumber) ? (t = ControllerHolder_1.ControllerHolder.RollBlockController.GameplaySetting?.LightBeamHitWallEffect.ToAssetPathName(), e = this.usg.Get(0), (e = Vector_1.Vector.Create(e.op_Subtraction(i))).Normalize(), i = MathUtils_1.MathUtils.GetAngleByVectorDot(Vector_1.Vector.RightVectorProxy, e), e = new UE.Rotator(0, i, 0), r.SetRotation(e.Quaternion())) : t = ControllerHolder_1.ControllerHolder.RollBlockController.GameplaySetting?.LightBeamHitEffect.ToAssetPathName(), t && (r.SetTranslation(this.usg.Get(this.usg.Num() - 1)), i = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, r, t, "[RbLightBeamItemLogic] HitEffect]", new EffectContext_1.EffectContext(this.Owner.Entity.Id)), EffectSystem_1.EffectSystem.GetEffectActor(i).K2_AttachToActor(this.Owner.ActorComp.Owner, void 0, 1, 1, 1, !1), this.jUn = i)
        }
    }
    WYr(t, e) {
        if (!this.mWi) {
            this.mWi = UE.NewObject(UE.TraceBoxElement.StaticClass()), this.mWi.bIgnoreSelf = !0, this.mWi.bIsSingle = !0, this.mWi.ActorsToIgnore.Empty();
            var i = SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionAllActorsInLevel(this.Owner.ActorComp.GetSceneInteractionLevelHandleId());
            for (let t = 0; t < i.Num(); t++) this.mWi.ActorsToIgnore.Add(i.Get(t));
            this.mWi.SetBoxHalfSize(LIGHT_BEAM_BOX_EXTENT_WIDTH, LIGHT_BEAM_BOX_EXTENT_WIDTH, LIGHT_BEAM_BOX_EXTENT_HEIGHT);
            var s = UE.NewArray(UE.BuiltinByte),
                s = (s.Add(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), s.Add(QueryTypeDefine_1.KuroObjectTypeQuery.WorldDynamic), (0, puerts_1.$ref)(s));
            this.mWi.SetObjectTypesQuery(s), this.mWi.WorldContextObject = this.Owner.ActorComp.Owner
        }
        this.mWi.SetStartLocation(t.X, t.Y, t.Z), this.mWi.SetEndLocation(e.X, e.Y, e.Z)
    }
    ftn(t) {
        if (t?.IsValid()) return ModelManager_1.ModelManager.CreatureModel.GetEntityByChildActor(t)
    }
    p$m() {
        EventSystem_1.EventSystem.HasWithTarget(this.Owner.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn) || EventSystem_1.EventSystem.AddWithTarget(this.Owner.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn)
    }
    v$m() {
        EventSystem_1.EventSystem.HasWithTarget(this.Owner.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Owner.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn)
    }
    u3g() {
        this.m3g(), this.h3g && (EffectSystem_1.EffectSystem.StopEffectById(this.h3g, "RbLightBeamItemLogic StopAllEffect", !0), this.h3g = void 0)
    }
    m3g() {
        this.rvi && (EffectSystem_1.EffectSystem.StopEffectById(this.rvi, "RbLightBeamItemLogic StopBeamEffect", !0), this.rvi = void 0), this.jUn && (EffectSystem_1.EffectSystem.StopEffectById(this.jUn, "RbLightBeamItemLogic StopBeamEffect", !0), this.jUn = void 0)
    }
}
exports.RbLightBeamItemLogic = RbLightBeamItemLogic;
//# sourceMappingURL=RbLightBeamItemLogic.js.map