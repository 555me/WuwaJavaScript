"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueRopeEffectComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    GlobalData_1 = require("../../../../../../GlobalData"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueRopeEffectComponent extends GameplayCueBase_1.GameplayCueBase {
        constructor() {
            super(...arguments), this.hxC = void 0, this.iO0 = void 0, this.rO0 = 0
        }
        OnInit() {}
        OnTick(t) {
            var e, s = this.hxC?.GetRopeActor();
            s && (e = this.ActorInternal.bHidden) !== this.iO0 && (this.iO0 = e, s.SetActorHiddenInGame(e))
        }
        OnCreate() {
            var t;
            this.ActorInternal && this.ActorInternal.Mesh ? ((t = this.ActorInternal.GetComponentByClass(UE
                        .RopeEffectComponent.StaticClass())) && (t.DestroyRope(), this.ActorInternal
                        .K2_DestroyComponent(t)), this.hxC = this.ActorInternal.AddComponentByClass(UE
                        .RopeEffectComponent.StaticClass(), !1, new UE.Transform, !1), this.hxC ? (this.hxC
                        .bAutoFindSkeletalMesh = !0, this.IsActive = !0, this.cxC()) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Battle", 101, "创建切片绳索失败：AddComponentByClass 返回空")) : Log_1.Log.CheckError() &&
                Log_1.Log.Error("Battle", 101, "创建切片绳索失败：目标角色无效")
        }
        OnDestroy() {
            this.IsActive = !1, this.rO0++, this.hxC && (this.hxC.DestroyRope(), this.hxC.RopeDataAsset = void 0,
                    this.ActorInternal) && this.ActorInternal.K2_DestroyComponent(this.hxC), this.hxC = void 0, this
                .iO0 = void 0
        }
        static IsSingleInstance() {
            return !1
        }
        cxC() {
            const e = this.hxC;
            if (e) {
                const s = this.rO0,
                    i = GameplayCueRopeEffectComponent.dxC;
                ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.RopeEffectDataAsset, t => {
                    s === this.rO0 && this.IsActive && (t?.IsValid() ? e.IsValid() && e === this.hxC && (e
                        .RopeDataAsset = t, e.GenerateSlicedRopes() ? (GlobalData_1.GlobalData
                            .IsPlayInEditor && (t = e.GetRopeActor()) && t.SetActorLabel(this
                                .ActorInternal.GetActorLabel() + ":SlicedRope:Cue" + this.CueConfig
                                .Id), (t = e.GetRopeActor()) && this.JZ0(t, s)) : Log_1.Log
                        .CheckWarn() && Log_1.Log.Warn("Battle", 101, "切片绳索生成失败", ["CueId", this
                            .CueConfig.Id
                        ], ["BuffId", this.BuffId], ["Target", this.ActorInternal?.GetName() ??
                            "Unknown"
                        ], ["DA", i])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 101,
                        "切片绳索 DataAsset 加载无效", ["CueId", this.CueConfig.Id], ["BuffId", this
                        .BuffId], ["Path", i]))
                })
            }
        }
        JZ0(e, s) {
            const i = this.GetPath();
            i && ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.NiagaraSystem, t => {
                s === this.rO0 && this.IsActive && (t?.IsValid() && e?.IsValid() ? e.SetRopeNiagaraAsset(
                    t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 101,
                        "挂载 RopeNiagara 失败：资源或 RopeActor 无效", ["CueId", this.CueConfig.Id], ["BuffId",
                            this.BuffId
                        ], ["Target", this.ActorInternal?.GetName() ?? "Unknown"], ["Path", i]))
            })
        }
    }(exports.GameplayCueRopeEffectComponent = GameplayCueRopeEffectComponent)
    .dxC = "/Game/Aki/Render/RuntimeBP/RopeEffectComponent/DA/RopeDA.RopeDA";
//# sourceMappingURL=GameplayCueRopeEffectComponent.js.map
