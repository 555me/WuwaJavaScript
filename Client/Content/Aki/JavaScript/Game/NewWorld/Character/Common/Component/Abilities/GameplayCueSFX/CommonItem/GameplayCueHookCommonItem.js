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
    constructor(e, t, r, i) {
        this.OQt = e, this.u$o = t, this.TargetPosition = r, this.Paths = i, this.c$o = void 0, this.m$o = 0, this.dce = !1, this.nfn = void 0
    }
    static Spawn(e, t, r, i) {
        e = new this(e, t, r, i);
        return e.dce = !0, e.c$o = e.d$o(), e.m$o = e.C$o(), e
    }
    Destroy() {
        RecorderBlueprintFunctionLibrary_1.default.Recording && RecorderBlueprintFunctionLibrary_1.default.StopRecordGameplayCueHook(this), this.dce = !1, this.nfn = void 0, ActorSystem_1.ActorSystem.Put("GameplayCueHookCommonItem.Destroy", this.c$o), EffectSystem_1.EffectSystem.IsValid(this.m$o) && EffectSystem_1.EffectSystem.StopEffectById(this.m$o, "[GameplayCueHookCommonItem.Destroy]", !0), this.g$o()
    }
    Tick(e) {
        this.TargetPosition.Set(e.X, e.Y, e.Z), EffectSystem_1.EffectSystem.IsValid(this.m$o) && EffectSystem_1.EffectSystem.GetEffectActor(this.m$o)?.D_K2_SetActorLocation(e, !1, void 0, !0);
        e = UE.KismetMathLibrary.WD_WorldToLocal(GlobalData_1.GlobalData.World, e);
        this.nfn?.SetNiagaraVariableVec3("end", e)
    }
    d$o() {
        const t = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), this.OQt.D_GetTransform());
        return GlobalData_1.GlobalData.IsPlayInEditor && t.SetActorLabel(this.OQt.GetActorLabel() + ":" + GameplayCueHookCommonItem.name), ResourceSystem_1.ResourceSystem.LoadAsync(this.Paths[0], UE.NiagaraSystem, e => {
            this.dce && e?.IsValid() && t?.IsValid() && (this.nfn = t.AddComponentByClass(UE.NiagaraComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1), this.nfn.SetAsset(e), e = UE.KismetMathLibrary.WD_WorldToLocal(GlobalData_1.GlobalData.World, this.TargetPosition), this.nfn.SetNiagaraVariableVec3("end", e), TimerSystem_1.TimerSystem.Next(() => {
                UE.KuroEffectLibrary.SetNiagaraSimulationMinDeltaTime(this.nfn, -1)
            }), t.K2_AttachToComponent(this.OQt.Mesh, this.u$o, 2, 2, 2, !1), RecorderBlueprintFunctionLibrary_1.default.Recording) && RecorderBlueprintFunctionLibrary_1.default.StartRecordGameplayCueHook(t, this)
        }), t
    }
    C$o() {
        var e = EffectSystem_1.EffectSystem.SpawnEffect(this.OQt, new UE.TransformDouble(this.TargetPosition), this.Paths[1], "[GameplayCueHookCommonItem.CreateBallEffect]", new EffectContext_1.EffectContext(this.OQt.EntityId), 0);
        return EffectUtil_1.EffectUtil.SetAdditionalEffectTimeScaleByEntity(ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.OQt.EntityId), e), e
    }
    g$o() {
        var e = EffectSystem_1.EffectSystem.SpawnEffect(this.OQt, new UE.TransformDouble(this.TargetPosition), this.Paths[2], "[GameplayCueHookCommonItem.DestroyBallEffect]", new EffectContext_1.EffectContext(this.OQt.EntityId), 0);
        EffectUtil_1.EffectUtil.SetAdditionalEffectTimeScaleByEntity(ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.OQt.EntityId), e)
    }
}
exports.GameplayCueHookCommonItem = GameplayCueHookCommonItem;
//# sourceMappingURL=GameplayCueHookCommonItem.js.map