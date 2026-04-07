"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneCharacterTriggerEffect = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectParameterNiagara_1 = require("../../../Effect/EffectParameter/EffectParameterNiagara"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    CharacterUnifiedStateTypes_1 = require("../../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    DELAY_OUT_BUSH_EFFECT = 1e3,
    BUSH_WALK_EFFCT = "/Game/Aki/Effect/DataAsset/Niagara/Common/Interaction/DA_Fx_HideOnBush_Loop.DA_Fx_HideOnBush_Loop",
    BUSH_OUT_EFFCT = "/Game/Aki/Effect/DataAsset/Niagara/Common/Interaction/DA_Fx_HideOnBush_Out.DA_Fx_HideOnBush_Out",
    BUSH_IN_EFFCT = "/Game/Aki/Effect/DataAsset/Niagara/Common/Interaction/DA_Fx_HideOnBush_RushIn.DA_Fx_HideOnBush_RushIn",
    SOARING_TREE_EFFCT = "/Game/Aki/Effect/DataAsset/Niagara/Common/Interaction/DA_Fx_SoaringTreeOut.DA_Fx_SoaringTreeOut",
    SOARING_TREE_EFFCT_SPECIAL = "/Game/Aki/Effect/DataAsset/Niagara/Common/Interaction/DA_Fx_SoaringTreeOutSpecialFoliage.DA_Fx_SoaringTreeOutSpecialFoliage";
