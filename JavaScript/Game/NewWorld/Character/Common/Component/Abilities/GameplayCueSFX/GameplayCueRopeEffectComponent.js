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
        super(...arguments), this.hxC = void 0, this.aXp = void 0, this.hXp = 0
    }
    OnInit() {}
    OnTick(e) {
        var t, s = this.hxC?.GetRopeActor();
        s && (t = this.ActorInternal.bHidden) !== this.aXp && (this.aXp = t, s.SetActorHiddenInGame(t))
    }
    OnCreate() {
        var e;
        this.ActorInternal && this.ActorInternal.Mesh ? ((e = this.ActorInternal.GetComponentByClass(UE.RopeEffectComponent.StaticClass())) && (e.DestroyRope(), this.ActorInternal.K2_DestroyComponent(e)), this.hxC = this.ActorInternal.AddComponentByClass(UE.RopeEffectComponent.StaticClass(), !1, new UE.Transform, !1), this.hxC ? (this.hxC.bAutoFindSkeletalMesh = !0, this.IsActive = !0, this.cxC()) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 101, "创建切片绳索失败：AddComponentByClass 返回空")) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 101, "创建切片绳索失败：目标角色无效")
    }
    OnDestroy() {
        this.IsActive = !1, this.hXp++, this.hxC && (this.hxC.DestroyRope(), this.hxC.RopeDataAsset = void 0, this.ActorInternal) && this.ActorInternal.K2_DestroyComponent(this.hxC), this.hxC = void 0, this.aXp = void 0
    }
    static IsSingleInstance() {
        return !1
    }
    cxC() {
        const t = this.hxC;
        if (t) {
            const s = this.hXp,
                o = GameplayCueRopeEffectComponent.dxC;
            ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.RopeEffectDataAsset, e => {
                s === this.hXp && this.IsActive && (e?.IsValid() ? t.IsValid() && t === this.hxC && (t.RopeDataAsset = e, t.GenerateSlicedRopes() ? GlobalData_1.GlobalData.IsPlayInEditor && (e = t.GetRopeActor()) && e.SetActorLabel(this.ActorInternal.GetActorLabel() + ":SlicedRope") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 101, "切片绳索生成失败", ["Target", `${this.ActorInternal?.GetName()??"Unknown"} | ` + o])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 101, "切片绳索 DataAsset 加载无效", ["Path", o]))
            })
        }
    }
}(exports.GameplayCueRopeEffectComponent = GameplayCueRopeEffectComponent).dxC = "/Game/Aki/Render/RuntimeBP/RopeEffectComponent/DA/RopeDA.RopeDA";
//# sourceMappingURL=GameplayCueRopeEffectComponent.js.map