"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueHookCommonItem = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../../../../Core/Actor/ActorSystem"),
    ResourceSystem_1 = require("../../../../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../../../../Core/Utils/MathUtils"),
    EffectContext_1 = require("../../../../../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../../../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../../../../../GlobalData"),
    ModelManager_1 = require("../../../../../../../Manager/ModelManager"),
    RecorderBlueprintFunctionLibrary_1 = require("../../../../../../../Recorder/RecorderBlueprintFunctionLibrary"),
    EffectUtil_1 = require("../../../../../../../Utils/EffectUtil");
class GameplayCueHookCommonItem {
    constructor(t, e, i, r) {
        this.OQt = t, this.u$o = e, this.TargetPosition = i, this.Paths = r, this.c$o = void 0, this.m$o = 0, this
            .dce = !1, this.nfn = void 0
    }
    static Spawn(t, e, i, r, s = !0) {
        t = new this(t, e, i, r);
        return t.dce = !0, t.c$o = t.d$o(s), t.m$o = t.C$o(), t
    }
    Destroy() {
        RecorderBlueprintFunctionLibrary_1.default.Recording && RecorderBlueprintFunctionLibrary_1.default
            .StopRecordGameplayCueHook(this), this.dce = !1, this.nfn = void 0, ActorSystem_1.ActorSystem.Put(
                "GameplayCueHookCommonItem.Destroy", this.c$o), EffectSystem_1.EffectSystem.IsValid(this.m$o) &&
            EffectSystem_1.EffectSystem.StopEffectById(this.m$o, "[GameplayCueHookCommonItem.Destroy]", !0), this
            .g$o()
    }
    Tick(t) {
        this.TargetPosition.Set(t.X, t.Y, t.Z), EffectSystem_1.EffectSystem.IsValid(this.m$o) && EffectSystem_1
            .EffectSystem.GetEffectActor(this.m$o)
            ?.D_K2_SetActorLocation(t, !1, void 0, !0);
        t = UE.KismetMathLibrary.WD_WorldToLocal(GlobalData_1.GlobalData.World, t);
        this.nfn?.SetNiagaraVariableVec3("end", t)
    }
    d$o(e = !0) {
        const i = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), this.OQt.D_GetTransform());
        return GlobalData_1.GlobalData.IsPlayInEditor && i.SetActorLabel(this.OQt.GetActorLabel() + ":" +
            GameplayCueHookCommonItem.name), ResourceSystem_1.ResourceSystem.LoadAsync(this.Paths[0], UE
            .NiagaraSystem, t => {
                this.dce && t?.IsValid() && i?.IsValid() && (this.nfn = i.AddComponentByClass(UE
                            .NiagaraComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1),
                        this.nfn.SetAsset(t), this.nfn.SetRenderInBurst(!0), t = UE.KismetMathLibrary
                        .WD_WorldToLocal(GlobalData_1.GlobalData.World, this.TargetPosition), this.nfn
                        .SetNiagaraVariableVec3("end", t), TimerSystem_1.TimerSystem.Next(() => {
                            UE.KuroEffectLibrary.SetNiagaraSimulationMinDeltaTime(this.nfn, -1)
                        }), e ? i.K2_AttachToComponent(this.OQt.Mesh, this.u$o, 2, 2, 2, !1) : (t = this.OQt
                            .Mesh?.D_GetSocketTransform(this.u$o) ?? this.OQt.D_GetTransform(), i
                            .D_K2_SetActorTransform(t, !1, void 0, !1)), RecorderBlueprintFunctionLibrary_1
                        .default.Recording) && RecorderBlueprintFunctionLibrary_1.default
                    .StartRecordGameplayCueHook(i, this)
            }), i
    }
    C$o() {
        var t;
        return this.Paths.length < 2 ? 0 : (t = EffectSystem_1.EffectSystem.SpawnEffect(this.OQt, new UE
            .TransformDouble(this.TargetPosition), this.Paths[1],
            "[GameplayCueHookCommonItem.CreateBallEffect]", new EffectContext_1.EffectContext(this.OQt
                .EntityId), 0), EffectUtil_1.EffectUtil.SetAdditionalEffectTimeScaleByEntity(ModelManager_1
            .ModelManager.CreatureModel.GetEntityById(this.OQt.EntityId), t), t)
    }
    g$o() {
        var t;
        this.Paths.length < 3 || (t = EffectSystem_1.EffectSystem.SpawnEffect(this.OQt, new UE.TransformDouble(this
                    .TargetPosition), this.Paths[2], "[GameplayCueHookCommonItem.DestroyBallEffect]",
                new EffectContext_1.EffectContext(this.OQt.EntityId), 0), EffectUtil_1.EffectUtil
            .SetAdditionalEffectTimeScaleByEntity(ModelManager_1.ModelManager.CreatureModel.GetEntityById(this
                .OQt.EntityId), t))
    }
}
exports.GameplayCueHookCommonItem = GameplayCueHookCommonItem;
//# sourceMappingURL=GameplayCueHookCommonItem.js.map
