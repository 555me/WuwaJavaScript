"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
TsAnimNotifyStateBase_1 = require("../../../AnimNotifyState/TsAnimNotifyStateBase");
TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter");
EffectRuntimeGhostEffectContext_1 = require("../../../Effect/EffectContext/EffectRuntimeGhostEffectContext");
EffectSystem_1 = require("../../../Effect/EffectSystem");
TsBaseVehicle_1 = require("../../../NewWorld/Vehicle/TsBaseVehicle");
class AnimNotifyStateGhost extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.EffectDataAssetRef = void 0;
        this.SpawnRate = -0;
        this.UseSpawnRate = !0;
        this.SpawnInterval = -0;
        this.GhostLifeTime = -0;
        this.UseBaseColorTex = !1;
        this.EffectHandleMap = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.EffectHandleMap = void 0
    }
    GetNotifyName()
    {
        return "角色残影"
    }
    K2_ValidateAssets()
    {
        return !0
    }
    K2_NotifyBegin(t, e, s)
    {
        this.EffectHandleMap || (this.EffectHandleMap = new Map), EffectSystem_1.EffectSystem.InitializeWithPreview(!1);
        var i = t.GetOwner();
        f = new EffectRuntimeGhostEffectContext_1.EffectRuntimeGhostEffectContext(void 0);
        let r = this.EffectDataAssetRef.ToAssetPathName();
        i instanceof TsBaseCharacter_1.default ? (f.EntityId = i.GetEntityIdNoBlueprint(); r = i.CharacterActorComponent?.GetReplaceEffect(r) ?? r) : i instanceof TsBaseVehicle_1.default && (f.EntityId = i.GetEntityIdNoBlueprint(); r = i.VehicleActorComponent?.GetReplaceEffect(r) ?? r);
        f.SkeletalMeshComp = t;
        f.SpawnRate = this.SpawnRate;
        f.UseSpawnRate = this.UseSpawnRate;
        f.SpawnInterval = this.SpawnInterval;
        f.GhostLifeTime = this.GhostLifeTime;
        f.UseBaseColorTex = this.UseBaseColorTex;
        f.SourceObject = i;
        f = EffectSystem_1.EffectSystem.SpawnEffect(i, new UE.TransformDouble(new UE.Rotator, i.D_K2_GetActorLocation(), new UE.VectorDouble(1, 1, 1)), r, "[AnimNotifyStateGhost.K2_NotifyBegin]", f, 0);
        return i instanceof TsBaseCharacter_1.default && (i = i.CharacterActorComponent?.Entity?.GetComponent(324))?.Valid && i.AddEffect(f), f && EffectSystem_1.EffectSystem.IsValid(f) && (EffectSystem_1.EffectSystem.SetEffectNotRecord(f, !0); this.EffectHandleMap.set(t, f)), !1
    }
    K2_NotifyEnd(t, e)
    {
        var s;
        return this.EffectHandleMap && ((s = this.EffectHandleMap.get(t)) && EffectSystem_1.EffectSystem.IsValid(s) && EffectSystem_1.EffectSystem.StopEffectById(s, "[AnimNotifyStateGhost.K2_NotifyEnd]", !1); this.EffectHandleMap.delete(t)), !0
    }
}
exports.default = AnimNotifyStateGhost;
//# sourceMappingURL=AnimNotifyStateGhost.js.map
