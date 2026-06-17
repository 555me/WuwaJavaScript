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
    NDCAssetPathDefault = "/Game/Aki/Effect/NiagaraDataChannel/NDCAsset/Scene/NDC_Leaves.NDC_Leaves",
    NDCAssetPathSeqFrame = "/Game/Aki/Effect/NiagaraDataChannel/NDCAsset/Scene/NDC_Leaves_SF.NDC_Leaves_SF",
    ConfigPath = "/Game/Aki/Data/Effect/DT_FoliageNDCEffect.DT_FoliageNDCEffect",
    MPCPath = "/Game/Aki/Render/Shaders/Scene/Interaction/MPC_NDCParameter.MPC_NDCParameter",
    WEAPON_SPAWN_PARAM = 300,
    PLAYER_SPAWN_PARAM = 100,
    PLAYER_MOTORCYCLE_SPAWN_PARAM = 100,
    MAX_SPAWN_TYPE_COUNT = 4,
    PLAYER_PERCENT_SCALE = 10;
class SceneCharacterFoliageEffect {
    constructor() {
        this.Owner = void 0, this.ActorComponent = void 0, this.IsReady = !1, this.Timer = 0, this.WeaponSpeed = 0,
            this.WeaponVelocity = void 0, this.PlayerVelocity = void 0, this.PlayerSpeed = 0, this.WeaponSpawn = 0,
            this.PlayerSpawn = 0, this.PlayerMoveTypeParam = .1, this.PlayerMotorcycleSpawnOffset = void 0, this
            .OnMotorcycle = !1, this.WeaponPosition = void 0, this.DefaultSpawnCount = 0, this.SeqFrameSpawnCount =
            0, this.PreWeaponPosition = void 0, this.PrePlayerPosition = void 0, this.NDCAssetDefault = void 0, this
            .NDCAssetSeqFrame = void 0, this.MPCAsset = void 0, this.ConfigMap = new Map, this
            .WeightSpawnArrayDefault = new Array, this.WeightSpawnArraySeqFrame = new Array, this
            .kuroEnviInteractionSystem = void 0, this.EnviInteractionComponent = void 0, this.foliageNameArray =
            void 0, this.ScalarParameterCache = new Map, this.VectorParameterCache = new Map, this.TempColor =
            void 0, this.mbf = (t, e, i) => {
                this.WeaponPosition = t
            }, this.IsEnabled = !1
    }
    Start(t) {
        if (t && !(UE.KismetSystemLibrary.GetConsoleVariableFloatValue(
                "r.Kuro.InteractionEffect.EnableFoliageEffect") <= 0)) {
            this.Owner = t, this.IsReady = !0, this.TempColor = new UE.LinearColor, ResourceSystem_1.ResourceSystem
                .LoadAsync(NDCAssetPathDefault, UE.NiagaraDataChannelAsset, t => {
                    t ? this.NDCAssetDefault = t : Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 83,
                        "[FoliageEffect] NDC加载失败", ["Path", NDCAssetPathDefault])
                }), ResourceSystem_1.ResourceSystem.LoadAsync(NDCAssetPathSeqFrame, UE.NiagaraDataChannelAsset,
                t => {
                    t ? this.NDCAssetSeqFrame = t : Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect",
                        83, "[FoliageEffect] NDC加载失败", ["Path", NDCAssetPathSeqFrame])
                }), ResourceSystem_1.ResourceSystem.LoadAsync(MPCPath, UE.MaterialParameterCollection, t => {
                    t ? this.MPCAsset = t : Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 83,
                        "[FoliageEffect] MPC加载失败", ["Path", MPCPath])
                });
            var e, t = ResourceSystem_1.ResourceSystem.Load(ConfigPath, UE.DataTable),
                t = (this.ConfigMap.clear(), this.foliageNameArray = UE.NewArray(UE.BuiltinString), DataTableUtil_1
                    .DataTableUtil.GetAllDataTableRowFromTableWithRowName(t));
            if (t?.length)
                for (const i of t) UE.KismetSystemLibrary.IsValidSoftObjectReference(i[1].FoliageMesh) && (e = i[1]
                    .FoliageMesh.ToAssetPathName(), this.ConfigMap.set(e, i[1]), this.foliageNameArray.Add(e))
        }
    }
    Enable() {
        this.IsReady && (this.IsEnabled = !0, this.ScalarParameterCache.clear(), this.VectorParameterCache.clear(),
            GlobalData_1.GlobalData.BpEventManager.武器交互场景时.Remove(this.mbf), GlobalData_1.GlobalData
            .BpEventManager.武器交互场景时.Add(this.mbf), this.ActorComponent = this.Owner.CharacterActorComponent
            ?.Entity?.GetComponent(3), this.EnviInteractionComponent = this.Owner.GetComponentByClass(UE
                .KuroEnviInteractionComponent.StaticClass()), this.kuroEnviInteractionSystem = UE
            .KuroInteractionEffectSystem.GetKuroInteractionEffectSystem(this.Owner.GetWorld()))
    }
    Disable() {
        this.IsEnabled && (this.IsEnabled = !1, this.kuroEnviInteractionSystem = void 0, GlobalData_1.GlobalData
            .BpEventManager.武器交互场景时.Remove(this.mbf))
    }
    UKp() {
        return this.Owner && UE.KismetSystemLibrary.IsValid(this.Owner) ? (this.kuroEnviInteractionSystem && UE
            .KismetSystemLibrary.IsValid(this.kuroEnviInteractionSystem) || (this.kuroEnviInteractionSystem = UE
                .KuroInteractionEffectSystem.GetKuroInteractionEffectSystem(this.Owner.GetWorld())), !!this
            .kuroEnviInteractionSystem && UE.KismetSystemLibrary.IsValid(this.kuroEnviInteractionSystem)) : (
            this.kuroEnviInteractionSystem = void 0, !1)
    }
    Tick(t) {
        this.IsEnabled && this.Owner && this.ActorComponent?.IsAutonomousProxy && (this.Timer += 1, 3 <= this
            .Timer) && (this.UKp() && (this.MDf(), this.lOp(), this._Op(), this.pbf(), this.fbf()), this.Timer = 0)
    }
    fbf() {
        var t;
        this.IsReady && this.Owner && this.NDCAssetDefault && this.NDCAssetSeqFrame && ((t = this.Owner
                .CharacterActorComponent?.Entity?.GetComponent(221))
            ?.HasTag(1566606455) || t?.HasTag(40422668) || (0 < this.DefaultSpawnCount && UE
                .NiagaraDataChannelLibrary.WriteToNiagaraDataChannel(this.Owner.GetWorld(), this
                    .NDCAssetDefault, SceneCharacterFoliageEffect.NDCSearchParam, this.DefaultSpawnCount, !0, !
                    0, !1, "TS FoliageEffect WriteToNDC Default"), 0 < this.SeqFrameSpawnCount && UE
                .NiagaraDataChannelLibrary.WriteToNiagaraDataChannel(this.Owner.GetWorld(), this
                    .NDCAssetSeqFrame, SceneCharacterFoliageEffect.NDCSearchParam, this.SeqFrameSpawnCount, !0,
                    !0, !1, "TS FoliageEffect WriteToNDC SeqFrame")))
    }
    lOp() {
        this.IsReady && (this.WeaponSpeed = 0, this.WeaponPosition && (this.PreWeaponPosition ? (this.WeaponSpeed =
                MathUtils_1.MathUtils.VectorDistance(this.WeaponPosition, this.PreWeaponPosition), this
                .WeaponVelocity = this.WeaponPosition.op_Subtraction(this.PreWeaponPosition)
                .op_ToVector()) : this.WeaponVelocity = void 0), this.PreWeaponPosition = this.WeaponPosition,
            this.PlayerSpeed = this.PrePlayerPosition ? MathUtils_1.MathUtils.VectorDistance(this.Owner
                .D_K2_GetActorLocation(), this.PrePlayerPosition) : 0, this.PrePlayerPosition ? this
            .PlayerVelocity = this.Owner.D_K2_GetActorLocation()
            .op_Subtraction(this.PrePlayerPosition)
            .op_ToVector() : this.PlayerVelocity = void 0, this.PrePlayerPosition = this.Owner
            .D_K2_GetActorLocation(), this.WeaponSpawn = this.EDf(), this.PlayerSpawn = this.IDf())
    }
    _Op() {
        if (this.Owner && this.foliageNameArray && this.UKp()) {
            var t = this.kuroEnviInteractionSystem;
            if (t) {
                this.EnviInteractionComponent || (this.EnviInteractionComponent = this.Owner.GetComponentByClass(UE
                        .KuroEnviInteractionComponent.StaticClass())), this.WeightSpawnArrayDefault.length = 0, this
                    .WeightSpawnArraySeqFrame.length = 0;
                var e = t.SearchInteractionFoliageArray(this.foliageNameArray),
                    i = e.Num();
                for (let t = 0; t < i; ++t) {
                    var h = this.ConfigMap.get(this.foliageNameArray.Get(t));
                    if (h) {
                        var a = e.Get(t) * h.SpawnNum;
                        if (0 < a) switch (h.EffectIndex) {
                            case 0:
                                this.uOp(this.WeightSpawnArrayDefault, a, h);
                                break;
                            case 1:
                                this.uOp(this.WeightSpawnArraySeqFrame, a, h)
                        }
                    }
                }
                var s = this.EnviInteractionComponent;
                if (s) {
                    s = s.GetEnviInteractionData()
                        .HitBushActor;
                    if (s) {
                        s = s.GetComponentByClass(UE.StaticMeshComponent.StaticClass());
                        if (s && s.StaticMesh) {
                            var r = t.SearchInteractionStaticMeshConfig(s.StaticMesh);
                            if (0 < r.SpawnNum) switch (r.EffectIndex) {
                                case 0:
                                    this.uOp(this.WeightSpawnArrayDefault, r.SpawnNum, r);
                                    break;
                                case 1:
                                    this.uOp(this.WeightSpawnArraySeqFrame, r.SpawnNum, r)
                            }
                        }
                    }
                }
            }
        }
    }
    vbf(t) {
        return !!this.IsReady && !!(this.Owner && this.WeaponPosition && this.WeaponPosition.Z - this.Owner
            .D_K2_GetActorLocation()
            .Z <= t)
    }
    pbf() {
        if (this.MPCAsset) {
            if (this.WeaponPosition && this.cOp(SceneCharacterFoliageEffect.MPC_LeaveSpawnPosition, this
                    .WeaponPosition.X, this.WeaponPosition.Y, this.WeaponPosition.Z, 0), this.Owner) {
                if (this.dOp(SceneCharacterFoliageEffect.MPC_OnMotorcycle, this.OnMotorcycle ? 1 : 0), this.dOp(
                        SceneCharacterFoliageEffect.MPC_PlayerSpeed, this.PlayerSpeed), this.PrePlayerPosition) {
                    let t = this.PrePlayerPosition.X,
                        e = this.PrePlayerPosition.Y,
                        i = this.PrePlayerPosition.Z;
                    this.OnMotorcycle && this.Owner.CharacterActorComponent && this.PlayerMotorcycleSpawnOffset && (
                        t += this.PlayerMotorcycleSpawnOffset.X, e += this.PlayerMotorcycleSpawnOffset.Y, i +=
                        this.PlayerMotorcycleSpawnOffset.Z), this.cOp(SceneCharacterFoliageEffect
                        .MPC_PlayerSpawnPosition, t, e, i, 0)
                }
                this.WeaponVelocity && this.cOp(SceneCharacterFoliageEffect.MPC_WeaponVelocity, this.WeaponVelocity
                    .X, this.WeaponVelocity.Y, this.WeaponVelocity.Z, 0), this.PlayerVelocity && this.cOp(
                    SceneCharacterFoliageEffect.MPC_PlayerVelocity, this.PlayerVelocity.X, this.PlayerVelocity
                    .Y, this.PlayerVelocity.Z, 0)
            }
            this.DefaultSpawnCount = this.Jup(), this.SeqFrameSpawnCount = this.Zup()
        }
    }
    Jup() {
        if (!this.MPCAsset) return 0;
        var t, e, i, h, a, s, r, c = Math.min(MAX_SPAWN_TYPE_COUNT, this.WeightSpawnArrayDefault.length);
        let f = 0;
        for (let t = 0; t < c; ++t) f += this.WeightSpawnArrayDefault[t][0];
        return f <= 0 ? 0 : (e = this.WeightSpawnArrayDefault[0][0], h = this.WeightSpawnArrayDefault[Math.min(1,
                c - 1)][0] + e, s = this.WeightSpawnArrayDefault[Math.min(2, c - 1)][0] + h, r = this
            .WeightSpawnArrayDefault[0][1].TypeIndex, t = this.WeightSpawnArrayDefault[Math.min(1, c - 1)][1]
            .TypeIndex, i = this.WeightSpawnArrayDefault[Math.min(2, c - 1)][1].TypeIndex, a = this
            .WeightSpawnArrayDefault[Math.min(3, c - 1)][1].TypeIndex, this.cOp(SceneCharacterFoliageEffect
                .MPC_SpawnParam0, r, 0, t, e), this.cOp(SceneCharacterFoliageEffect.MPC_SpawnParam1, i, h, a,
            s), r = this.mOp(this.WeightSpawnArrayDefault[0][1]), t = this.vbf(this.WeightSpawnArrayDefault[0][
                1].HeightClamp) ? r : 10, e = this.mOp(this.WeightSpawnArrayDefault[Math.min(1, c - 1)][1]), i =
            this.vbf(this.WeightSpawnArrayDefault[Math.min(1, c - 1)][1].HeightClamp) ? e : 10, h = this.mOp(
                this.WeightSpawnArrayDefault[Math.min(2, c - 1)][1]), a = this.vbf(this.WeightSpawnArrayDefault[
                Math.min(2, c - 1)][1].HeightClamp) ? h : 10, s = this.mOp(this.WeightSpawnArrayDefault[Math
                .min(3, c - 1)][1]), r = this.vbf(this.WeightSpawnArrayDefault[Math.min(3, c - 1)][1]
                .HeightClamp) ? s : 10, this.dOp(SceneCharacterFoliageEffect.MPC_SpawnNum, f), this.Owner && (
                this.cOp(SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset0, this.WeightSpawnArrayDefault[0][1]
                    .PlayerSpawnOffset.X, this.WeightSpawnArrayDefault[0][1].PlayerSpawnOffset.Y, this
                    .WeightSpawnArrayDefault[0][1].PlayerSpawnOffset.Z, 0), this.cOp(SceneCharacterFoliageEffect
                    .MPC_PlayerSpawnOffset1, this.WeightSpawnArrayDefault[Math.min(1, c - 1)][1]
                    .PlayerSpawnOffset.X, this.WeightSpawnArrayDefault[Math.min(1, c - 1)][1].PlayerSpawnOffset
                    .Y, this.WeightSpawnArrayDefault[Math.min(1, c - 1)][1].PlayerSpawnOffset.Z, 0), this.cOp(
                    SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset2, this.WeightSpawnArrayDefault[Math.min(2,
                        c - 1)][1].PlayerSpawnOffset.X, this.WeightSpawnArrayDefault[Math.min(2, c - 1)][1]
                    .PlayerSpawnOffset.Y, this.WeightSpawnArrayDefault[Math.min(2, c - 1)][1].PlayerSpawnOffset
                    .Z, 0), this.cOp(SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset3, this
                    .WeightSpawnArrayDefault[Math.min(3, c - 1)][1].PlayerSpawnOffset.X, this
                    .WeightSpawnArrayDefault[Math.min(3, c - 1)][1].PlayerSpawnOffset.Y, this
                    .WeightSpawnArrayDefault[Math.min(3, c - 1)][1].PlayerSpawnOffset.Z, 0), this.cOp(
                    SceneCharacterFoliageEffect.MPC_PlayerPercent0123, t, i, a, r)), MathUtils_1.MathUtils
            .GetFloatPointCeil(this.gOp(this.WeightSpawnArrayDefault, c)))
    }
    Zup() {
        if (!this.MPCAsset) return 0;
        var t, e, i, h, a, s, r, c = Math.min(MAX_SPAWN_TYPE_COUNT, this.WeightSpawnArraySeqFrame.length);
        let f = 0;
        for (let t = 0; t < c; ++t) f += this.WeightSpawnArraySeqFrame[t][0];
        return f <= 0 ? 0 : (e = this.WeightSpawnArraySeqFrame[0][0], h = this.WeightSpawnArraySeqFrame[Math.min(1,
                c - 1)][0] + e, s = this.WeightSpawnArraySeqFrame[Math.min(2, c - 1)][0] + h, r = this
            .WeightSpawnArraySeqFrame[0][1].TypeIndex, t = this.WeightSpawnArraySeqFrame[Math.min(1, c - 1)][1]
            .TypeIndex, i = this.WeightSpawnArraySeqFrame[Math.min(2, c - 1)][1].TypeIndex, a = this
            .WeightSpawnArraySeqFrame[Math.min(3, c - 1)][1].TypeIndex, this.cOp(SceneCharacterFoliageEffect
                .MPC_SpawnParam0_SF, r, 0, t, e), this.cOp(SceneCharacterFoliageEffect.MPC_SpawnParam1_SF, i, h,
                a, s), r = this.mOp(this.WeightSpawnArraySeqFrame[0][1]), t = this.vbf(this
                .WeightSpawnArraySeqFrame[0][1].HeightClamp) ? r : 10, e = this.mOp(this
                .WeightSpawnArraySeqFrame[Math.min(1, c - 1)][1]), i = this.vbf(this.WeightSpawnArraySeqFrame[
                Math.min(1, c - 1)][1].HeightClamp) ? e : 10, h = this.mOp(this.WeightSpawnArraySeqFrame[Math
                .min(2, c - 1)][1]), a = this.vbf(this.WeightSpawnArraySeqFrame[Math.min(2, c - 1)][1]
                .HeightClamp) ? h : 10, s = this.mOp(this.WeightSpawnArraySeqFrame[Math.min(3, c - 1)][1]), r =
            this.vbf(this.WeightSpawnArraySeqFrame[Math.min(3, c - 1)][1].HeightClamp) ? s : 10, this.dOp(
                SceneCharacterFoliageEffect.MPC_SpawnNum_SF, f), this.Owner && (this.cOp(
                SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset0_SF, this.WeightSpawnArraySeqFrame[0][1]
                .PlayerSpawnOffset.X, this.WeightSpawnArraySeqFrame[0][1].PlayerSpawnOffset.Y, this
                .WeightSpawnArraySeqFrame[0][1].PlayerSpawnOffset.Z, 0), this.cOp(
                SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset1_SF, this.WeightSpawnArraySeqFrame[Math
                    .min(1, c - 1)][1].PlayerSpawnOffset.X, this.WeightSpawnArraySeqFrame[Math.min(1, c -
                    1)][1].PlayerSpawnOffset.Y, this.WeightSpawnArraySeqFrame[Math.min(1, c - 1)][1]
                .PlayerSpawnOffset.Z, 0), this.cOp(SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset2_SF,
                this.WeightSpawnArraySeqFrame[Math.min(2, c - 1)][1].PlayerSpawnOffset.X, this
                .WeightSpawnArraySeqFrame[Math.min(2, c - 1)][1].PlayerSpawnOffset.Y, this
                .WeightSpawnArraySeqFrame[Math.min(2, c - 1)][1].PlayerSpawnOffset.Z, 0), this.cOp(
                SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset3_SF, this.WeightSpawnArraySeqFrame[Math
                    .min(3, c - 1)][1].PlayerSpawnOffset.X, this.WeightSpawnArraySeqFrame[Math.min(3, c -
                    1)][1].PlayerSpawnOffset.Y, this.WeightSpawnArraySeqFrame[Math.min(3, c - 1)][1]
                .PlayerSpawnOffset.Z, 0), this.cOp(SceneCharacterFoliageEffect.MPC_PlayerPercent0123_SF, t,
                i, a, r)), MathUtils_1.MathUtils.GetFloatPointCeil(this.gOp(this.WeightSpawnArraySeqFrame, c)))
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
        var t, e;
        this.IsReady && (t = this.Owner.CharacterActorComponent?.ActorForward, (e = this.Owner
                .CharacterActorComponent?.Entity?.GetComponent(221))
            ?.HasTag(346080557) ? (this.PlayerMoveTypeParam = 1, this.OnMotorcycle = !0, e?.HasTag(232903598) ?
                this.PlayerMotorcycleSpawnOffset = t.op_Multiply(1.5 * this.PlayerSpeed)
                .op_ToVector() : e?.HasTag(-1260861532) ? this.PlayerMotorcycleSpawnOffset = t.op_Multiply(-100)
                .op_ToVector() : this.PlayerMotorcycleSpawnOffset = t.op_Multiply(1.2 * this.PlayerSpeed)
                .op_ToVector()) : (e?.HasTag(498191540) || e?.HasTag(-1625986130) || e?.HasTag(248240472) ? this
                .PlayerMoveTypeParam = 0 : this.PlayerMoveTypeParam = .1, this.OnMotorcycle = !1))
    }
    Jlr(t, e, i, h) {
        this.TempColor.R = t, this.TempColor.G = e, this.TempColor.B = i, this.TempColor.A = h
    }
    mOp(t) {
        var e = this.PlayerSpawn * t.MoveSpawn,
            t = this.WeaponSpawn * t.WeaponSpawn;
        return Math.round(MathUtils_1.MathUtils.Clamp((.001 + e) / (t + e + .001), 0, 1) * PLAYER_PERCENT_SCALE)
    }
    gOp(e, i) {
        let h = 0;
        for (let t = 0; t < i; ++t) {
            var a = e[t],
                s = Math.max(this.WeaponSpawn * a[1].WeaponSpawn + this.PlayerSpawn * a[1].MoveSpawn - MathUtils_1
                    .MathUtils.KindaSmallNumber, 0);
            h += a[0] * s
        }
        return h
    }
    uOp(e, t, i) {
        var h = t * i.Weight;
        let a = e.length;
        for (let t = 0; t < e.length; ++t) {
            var s = e[t];
            if (h > s[0] * s[1].Weight) {
                a = t;
                break
            }
        }
        a >= MAX_SPAWN_TYPE_COUNT && e.length >= MAX_SPAWN_TYPE_COUNT || (e.splice(a, 0, [t, i]), e.length >
            MAX_SPAWN_TYPE_COUNT && (e.length = MAX_SPAWN_TYPE_COUNT))
    }
    dOp(t, e) {
        var i;
        this.MPCAsset && this.Owner && (i = t.toString(), this.ScalarParameterCache.get(i) !== e) && (this
            .ScalarParameterCache.set(i, e), UE.KismetMaterialLibrary.SetScalarParameterValue(this.Owner
                .GetWorld(), this.MPCAsset, t, e))
    }
    cOp(t, e, i, h, a) {
        var s, r;
        this.MPCAsset && (s = t.toString(), (r = this.VectorParameterCache.get(s)) && r[0] === e && r[1] === i && r[
            2] === h && r[3] === a || (this.VectorParameterCache.set(s, [e, i, h, a]), this.Jlr(e, i, h, a),
            UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.GameInstance
            .GetWorld(), this.MPCAsset, t, this.TempColor)))
    }
}(exports.SceneCharacterFoliageEffect = SceneCharacterFoliageEffect)
.MPC_LeaveSpawnPosition = new UE.FName("NDC_LeaveSpawnPosition"), SceneCharacterFoliageEffect.MPC_SpawnParam0 = new UE
    .FName("SpawnParam0"), SceneCharacterFoliageEffect.MPC_SpawnParam1 = new UE.FName("SpawnParam1"),
    SceneCharacterFoliageEffect.MPC_SpawnNum = new UE.FName("SpawnNum"), SceneCharacterFoliageEffect
    .MPC_SpawnParam0_SF = new UE.FName("SpawnParam0_SF"), SceneCharacterFoliageEffect.MPC_SpawnParam1_SF = new UE.FName(
        "SpawnParam1_SF"), SceneCharacterFoliageEffect.MPC_SpawnNum_SF = new UE.FName("SpawnNum_SF"),
    SceneCharacterFoliageEffect.MPC_OnMotorcycle = new UE.FName("OnMotorcycle"), SceneCharacterFoliageEffect
    .MPC_PlayerSpeed = new UE.FName("PlayerSpeed"), SceneCharacterFoliageEffect.MPC_PlayerSpawnPosition = new UE.FName(
        "NDC_PlayerSpawnPosition"), SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset0 = new UE.FName(
        "PlayerSpawnOffset0"), SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset1 = new UE.FName("PlayerSpawnOffset1"),
    SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset2 = new UE.FName("PlayerSpawnOffset2"), SceneCharacterFoliageEffect
    .MPC_PlayerSpawnOffset3 = new UE.FName("PlayerSpawnOffset3"), SceneCharacterFoliageEffect.MPC_PlayerPercent0123 =
    new UE.FName("PlayerPercent0123"), SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset0_SF = new UE.FName(
        "PlayerSpawnOffset0_SF"), SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset1_SF = new UE.FName(
        "PlayerSpawnOffset1_SF"), SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset2_SF = new UE.FName(
        "PlayerSpawnOffset2_SF"), SceneCharacterFoliageEffect.MPC_PlayerSpawnOffset3_SF = new UE.FName(
        "PlayerSpawnOffset3_SF"), SceneCharacterFoliageEffect.MPC_PlayerPercent0123_SF = new UE.FName(
        "PlayerPercent0123_SF"), SceneCharacterFoliageEffect.MPC_WeaponVelocity = new UE.FName("WeaponVelocity"),
    SceneCharacterFoliageEffect.MPC_PlayerVelocity = new UE.FName("PlayerVelocity"), SceneCharacterFoliageEffect
    .NDCSearchParam = new UE.NiagaraDataChannelSearchParameters;
//# sourceMappingURL=SceneCharacterFoliageEffect.js.map
