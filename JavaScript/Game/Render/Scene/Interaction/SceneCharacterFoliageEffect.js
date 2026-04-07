"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneCharacterFoliageEffect = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    DataTableUtil_1 = require("../../../../Core/Utils/DataTableUtil"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../../../GlobalData"),
    NDCAssetPathWeapon = "/Game/Aki/Effect/NiagaraDataChannel/NDCAsset/Scene/NDC_Leaves.NDC_Leaves",
    ConfigPath = "/Game/Aki/Data/Effect/DT_FoliageNDCEffect.DT_FoliageNDCEffect",
    MPCPath = "/Game/Aki/Render/Shaders/Scene/Interaction/MPC_NDCParameter.MPC_NDCParameter",
    WEAPON_SPAWN_PARAM = 300,
    PLAYER_SPAWN_PARAM = 100,
    PLAYER_MOTORCYCLE_SPAWN_PARAM = 100;
class SceneCharacterFoliageEffect {
    constructor() {
        this.Owner = void 0, this.ActorComponent = void 0, this.IsReady = !1, this.Timer = 0, this.WeaponSpeed = 0, this.WeaponVelocity = void 0, this.PlayerVelocity = void 0, this.PlayerSpeed = 0, this.WeaponSpawn = 0, this.PlayerSpawn = 0, this.PlayerMoveTypeParam = .1, this.PlayerMotorcycleSpawnOffset = void 0, this.OnMotorcycle = !1, this.WeaponPosition = void 0, this.SpawnCount = 0, this.PreWeaponPosition = void 0, this.PrePlayerPosition = void 0, this.NDCAsset = void 0, this.MPCAsset = void 0, this.ConfigMap = new Map, this.WeightSpawnArray = new Array, this.kuroEnviInteractionSystem = void 0, this.foliageNameArray = void 0, this.TempColor = void 0, this.mbf = (t, i, e) => {
            this.WeaponPosition = t
        }, this.IsEnabled = !1
    }
    Start(t) {
        if (t && !(UE.KismetSystemLibrary.GetConsoleVariableFloatValue("r.Kuro.InteractionEffect.EnableFoliageEffect") <= 0)) {
            this.Owner = t, this.IsReady = !0, this.TempColor = new UE.LinearColor, ResourceSystem_1.ResourceSystem.LoadAsync(NDCAssetPathWeapon, UE.NiagaraDataChannelAsset, t => {
                t ? this.NDCAsset = t : Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 83, "[FoliageEffect] NDC加载失败", ["Path", NDCAssetPathWeapon])
            }), ResourceSystem_1.ResourceSystem.LoadAsync(MPCPath, UE.MaterialParameterCollection, t => {
                t ? this.MPCAsset = t : Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 83, "[FoliageEffect] MPC加载失败", ["Path", MPCPath])
            });
            var i, t = ResourceSystem_1.ResourceSystem.Load(ConfigPath, UE.DataTable),
                t = (this.ConfigMap.clear(), this.foliageNameArray = UE.NewArray(UE.BuiltinString), DataTableUtil_1.DataTableUtil.GetAllDataTableRowFromTableWithRowName(t));
            if (t?.length)
                for (const e of t) UE.KismetSystemLibrary.IsValidSoftObjectReference(e[1].FoliageMesh) && (i = e[1].FoliageMesh.ToAssetPathName(), this.ConfigMap.set(i, e[1]), this.foliageNameArray.Add(i))
        }
    }
    Enable() {
        this.IsReady && (this.IsEnabled = !0, GlobalData_1.GlobalData.BpEventManager.武器交互场景时.Remove(this.mbf), GlobalData_1.GlobalData.BpEventManager.武器交互场景时.Add(this.mbf), this.ActorComponent = this.Owner.CharacterActorComponent?.Entity?.GetComponent(3))
    }
    Disable() {
        this.IsEnabled && (this.IsEnabled = !1, GlobalData_1.GlobalData.BpEventManager.武器交互场景时.Remove(this.mbf))
    }
    Tick(t) {
        this.IsEnabled && this.Owner && this.ActorComponent?.IsAutonomousProxy && (this.Timer += 1, 3 <= this.Timer) && (this.kuroEnviInteractionSystem = UE.KuroInteractionEffectSystem.GetKuroInteractionEffectSystem(this.Owner.GetWorld()), this.kuroEnviInteractionSystem && (this.MDf(), this.gbf(), this.Cbf(), this.SpawnCount = this.pbf(), this.fbf()), this.Timer = 0)
    }
    fbf() {
        var t;
        this.IsReady && this.Owner && this.NDCAsset && ((t = this.Owner.CharacterActorComponent?.Entity?.GetComponent(220))?.HasTag(1566606455) || t?.HasTag(40422668) || 0 < this.SpawnCount && UE.NiagaraDataChannelLibrary.WriteToNiagaraDataChannel(this.Owner.GetWorld(), this.NDCAsset, SceneCharacterFoliageEffect.NDCSearchParam, this.SpawnCount, !0, !0, !1, "TS FoliageEffect WriteToNDC"))
    }
    gbf() {
        var t;
        this.IsReady && (this.WeaponSpeed = 0, this.WeaponPosition && (this.WeaponSpeed = this.PreWeaponPosition ? MathUtils_1.MathUtils.VectorDistance(this.WeaponPosition, this.PreWeaponPosition) : WEAPON_SPAWN_PARAM, this.PreWeaponPosition) && (this.WeaponVelocity = this.WeaponPosition.op_Subtraction(this.PreWeaponPosition).op_ToVector()), this.PreWeaponPosition = this.WeaponPosition, t = this.OnMotorcycle ? PLAYER_MOTORCYCLE_SPAWN_PARAM : PLAYER_SPAWN_PARAM, this.PlayerSpeed = this.PrePlayerPosition ? MathUtils_1.MathUtils.VectorDistance(this.Owner.D_K2_GetActorLocation(), this.PrePlayerPosition) : t, this.PrePlayerPosition && (this.PlayerVelocity = this.Owner.D_K2_GetActorLocation().op_Subtraction(this.PrePlayerPosition).op_ToVector()), this.PrePlayerPosition = this.Owner.D_K2_GetActorLocation(), this.WeaponSpawn = this.EDf(), this.PlayerSpawn = this.IDf())
    }
    Cbf() {
        if (this.Owner && this.kuroEnviInteractionSystem && this.foliageNameArray) {
            this.WeightSpawnArray.length = 0;
            var i = this.kuroEnviInteractionSystem.SearchInteractionFoliageArray(this.foliageNameArray),
                e = i.Num();
            for (let t = 0; t < e; ++t) {
                var h, s = this.ConfigMap.get(this.foliageNameArray.Get(t));
                s && 0 < (h = i.Get(t) * s.SpawnNum) && this.WeightSpawnArray.push([h, s])
            }
            var t = this.Owner.GetComponentByClass(UE.KuroEnviInteractionComponent.StaticClass());
            t && (t = t.GetEnviInteractionData().HitBushActor) && (t = t.GetComponentByClass(UE.StaticMeshComponent.StaticClass())) && t.StaticMesh && 0 < (t = this.kuroEnviInteractionSystem.SearchInteractionStaticMeshConfig(t.StaticMesh)).SpawnNum && this.WeightSpawnArray.push([t.SpawnNum, t]), this.WeightSpawnArray.sort((t, i) => i[0] * i[1].Weight - t[0] * t[1].Weight)
        }
    }
    vbf(t) {
        return !!this.IsReady && !!(this.Owner && this.WeaponPosition && this.WeaponPosition.Z - this.Owner.D_K2_GetActorLocation().Z <= t)
    }
    pbf() {
        if (!this.MPCAsset) return 0;
        var i = Math.min(4, this.WeightSpawnArray.length);
        let e = 0;
        for (let t = 0; t < i; ++t) e += this.WeightSpawnArray[t][0];
        if (e <= 0) return 0;
        var t = this.WeightSpawnArray[Math.min(0, i - 1)][0],
            h = this.WeightSpawnArray[Math.min(1, i - 1)][0] + t,
            s = this.WeightSpawnArray[Math.min(2, i - 1)][0] + h,
            a = this.WeightSpawnArray[Math.min(0, i - 1)][1].TypeIndex,
            r = this.WeightSpawnArray[Math.min(1, i - 1)][1].TypeIndex,
            c = this.WeightSpawnArray[Math.min(2, i - 1)][1].TypeIndex,
            l = this.WeightSpawnArray[Math.min(3, i - 1)][1].TypeIndex,
            a = (this.WeaponPosition && (this.Jlr(this.WeaponPosition.X, this.WeaponPosition.Y, this.WeaponPosition.Z, 0), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_LeaveSpawnPosition, this.TempColor)), this.Jlr(a, 0, r, t), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_SpawnParam0, this.TempColor), this.Jlr(c, h, l, s), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_SpawnParam1, this.TempColor), this.vbf(this.WeightSpawnArray[0][1].HeightClamp) ? Math.round(10 * MathUtils_1.MathUtils.Clamp((this.PlayerSpawn + .001) / (this.WeaponSpawn + this.PlayerSpawn + .001), 0, 1)) : 10),
            r = this.vbf(this.WeightSpawnArray[Math.min(1, i - 1)][1].HeightClamp) ? Math.round(10 * MathUtils_1.MathUtils.Clamp((this.PlayerSpawn + .001) / (this.WeaponSpawn + this.PlayerSpawn + .001), 0, 1)) : 10,
            t = this.vbf(this.WeightSpawnArray[Math.min(2, i - 1)][1].HeightClamp) ? Math.round(10 * MathUtils_1.MathUtils.Clamp((this.PlayerSpawn + .001) / (this.WeaponSpawn + this.PlayerSpawn + .001), 0, 1)) : 10,
            c = this.vbf(this.WeightSpawnArray[Math.min(3, i - 1)][1].HeightClamp) ? Math.round(10 * MathUtils_1.MathUtils.Clamp((this.PlayerSpawn + .001) / (this.WeaponSpawn + this.PlayerSpawn + .001), 0, 1)) : 10;
        if (this.Owner) {
            if (UE.KismetMaterialLibrary.SetScalarParameterValue(this.Owner.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_SpawnNum, e), UE.KismetMaterialLibrary.SetScalarParameterValue(this.Owner.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_OnMotorcycle, this.OnMotorcycle ? 1 : 0), UE.KismetMaterialLibrary.SetScalarParameterValue(this.Owner.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_PlayerSpeed, this.PlayerSpeed), this.PrePlayerPosition) {
                let t = this.PrePlayerPosition.X,
                    i = this.PrePlayerPosition.Y,
                    e = this.PrePlayerPosition.Z;
                this.OnMotorcycle && this.Owner.CharacterActorComponent && this.PlayerMotorcycleSpawnOffset && (t += this.PlayerMotorcycleSpawnOffset.X, i += this.PlayerMotorcycleSpawnOffset.Y, e += this.PlayerMotorcycleSpawnOffset.Z), this.Jlr(t, i, e, 0), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_PlayerSpawnPosition, this.TempColor)
            }
            this.Jlr(this.WeightSpawnArray[0][1].PlayerSpawnOffset.X, this.WeightSpawnArray[0][1].PlayerSpawnOffset.Y, this.WeightSpawnArray[0][1].PlayerSpawnOffset.Z, 0), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset0, this.TempColor), this.Jlr(this.WeightSpawnArray[Math.min(1, i - 1)][1].PlayerSpawnOffset.X, this.WeightSpawnArray[Math.min(1, i - 1)][1].PlayerSpawnOffset.Y, this.WeightSpawnArray[Math.min(1, i - 1)][1].PlayerSpawnOffset.Z, 0), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset1, this.TempColor), this.Jlr(this.WeightSpawnArray[Math.min(2, i - 1)][1].PlayerSpawnOffset.X, this.WeightSpawnArray[Math.min(2, i - 1)][1].PlayerSpawnOffset.Y, this.WeightSpawnArray[Math.min(2, i - 1)][1].PlayerSpawnOffset.Z, 0), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset2, this.TempColor), this.Jlr(this.WeightSpawnArray[Math.min(3, i - 1)][1].PlayerSpawnOffset.X, this.WeightSpawnArray[Math.min(3, i - 1)][1].PlayerSpawnOffset.Y, this.WeightSpawnArray[Math.min(3, i - 1)][1].PlayerSpawnOffset.Z, 0), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset3, this.TempColor), this.Jlr(a, r, t, c), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_PlayerPercent0123, this.TempColor), this.WeaponVelocity && (this.Jlr(this.WeaponVelocity.X, this.WeaponVelocity.Y, this.WeaponVelocity.Z, 0), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_WeaponVelocity, this.TempColor)), this.PlayerVelocity && (this.Jlr(this.PlayerVelocity.X, this.PlayerVelocity.Y, this.PlayerVelocity.Z, 0), UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), this.MPCAsset, SceneCharacterFoliageEffect.MPC_PlayerVelocity, this.TempColor))
        }
        return MathUtils_1.MathUtils.GetFloatPointCeil(e * (this.WeaponSpawn + this.PlayerSpawn))
    }
    EDf() {
        var t = MathUtils_1.MathUtils.Clamp(this.WeaponSpeed, 0, WEAPON_SPAWN_PARAM) / WEAPON_SPAWN_PARAM;
        return t * t * .5
    }
    IDf() {
        var t = this.OnMotorcycle ? PLAYER_MOTORCYCLE_SPAWN_PARAM : PLAYER_SPAWN_PARAM;
        return MathUtils_1.MathUtils.Clamp(this.PlayerSpeed, 0, t) / t * this.PlayerMoveTypeParam
    }
    MDf() {
        var t, i;
        this.IsReady && (t = this.Owner.CharacterActorComponent?.ActorForward, (i = this.Owner.CharacterActorComponent?.Entity?.GetComponent(220))?.HasTag(346080557) ? (this.PlayerMoveTypeParam = 1, this.OnMotorcycle = !0, i?.HasTag(232903598) ? this.PlayerMotorcycleSpawnOffset = t.op_Multiply(1.5 * this.PlayerSpeed).op_ToVector() : i?.HasTag(-1260861532) ? this.PlayerMotorcycleSpawnOffset = t.op_Multiply(-100).op_ToVector() : this.PlayerMotorcycleSpawnOffset = t.op_Multiply(1.2 * this.PlayerSpeed).op_ToVector()) : (i?.HasTag(498191540) || i?.HasTag(-1625986130) || i?.HasTag(248240472) ? this.PlayerMoveTypeParam = 0 : this.PlayerMoveTypeParam = .1, this.OnMotorcycle = !1))
    }
    Jlr(t, i, e, h) {
        this.TempColor.R = t, this.TempColor.G = i, this.TempColor.B = e, this.TempColor.A = h
    }
}(exports.SceneCharacterFoliageEffect = SceneCharacterFoliageEffect).MPC_LeaveSpawnPosition = new UE.FName("NDC_LeaveSpawnPosition"), SceneCharacterFoliageEffect.MPC_SpawnParam0 = new UE.FName("SpawnParam0"), SceneCharacterFoliageEffect.MPC_SpawnParam1 = new UE.FName("SpawnParam1"), SceneCharacterFoliageEffect.MPC_SpawnNum = new UE.FName("SpawnNum"), SceneCharacterFoliageEffect.MPC_OnMotorcycle = new UE.FName("OnMotorcycle"), SceneCharacterFoliageEffect.MPC_PlayerSpeed = new UE.FName("PlayerSpeed"), SceneCharacterFoliageEffect.MPC_PlayerSpawnPosition = new UE.FName("NDC_PlayerSpawnPosition"), SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset0 = new UE.FName("PlayerSpawnOffset0"), SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset1 = new UE.FName("PlayerSpawnOffset1"), SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset2 = new UE.FName("PlayerSpawnOffset2"), SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset3 = new UE.FName("PlayerSpawnOffset3"), SceneCharacterFoliageEffect.MPC_PlayerPercent0123 = new UE.FName("PlayerPercent0123"), SceneCharacterFoliageEffect.MPC_WeaponVelocity = new UE.FName("WeaponVelocity"), SceneCharacterFoliageEffect.MPC_PlayerVelocity = new UE.FName("PlayerVelocity"), SceneCharacterFoliageEffect.NDCSearchParam = new UE.NiagaraDataChannelSearchParameters;
//# sourceMappingURL=SceneCharacterFoliageEffect.js.map