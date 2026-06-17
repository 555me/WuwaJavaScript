"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SeamlessTravelPostProcess = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    DEFAULT_TRANSITION_POSTPROCESS_PRIORITY = 9999;
class SeamlessTravelPostProcess {
    constructor() {
        this.Hte = void 0, this.nx = void 0, this.ll1 = void 0, this._l1 = void 0, this.cl1 = !1, this
            .CurrentBlendStatus = 0, this.ul1 = 0, this.dl1 = 0, this.ml1 = void 0, this.fl1 = void 0
    }
    get IsInit() {
        return this.cl1
    }
    get IsActive() {
        return 0 !== this.CurrentBlendStatus
    }
    Init(t, s) {
        this.Hte = Global_1.Global.BaseCharacter?.CharacterActorComponent, this.Hte ? (this.CurrentBlendStatus = 0,
            this.nx = t, this.IsInit ? s(!0) : (this.ul1 = this.nx.EffectExpandTime * MathUtils_1.MathUtils
                .SecondToMillisecond, this.dl1 = this.nx.EffectCollapseTime * MathUtils_1.MathUtils
                .SecondToMillisecond, this._l1 = this.nx.TransitionWeatherDaPath, this.gl1(t => {
                    this.cl1 = !0, s(t)
                }))) : Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 39, "[无缝传送PPV]初始化失败，无效的ActorComp",
            ["ActorName", Global_1.Global.BaseCharacter?.GetName()])
    }
    gl1(i) {
        this.ll1 = ActorSystem_1.ActorSystem.Get(UE.KuroPostProcessVolume.StaticClass(), this.Hte?.ActorTransform ??
            MathUtils_1.MathUtils.DefaultTransformDouble), this.ll1.IsValid() ? (GlobalData_1.GlobalData
            .IsPlayInEditor && this.ll1.SetActorLabel("SeamlessTravel_PostProcessVolume"), this.ll1
            .BlendWeight = 0, this.ll1.bUnbound = !0, this.ll1.bEnabled = !1, this.ll1.Priority =
            DEFAULT_TRANSITION_POSTPROCESS_PRIORITY, UE.KuroRenderingRuntimeBPPluginBPLibrary
            .MarkWorldPostProcessPriorityDirty(this.ll1), this._l1?.length ? ResourceSystem_1.ResourceSystem
            .LoadAsync(this._l1, UE.KuroWeatherDataAsset, (t, s) => {
                t ? (this.ll1?.SetWeatherDataAsset(t), i(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                    "Teleport", 39, "[无缝传送PPV] 加载DA失败", ["path", s], ["ActorName", Global_1.Global
                        .BaseCharacter?.GetName()
                    ]), i(!1))
            }, 100, "SeamlessTravel.PostProcess") : i(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "Teleport", 39, "[无缝传送PPV] 创建PPV失败", ["ActorName", Global_1.Global.BaseCharacter?.GetName()]),
            i(!1))
    }
    Tick(t) {
        if (this.IsInit && this.ll1?.IsValid() && this.IsActive && this.Hte) {
            var s, i = this.ll1.BlendWeight;
            switch (this.CurrentBlendStatus) {
                case 2:
                    this.ll1.BlendWeight = MathUtils_1.MathUtils.Clamp(i + t / this.ul1, 0, 1), this.ll1
                        .D_K2_SetActorLocation(this.Hte.ActorLocation, !1, void 0, !0), this.ll1.bEnabled = 0 < this
                        .ll1.BlendWeight, this.ll1.PostModify(), 1 !== i && 1 === this.ll1.BlendWeight && (s = this
                            .ml1, this.ml1 = void 0, this.CurrentBlendStatus = 1, s?.(!0));
                    break;
                case 3:
                    this.ll1.BlendWeight = MathUtils_1.MathUtils.Clamp(i - t / this.dl1, 0, 1), this.ll1
                        .D_K2_SetActorLocation(this.Hte.ActorLocation, !1, void 0, !0), this.ll1.bEnabled = 0 < this
                        .ll1.BlendWeight, this.ll1.PostModify(), 0 !== i && 0 === this.ll1.BlendWeight && (s = this
                            .fl1, this.fl1 = void 0, this.CurrentBlendStatus = 0, s?.(!0))
            }
        }
    }
    Destroy() {
        this.ll1?.IsValid() && (this.ll1.BlendWeight = 0, this.ll1.bUnbound = !1, this.ll1.bEnabled = !1, this.ll1
                .Priority = 0, ActorSystem_1.ActorSystem.Put("SeamlessTravelPostProcess.Destroy", this.ll1)), this
            .ll1 = void 0, this.Hte = void 0, this.nx = void 0, this.CurrentBlendStatus = 0, this.ml1 = void 0, this
            .fl1 = void 0
    }
    AppearEffect(t) {
        this.IsInit && this.ll1?.IsValid() ? (this.ml1 = t, this.CurrentBlendStatus = 2) : t(!1)
    }
    DisappearEffect(t) {
        this.IsInit && this.ll1?.IsValid() ? (this.fl1 = t, this.CurrentBlendStatus = 3) : t(!1)
    }
    GetSeamlessTravelActors(t) {
        return this.ll1 && t.push(this.ll1), t
    }
}
exports.SeamlessTravelPostProcess = SeamlessTravelPostProcess;
//# sourceMappingURL=SeamlessTravelPostProcess.js.map
