"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueRopeVerletPhysics = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../../../../../../GlobalData"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueRopeVerletPhysics extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.NBa = void 0, this.p$o = void 0, this.gxC = void 0, this.fxC = void 0, this.$3C = 0, this.ITl = void 0
    }
    OnInit() {
        this.p$o = new Array;
        var i = this.CueConfig.Socket.split("#");
        for (let t = 0, e = i?.length; t < e; t++) this.p$o.push(FNameUtil_1.FNameUtil.GetDynamicFName(i[t]));
        this.NBa = this.Instigator?.Entity?.CheckGetComponent(3)?.Actor
    }
    OnTick(t) {
        var e, i;
        this.gxC && (this.ActorInternal.bHidden ? this.fxC && this.fxC.SetActorHiddenInGame(!0) : (this.fxC && this.fxC.SetActorHiddenInGame(!1), e = this.Cip(), this.W3C(), i = this.ITl, this.gxC.SetStartPosition(e), this.gxC.SetEndPosition(i), this.gxC.bEnablePhysics || this.gxC.SimulatePhysics(t)))
    }
    OnCreate() {
        var t, e;
        this.fxC = this.CxC(), this.fxC ? (this.gxC = this.fxC.GetComponentByClass(UE.RopeVerletComponent.StaticClass()), this.gxC ? (this.pxC(), this.W3C(), t = this.Cip(), e = this.ITl, this.gxC.ClearSplinePoints(), this.gxC.AddSplinePoint(t, 1, !1), this.gxC.AddSplinePoint(e, 1, !1), this.gxC.UpdateSpline(), this.gxC.InitializeVerlet(), this.gxC.SetStartPosition(t), this.gxC.SetEndPosition(e), this.IsActive = !0, this.CueConfig.Path && this.vxC(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 101, "物理绳索创建成功", ["Actor", this.ActorInternal.GetName()], ["SegmentCount", this.gxC.SegmentCount], ["HasMonster", this.mip()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 101, "获取RopeVerletComponent失败")) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 101, "创建物理绳索Actor失败")
    }
    OnDestroy() {
        this.IsActive = !1, this.fxC && (ActorSystem_1.ActorSystem.Put("GameplayCueRopeVerletPhysics.Destroy", this.fxC), this.fxC = void 0), this.gxC = void 0
    }
    static IsSingleInstance() {
        return !1
    }
    Cip() {
        var t = this.mip() ? this.p$o[1] : this.p$o[0];
        return t ? this.ActorInternal.Mesh.GetSocketLocation(t) : this.ActorInternal.K2_GetActorLocation()
    }
    W3C() {
        var t, e;
        this.mip() ? this.ITl = this.p$o[0] ? this.NBa.Mesh.GetSocketLocation(this.p$o[0]) : this.NBa.K2_GetActorLocation() : (t = this.ActorInternal.K2_GetActorLocation(), e = this.ActorInternal.GetActorForwardVector(), this.ITl = new UE.Vector(t.X + e.X * this.$3C, t.Y + e.Y * this.$3C, t.Z + e.Z * this.$3C))
    }
    mip() {
        return !!this.NBa?.IsValid() && this.NBa !== this.ActorInternal
    }
    CxC() {
        var t = new UE.TransformDouble,
            t = (t.SetLocation(new UE.VectorDouble(0, 0, 0)), t.SetRotation(new UE.Quat(0, 0, 0, 1)), t.SetScale3D(new UE.VectorDouble(1, 1, 1)), ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), t));
        if (t) {
            if (GlobalData_1.GlobalData.IsPlayInEditor && t.SetActorLabel(this.ActorInternal.GetActorLabel() + ":RopeVerletPhysics"), t.AddComponentByClass(UE.RopeVerletComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)) return t;
            ActorSystem_1.ActorSystem.Put("GameplayCueRopeVerletPhysics.CreateFailed", t)
        }
    }
    pxC() {
        var t, e;
        this.gxC && (t = this.mip() ? GameplayCueRopeVerletPhysics.pip : GameplayCueRopeVerletPhysics.vip, (e = UE.RopeVerletDataAsset.Load(t)) ? (this.gxC.ApplyDataAsset(e), this.$3C = e.FallbackForwardOffset) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 101, "加载RopeVerletDataAsset失败", ["Path", t]), this.gxC.bEnablePhysics = !1)
    }
    vxC() {
        this.gxC && this.fxC && ResourceSystem_1.ResourceSystem.LoadAsync(this.CueConfig.Path, UE.NiagaraSystem, t => {
            var e;
            this.IsActive && t?.IsValid() && this.fxC?.IsValid() && ((e = this.fxC.AddComponentByClass(UE.NiagaraComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)) ? (e.SetAsset(t), UE.KuroRenderingRuntimeBPPluginBPLibrary.SetNiagaraSplineComponent(e, "NewSpline", this.gxC)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 101, "创建NiagaraComponent失败"))
        })
    }
}(exports.GameplayCueRopeVerletPhysics = GameplayCueRopeVerletPhysics).vip = "/Game/Aki/Render/RuntimeBP/RopeEffectComponent/DA/StaticRopeVerletDA.StaticRopeVerletDA", GameplayCueRopeVerletPhysics.pip = "/Game/Aki/Render/RuntimeBP/RopeEffectComponent/DA/DynamicRopeVerletDA.DynamicRopeVerletDA";
//# sourceMappingURL=GameplayCueRopeVerletPhysics.js.map