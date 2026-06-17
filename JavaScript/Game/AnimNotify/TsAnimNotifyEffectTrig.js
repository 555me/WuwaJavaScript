"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    GlobalData_1 = require("../GlobalData"),
    EffectTriggerMaterialParameterRegistry_1 = require(
        "../Render/Effect/AnimNotify/EffectTriggerMaterialParameterRegistry"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyEffectTrig extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.AteIndex = 0, this.攻击类型 = 0, this.攻击半径 = 0, this.攻击强度 = 0, this.持续时间 = 0, this
            .特效节点Location = new UE.Vector(0, 0, 0), this.纹理高度 = 0, this.TempVector = Vector_1.Vector.Create(),
            this.TempVectorDouble = Vector_1.Vector.Create(), this.AteMPC = void 0
    }
    Constructor() {
        super.Constructor(), this.TempVector = Vector_1.Vector.Create(), this.TempVectorDouble = Vector_1.Vector
            .Create()
    }
    K2_Notify(t, e) {
        if (!(t.GetOwner() instanceof UE.Character)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "RenderEffect", 104, "TsAnimNotifyEffectTrig Owner非Character"), !1;
        if (!this.AteMPC) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 104,
            "TsAnimNotifyEffectTrig 未配置 MPC"), !1;
        if (!EffectTriggerMaterialParameterRegistry_1.EffectTriggerMaterialParameterRegistry
            .IsValidActionAndIndex(this.攻击类型, this.AteIndex)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "RenderEffect", 104, `TsAnimNotifyEffectTrig 攻击类型或AteIndex无效 攻击类型=${this.攻击类型} AteIndex=` +
            this.AteIndex), !1;
        UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, this.AteMPC,
                EffectTriggerMaterialParameterRegistry_1.EffectTriggerMaterialParameterRegistry
                .GetTriggerParameterName(this.攻击类型, this.AteIndex), UE.GameplayStatics.GetRealTimeSeconds(
                    GlobalData_1.GlobalData.World)), UE.KismetMaterialLibrary.SetScalarParameterValue(
                GlobalData_1.GlobalData.World, this.AteMPC, EffectTriggerMaterialParameterRegistry_1
                .EffectTriggerMaterialParameterRegistry.GetDurationParameterName(this.攻击类型, this.AteIndex), this
                .持续时间), UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.World, this
                .AteMPC, EffectTriggerMaterialParameterRegistry_1.EffectTriggerMaterialParameterRegistry
                .GetAttackRadiusParameterName(this.攻击类型, this.AteIndex), this.攻击半径), UE.KismetMaterialLibrary
            .SetScalarParameterValue(GlobalData_1.GlobalData.World, this.AteMPC,
                EffectTriggerMaterialParameterRegistry_1.EffectTriggerMaterialParameterRegistry
                .GetAttackMagnitudeParameterName(this.攻击类型, this.AteIndex), this.攻击强度), UE.KismetMaterialLibrary
            .SetScalarParameterValue(GlobalData_1.GlobalData.World, this.AteMPC,
                EffectTriggerMaterialParameterRegistry_1.EffectTriggerMaterialParameterRegistry
                .GetTextureHeightParameterName(this.攻击类型, this.AteIndex), this.纹理高度), this.TempVectorDouble
            .FromUeVector(this.特效节点Location);
        t = t.D_K2_GetComponentToWorld();
        return this.TempVector.FromUeVector(t.TransformPosition(this.TempVectorDouble.ToUeVector())), UE
            .KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this.AteMPC,
                EffectTriggerMaterialParameterRegistry_1.EffectTriggerMaterialParameterRegistry
                .GetActorLocationParameterName(this.攻击类型, this.AteIndex), UE.KismetMathLibrary
                .Conv_VectorDoubleToLinearColor(this.TempVector.ToUeVector())), !0
    }
    GetNotifyName() {
        return "触发特效"
    }
}
exports.default = TsAnimNotifyEffectTrig;
//# sourceMappingURL=TsAnimNotifyEffectTrig.js.map