class VelocityHistoryCache {
    constructor() {
        this.VelocityHistory = [], this.VelocityHistoryArrayPtr = 0
    }
    Initialize(e) {
        this.VelocityHistory.length = e;
        for (let t = 0; t < e; t++) this.VelocityHistory[t] = Vector_1.Vector.Create(0, 0, 0)
    }
    AddVelocity(t) {
        this.VelocityHistory[this.VelocityHistoryArrayPtr].Set(t.X, t.Y, t.Z), this.VelocityHistoryArrayPtr = (this.VelocityHistoryArrayPtr + 1) % this.VelocityHistory.length
    }
    GetMaxVelocityDirection(t) {
        let e = 0;
        for (const i of this.VelocityHistory) e = Math.max(e, i.DotProduct(t));
        return e
    }
}
class SceneCharacterTriggerEffect {
    constructor() {
        this.Owner = void 0, this.OwnerStateComponent = void 0, this.CueComponent = void 0, this.Data = void 0, this.CacheData = void 0, this.IsReady = !1, this.BushEffectHandle = 0, this.CurrentVelocity = new UE.VectorDouble, this.EmptyUeTransform = new UE.TransformDouble, this.VelocityHistory = new VelocityHistoryCache, this.IsEnabled = !1
    }
    Start(t) {
        t && (this.Owner = t, this.IsReady = !0, this.VelocityHistory.Initialize(12), Log_1.Log.CheckInfo()) && Log_1.Log.Info("RenderEffect", 83, "TriggerEffect Start", ["Owner", t.GetName()])
    }
    Enable() {
        this.IsReady && (this.OwnerStateComponent = this.Owner.CharacterActorComponent?.Entity?.GetComponent(188), this.IsEnabled = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("RenderEffect", 83, "TriggerEffect Enabled", ["Owner", this.Owner.GetName()])
    }
    Disable() {
        this.IsEnabled && (EffectSystem_1.EffectSystem.IsValid(this.BushEffectHandle) && (EffectSystem_1.EffectSystem.StopEffectById(this.BushEffectHandle, "[SceneCharacterTriggerEffect.Disable]", !0), this.BushEffectHandle = 0), this.IsEnabled = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("RenderEffect", 83, "TriggerEffect Disabled", ["Owner", this.Owner.GetName()])
    }
    Tick() {
        this.IsEnabled && this.Owner && (this.CurrentVelocity = this.Owner.D_GetVelocity(), this.VelocityHistory.AddVelocity(Vector_1.Vector.Create(this.CurrentVelocity.X, this.CurrentVelocity.Y, this.CurrentVelocity.Z)), this.wYc(), this.LYc(), this.CacheData = this.Data)
    }
    iSu() {
        if (!this.IsReady) return !1;
        let t = Vector_1.Vector.Create(0, 0, -1);
        var e = this.Owner.CharacterActorComponent?.Entity?.GetComponent(191);
        return e && (t = e.GravityDirect), 500 < this.VelocityHistory.GetMaxVelocityDirection(t)
    }
    wYc() {
        if (this.IsReady && this.Data && this.CacheData) {
            if (this.Data.bHideOnBush) {
                if (EffectSystem_1.EffectSystem.IsValid(this.BushEffectHandle)) {
                    EffectSystem_1.EffectSystem.HandleSeekToTime(this.BushEffectHandle, this.CurrentVelocity.Size(), !1);
                    var e = EffectSystem_1.EffectSystem.GetEffectActor(this.BushEffectHandle),
                        i = (EffectSystem_1.EffectSystem.GetEffectModel(this.BushEffectHandle), new UE.VectorDouble(this.Owner.D_K2_GetActorLocation().X, this.Owner.D_K2_GetActorLocation().Y, this.Data.TriggerHitPoint.Z)),
                        i = (e.D_K2_SetActorLocation(i, !1, void 0, !0), this.Owner.CharacterActorComponent?.Entity?.GetComponent(191));
                    if (!i) return;
                    var i = Vector_1.Vector.Create(-i.GravityDirect.X, -i.GravityDirect.Y, -i.GravityDirect.Z).ToUeVector(!0),
                        s = this.Owner.D_GetActorForwardVector(),
                        a = UE.KismetMathLibrary.D_Cross_VectorVector(i, s),
                        s = UE.KismetMathLibrary.D_Cross_VectorVector(a, i);
                    e.K2_SetActorRotation(UE.KismetMathLibrary.D_MakeRotationFromAxes(s, a, i), !0)
                } else this.EmptyUeTransform.SetLocation(new UE.VectorDouble(this.Data.TriggerHitPoint)), this.BushEffectHandle = EffectSystem_1.EffectSystem.SpawnEffect(this.Owner, this.EmptyUeTransform, BUSH_WALK_EFFCT, "[SceneCharacterTriggerEffect.SpawnEffect(BushEffect)]", new EffectContext_1.EffectContext(void 0, this.Owner), 3);
                EffectSystem_1.EffectSystem.IsValid(this.BushEffectHandle) && ((e = new EffectParameterNiagara_1.EffectParameterNiagara).UserParameterFloat = [], e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("LUTIndex"), this.Data.HitBushLUTIndex]), this.Data.BushIEParam && e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("BushScale"), this.Data.BushIEParam.SpawnSizeScale]), EffectSystem_1.EffectSystem.SetEffectParameterNiagara(this.BushEffectHandle, e))
            }
            if (!this.Data.bHideOnBush && this.CacheData.bHideOnBush) {
                s = new UE.VectorDouble(this.Owner.D_K2_GetActorLocation().X, this.Owner.D_K2_GetActorLocation().Y, this.CacheData.TriggerHitPoint.Z), a = (this.EmptyUeTransform.SetLocation(s), this.EmptyUeTransform.SetRotation(this.CurrentVelocity.ToOrientationQuat()), EffectSystem_1.EffectSystem.SpawnUnloopedEffect(this.Owner, this.EmptyUeTransform, BUSH_OUT_EFFCT, "[SceneCharacterFootprintEffect.SpawnRainFootEffect]")), i = this.Owner.CharacterActorComponent?.Entity?.GetComponent(191);
                if (i) {
                    e = Vector_1.Vector.Create(-i.GravityDirect.X, -i.GravityDirect.Y, -i.GravityDirect.Z), s = this.CurrentVelocity.GetSafeNormal(MathCommon_1.MathCommon.SmallNumber), i = MathCommon_1.MathCommon.Clamp(e.DotProduct(Vector_1.Vector.Create(s.X, s.Y, s.Z)), 0, 1), i = MathCommon_1.MathCommon.Lerp(1, .3, i), e = new EffectParameterNiagara_1.EffectParameterNiagara;
                    if (e.UserParameterFloat = [], e.UserParameterVector = [], e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("VelocityStrength"), Math.max(this.CurrentVelocity.Size() / 500, .3) * i]), e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("LUTIndex"), this.CacheData.HitBushLUTIndex]), e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("SpawnCountScale"), this.CacheData.BushIEParam.SpawnCountScale]), e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("BushScale"), this.CacheData.BushIEParam.SpawnSizeScale]), e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("UVIndexBegin"), this.CacheData.BushIEParam.UVIndexBegin]), e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("UVIndexEnd"), this.CacheData.BushIEParam.UVIndexEnd]), e.UserParameterVector.push([FNameUtil_1.FNameUtil.GetDynamicFName("SpawnBoxExtent"), this.CacheData.BushIEParam.SpawnBoxExtent]), e.UserParameterVector.push([FNameUtil_1.FNameUtil.GetDynamicFName("SpawnBoxOffset"), this.CacheData.BushIEParam.SpawnBoxOffset]), EffectSystem_1.EffectSystem.SetEffectParameterNiagara(a, e), EffectSystem_1.EffectSystem.IsValid(this.BushEffectHandle)) {
                        const t = this.BushEffectHandle;
                        TimerSystem_1.TimerSystem.Delay(() => {
                            EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t, "[SceneCharacterWaterEffect.StopEffect]", !0, !0)
                        }, DELAY_OUT_BUSH_EFFECT)
                    }
                    this.BushEffectHandle = 0
                }
            } else if (this.Data.bHideOnBush && !this.CacheData.bHideOnBush && this.iSu()) {
                s = EffectSystem_1.EffectSystem.SpawnUnloopedEffect(this.Owner, MathUtils_1.MathUtils.DefaultTransformDouble, BUSH_IN_EFFCT, "[SceneCharacterFootprintEffect.SpawnRainFootEffect]"), i = EffectSystem_1.EffectSystem.GetEffectActor(s);
                i && this.Data.HitBushActor.IsValid() && (i.K2_AttachToActor(this.Data.HitBushActor, void 0, 1, 1, 1, !1), i.D_K2_SetActorRelativeTransform(MathUtils_1.MathUtils.DefaultTransformDouble, !1, void 0, !0));
                let t = 1;
                a = this.Owner.CharacterActorComponent?.Entity?.GetComponent(187), e = (a && a.HasBuff(640018019) && (t = 3), new EffectParameterNiagara_1.EffectParameterNiagara);
                e.UserParameterFloat = [], e.UserParameterVector = [], e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("LUTIndex"), this.Data.HitBushLUTIndex]), this.Data.BushIEParam && (e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("SpawnCountScale"), this.Data.BushIEParam.SpawnCountScale * t]), e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("BushScale"), this.Data.BushIEParam.SpawnSizeScale]), e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("UVIndexBegin"), this.Data.BushIEParam.UVIndexBegin]), e.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("UVIndexEnd"), this.Data.BushIEParam.UVIndexEnd]), e.UserParameterVector.push([FNameUtil_1.FNameUtil.GetDynamicFName("SpawnBoxExtent"), this.Data.BushIEParam.SpawnBoxExtent]), e.UserParameterVector.push([FNameUtil_1.FNameUtil.GetDynamicFName("SpawnBoxOffset"), this.Data.BushIEParam.SpawnBoxOffset])), EffectSystem_1.EffectSystem.SetEffectParameterNiagara(s, e)
            }
        }
    }
    LYc() {
        if (this.IsReady && this.Data && this.CacheData && !this.Data.OverlapTriggerMesh && this.CacheData.OverlapTriggerMesh && 2 === this.CacheData.OverlapTriggerParam0.X) {
            var h = new UE.VectorDouble(this.Owner.D_K2_GetActorLocation().X, this.Owner.D_K2_GetActorLocation().Y, this.Owner.D_K2_GetActorLocation().Z),
                h = (this.EmptyUeTransform.SetLocation(h), this.EmptyUeTransform.SetRotation(this.CurrentVelocity.ToOrientationQuat()), this.Owner.CharacterActorComponent?.Entity?.GetComponent(191));
            if (h) {
                var h = this.OwnerStateComponent?.MoveState,
                    r = this.Owner.CharacterActorComponent?.Entity?.GetComponent(220);
                let t = SOARING_TREE_EFFCT,
                    e = (1 === this.CacheData.BushIEParam.EffectTypeIndex && (t = SOARING_TREE_EFFCT_SPECIAL), 0),
                    i = 0,
                    s = 1,
                    a = 1;
                h === CharacterUnifiedStateTypes_1.ECharMoveState.Soar || r?.HasTag(865073480) || r?.HasTag(146914653) && r?.HasTag(225676701) ? (e = EffectSystem_1.EffectSystem.SpawnUnloopedEffect(this.Owner, this.EmptyUeTransform, t, "[SceneEffect.SpawnTriggerSoaringTreeEffect]"), i = Math.max(this.CurrentVelocity.Size() / 500, 1), s = this.CacheData.BushIEParam.SoaringSpawnSizeScale, a = this.CacheData.BushIEParam.SoaringSpawnCountScale) : (e = EffectSystem_1.EffectSystem.SpawnUnloopedEffect(this.Owner, this.EmptyUeTransform, BUSH_OUT_EFFCT, "[SceneEffect.SpawnTriggerBushEffect]"), i = Math.max(this.CurrentVelocity.Size() / 500, .3));
                h = new EffectParameterNiagara_1.EffectParameterNiagara;
                h.UserParameterFloat = [], h.UserParameterVector = [], h.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("VelocityStrength"), i]), h.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("LUTIndex"), this.CacheData.HitBushLUTIndex]), h.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("SpawnCountScale"), this.CacheData.BushIEParam.SpawnCountScale]), h.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("BushScale"), this.CacheData.BushIEParam.SpawnSizeScale]), h.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("SoaringScale"), s]), h.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("SoaringCountScale"), a]), h.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("UVIndexBegin"), this.CacheData.BushIEParam.UVIndexBegin]), h.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("UVIndexEnd"), this.CacheData.BushIEParam.UVIndexEnd]), h.UserParameterVector.push([FNameUtil_1.FNameUtil.GetDynamicFName("SpawnBoxExtent"), this.CacheData.BushIEParam.SpawnBoxExtent]), h.UserParameterVector.push([FNameUtil_1.FNameUtil.GetDynamicFName("SpawnBoxOffset"), this.CacheData.BushIEParam.SpawnBoxOffset]), EffectSystem_1.EffectSystem.SetEffectParameterNiagara(e, h), Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 83, "SoarEffect DebugMessage", ["UVIndexBegin", this.CacheData.BushIEParam.UVIndexBegin], ["UVIndexEnd", this.CacheData.BushIEParam.UVIndexEnd], ["SoaringScale", this.CacheData.BushIEParam.SoaringSpawnSizeScale], ["SoaringCountScale", this.CacheData.BushIEParam.SoaringSpawnCountScale])
            }
        }
    }
}
exports.SceneCharacterTriggerEffect = SceneCharacterTriggerEffect;
//# sourceMappingURL=SceneCharacterTriggerEffect.js.map