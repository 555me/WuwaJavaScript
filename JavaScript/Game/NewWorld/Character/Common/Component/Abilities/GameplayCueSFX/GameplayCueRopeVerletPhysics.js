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
    CharacterNameDefines_1 = require("../../../CharacterNameDefines"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueRopeVerletPhysics extends GameplayCueBase_1.GameplayCueBase {
        constructor() {
            super(...arguments), this.FPo = void 0, this.Yoi = "", this.p$o = void 0, this.gxC = void 0, this.fxC =
                void 0, this.$3C = 0, this.o90 = !1, this.n90 = void 0
        }
        OnInit() {
            this.p$o = new Array;
            var i = this.CueConfig.Socket.split("#");
            for (let t = 0, e = i?.length; t < e; t++) this.p$o.push(FNameUtil_1.FNameUtil.GetDynamicFName(i[t]));
            this.o90 = this.s90("FallbackFollowActor", !1)
        }
        OnTick(t) {
            var e, i;
            this.gxC && (this.ActorInternal.bHidden ? this.fxC?.SetActorHiddenInGame(!0) : (this.fxC
                ?.SetActorHiddenInGame(!1), this.cHr(), e = this.VV0(), i = this.HV0(), this.gxC
                .SetStartPosition(e), this.gxC.SetEndPosition(i), this.gxC.bEnablePhysics || this.gxC
                .SimulatePhysics(t)))
        }
        OnCreate() {
            var t, e;
            this.cHr(), this.fxC = this.CxC(), this.fxC ? (this.gxC = this.fxC.GetComponentByClass(UE
                .RopeVerletComponent.StaticClass()), this.gxC ? (this.pxC(), this.FQd() || this.o90 || (this
                    .n90 = this.fip()), t = this.VV0(), e = this.HV0(), this.jV0(t, e), this.IsActive = !0,
                this.CueConfig.Path && this.vxC(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 101,
                    "物理绳索创建成功", ["Actor", this.ActorInternal.GetName()], ["SegmentCount", this.gxC
                        .SegmentCount
                    ], ["HasTarget", this.FQd()])) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle",
                101, "获取RopeVerletComponent失败")) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 101,
                "创建物理绳索Actor失败")
        }
        OnDestroy() {
            this.IsActive = !1, this.fxC && (ActorSystem_1.ActorSystem.Put("GameplayCueRopeVerletPhysics.Destroy",
                this.fxC), this.fxC = void 0), this.gxC = void 0
        }
        static IsSingleInstance() {
            return !1
        }
        FQd() {
            return !!this.FPo?.IsValid() && this.FPo !== this.ActorInternal
        }
        cHr() {
            var {
                Target: t,
                Socket: e
            } = this.NV0();
            this.FPo = t, this.Yoi = e
        }
        NV0() {
            let t = void 0,
                e = "";
            var i = this.EntityHandle.Entity?.GetComponent(36),
                s = this.EntityHandle.Entity?.GetComponent(3);
            return i && s?.IsAutonomousProxy && (t = i.GetCurrentTarget(), e = i.GetCurrentTargetSocketName()), t
                ?.Entity?.Valid || (s = this.EntityHandle.Entity?.GetComponent(45)) && (t = s.SkillTarget, e = s
                    .SkillTargetSocket), t?.Entity?.Valid ? {
                    Target: t.Entity.GetComponent(3)
                        ?.Actor,
                    Socket: e
                } : {
                    Target: void 0,
                    Socket: ""
                }
        }
        VV0() {
            var t = this.p$o?.[0];
            return GameplayCueRopeVerletPhysics.OV0(this.ActorInternal, t)
        }
        HV0() {
            if (!this.FQd()) return !this.o90 && this.n90 ? this.n90 : this.fip();
            var t = this.FPo,
                e = t.Mesh;
            if (!e) return t.K2_GetActorLocation();
            let i = this.Yoi ? FNameUtil_1.FNameUtil.GetDynamicFName(this.Yoi) : this.p$o?.[1];
            return i && e.DoesSocketExist(i) || (i = CharacterNameDefines_1.CharacterNameDefines.HIT_CASE_NAME), e
                .GetSocketLocation(i)
        }
        fip() {
            var t = this.ActorInternal.K2_GetActorLocation(),
                e = this.ActorInternal.GetActorForwardVector(),
                i = this.$3C;
            return new UE.Vector(t.X + e.X * i, t.Y + e.Y * i, t.Z + e.Z * i)
        }
        static OV0(t, e) {
            var i = t.Mesh;
            return e && i ? i.GetSocketLocation(e) : t.K2_GetActorLocation()
        }
        jV0(t, e) {
            var i = this.gxC;
            i.ClearSplinePoints(), i.AddSplinePoint(t, 1, !1), i.AddSplinePoint(e, 1, !1), i.UpdateSpline(), i
                .InitializeVerlet(), i.SetStartPosition(t), i.SetEndPosition(e)
        }
        CxC() {
            var t = new UE.TransformDouble,
                t = (t.SetLocation(new UE.VectorDouble(0, 0, 0)), t.SetRotation(new UE.Quat(0, 0, 0, 1)), t
                    .SetScale3D(new UE.VectorDouble(1, 1, 1)), ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(),
                        t));
            if (t) {
                if (GlobalData_1.GlobalData.IsPlayInEditor && t.SetActorLabel(this.ActorInternal.GetActorLabel() +
                        ":RopeVerletPhysics"), t.AddComponentByClass(UE.RopeVerletComponent.StaticClass(), !1,
                        MathUtils_1.MathUtils.DefaultTransform, !1)) return t;
                ActorSystem_1.ActorSystem.Put("GameplayCueRopeVerletPhysics.CreateFailed", t)
            }
        }
        pxC() {
            var t, e;
            this.gxC && (t = this.FQd() ? GameplayCueRopeVerletPhysics.vip : GameplayCueRopeVerletPhysics.yip, (e =
                UE.RopeVerletDataAsset.Load(t)) ? (this.gxC.ApplyDataAsset(e), this.$3C = e
                .FallbackForwardOffset) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 101,
                "加载RopeVerletDataAsset失败", ["Path", t]), this.gxC.bEnablePhysics = !1)
        }
        vxC() {
            this.gxC && this.fxC && ResourceSystem_1.ResourceSystem.LoadAsync(this.CueConfig.Path, UE.NiagaraSystem,
                t => {
                    var e;
                    this.IsActive && t?.IsValid() && this.fxC?.IsValid() && ((e = this.fxC.AddComponentByClass(
                        UE.NiagaraComponent.StaticClass(), !1, MathUtils_1.MathUtils
                        .DefaultTransform, !1)) ? (e.SetAsset(t), UE
                        .KuroRenderingRuntimeBPPluginBPLibrary.SetNiagaraSplineComponent(e, "NewSpline",
                            this.gxC)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 101,
                        "创建NiagaraComponent失败"))
                })
        }
        s90(i, t) {
            var s = this.CueConfig.Parameters;
            if (s)
                for (let t = 0, e = s.length; t < e; t++) {
                    var r = s[t];
                    if (r.startsWith(i + "=")) return "1" === r.substring(i.length + 1)
                }
            return t
        }
    }(exports.GameplayCueRopeVerletPhysics = GameplayCueRopeVerletPhysics)
    .yip = "/Game/Aki/Render/RuntimeBP/RopeEffectComponent/DA/StaticRopeVerletDA.StaticRopeVerletDA",
    GameplayCueRopeVerletPhysics.vip =
    "/Game/Aki/Render/RuntimeBP/RopeEffectComponent/DA/DynamicRopeVerletDA.DynamicRopeVerletDA";
//# sourceMappingURL=GameplayCueRopeVerletPhysics.js.map
