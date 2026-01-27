"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritCrowdPerform = void 0;
const puerts_1 = require("puerts"),
    Log_1 = require("../../../../Core/Common/Log"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    IEntity_1 = require("../../../../UniverseEditor/Interface/IEntity"),
    Global_1 = require("../../../Global"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SunSpiritBasePerform_1 = require("./SunSpiritBasePerform");
class SunSpiritCrowdPerform extends SunSpiritBasePerform_1.SunSpiritBasePerform {
    constructor(r, i, o = !0) {
        super(r), this.O0f = o, this.pMn = Transform_1.Transform.Create(), this.Mme = Transform_1.Transform.Create(), this.FightWithPlayer = !1, this.O$m = 0;
        var o = ModelManager_1.ModelManager.CreatureModel.GetEntityData(r.ConfigId);
        o && (r = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(o.BlueprintType)) && (o = (0, IEntity_1.decompressEntityData)(o, r), r = (0, IComponent_1.getComponent)(o.ComponentsData, "SunSpiritCollectComponent")) && (this.FightWithPlayer = !!r.PlayerBattleConfig, this.pMn.Set(i.GetLocation(), i.GetRotation(), i.GetScale3D()))
    }
    GetCrowdAiBoidId() {
        return this.O$m
    }
    OnInit() {
        return this.G$m()
    }
    OnDestroy() {
        this.F$m()
    }
    GetTransform(r) {
        var i;
        return !(!ModelManager_1.ModelManager.SunSpiritModel?.GetIsSunSpiritEnable() || !ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.O$m) || !(i = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem) || (r.FromUeTransform(i.GetBoidTransform(this.O$m)), 0))
    }
    GetTransformData(r, i, o) {
        return !!this.GetTransform(this.Mme) && (r?.DeepCopy(this.Mme.GetLocation()), i instanceof Quat_1.Quat ? i.DeepCopy(this.Mme.GetRotation()) : i instanceof Rotator_1.Rotator && this.Mme.GetRotation().Rotator(i), o?.DeepCopy(this.Mme.GetScale3D()), !0)
    }
    SetTransform(r) {
        return !1
    }
    SetTransformData(r, i, o) {
        return !1
    }
    UpdateCtrlByCrowdAi(r) {
        this.O0f = r;
        var i, r = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem;
        ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.O$m) && r?.IsValid() && ((i = r.WasBoidControlledByCrowdAi(this.O$m)) && !this.O0f ? r.SetBoidControlledByCrowdAi(this.O$m, this.O0f) : !i && this.O0f && (this.GetTransform(this.Mme) ? this.pMn.Set(this.Mme.GetLocation(), this.Mme.GetRotation(), this.Mme.GetScale3D()) : this.pMn.Reset(), this.F$m(), this.G$m()))
    }
    GetCtrlByCrowdAi(r = !1) {
        return r && (r = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem, ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.O$m)) && r?.IsValid() && (this.O0f = r.WasBoidControlledByCrowdAi(this.O$m)), this.O0f
    }
    G$m(r = !0) {
        var i, o, t;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid"), ModelManager_1.ModelManager.SunSpiritModel?.GetIsSunSpiritEnable() ? (i = ModelManager_1.ModelManager.SunSpiritModel.GetSunSpiritConfig(), (o = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem)?.IsValid() ? (ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.O$m) && ControllerHolder_1.ControllerHolder.CrowdAiController.DestroyCrowdAiBoid(this.O$m), this.pMn.GetLocation().IsZero() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid时，初始位置为0，重新查询附近的可用位置", ["InitLocation", this.pMn.GetLocation()]), t = o.QueryUsablePositionForBoid(this.pMn.GetLocation().ToUeVectorOld(), i.AroundPlayerPosQueryRadius, i.AroundPlayerPosQueryBoidRadius, i.AroundPlayerPosQueryMaxTryCount), MathUtils_1.MathUtils.CommonTempVector.FromUeVector(t), MathUtils_1.MathUtils.CommonTempVector.IsZero() ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid时，查询不到指定出生位置附近的可用位置", ["InitLocation", this.pMn.GetLocation()]) : this.pMn.SetLocation(MathUtils_1.MathUtils.CommonTempVector)), this.O$m = ControllerHolder_1.ControllerHolder.CrowdAiController.SpawnCrowdAiBoid(i.CrowdAiSystemIndex, this.pMn, r), 0 === this.O$m ? (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 内部错误"), !1) : (t = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritAppearanceInfoByConfigId(this.SunSpiritData.InstId, this.SunSpiritData.ConfigId), o && t ? (o.SetBoidAppearanceInfo(this.O$m, (0, puerts_1.$ref)(t)), o.SetBoidControlledByCrowdAi(this.O$m, this.O0f), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid完成", ["CrowdAiBoidId", this.O$m]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 设置日灵外观失败"), !1))) : (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, KuroCrowdAiSubsystem未初始化"), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 日灵未启用"), !1)
    }
    zQf() {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid"), !ModelManager_1.ModelManager.SunSpiritModel?.GetIsSunSpiritEnable()) return Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 日灵未启用"), !1;
        var r = ModelManager_1.ModelManager.SunSpiritModel.GetSunSpiritConfig(),
            i = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem;
        if (!i?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, KuroCrowdAiSubsystem未初始化"), !1;
        ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.O$m) && ControllerHolder_1.ControllerHolder.CrowdAiController.DestroyCrowdAiBoid(this.O$m);
        var o = Global_1.Global.BaseCharacter?.CharacterActorComponent,
            o = (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(o?.ActorLocationProxy ?? this.pMn.GetLocation()), i.QueryUsablePositionForBoid(MathUtils_1.MathUtils.CommonTempVector.ToUeVectorOld(), r.AroundPlayerPosQueryRadius, r.AroundPlayerPosQueryBoidRadius, r.AroundPlayerPosQueryMaxTryCount));
        return o.IsZero() || MathUtils_1.MathUtils.CommonTempVector.FromUeVector(o), this.pMn.SetLocation(MathUtils_1.MathUtils.CommonTempVector), this.O$m = ControllerHolder_1.ControllerHolder.CrowdAiController.SpawnCrowdAiBoid(r.CrowdAiSystemIndex, this.pMn, !1), 0 === this.O$m ? (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 内部错误"), !1) : (o = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritAppearanceInfoByConfigId(this.SunSpiritData.InstId, this.SunSpiritData.ConfigId), i && o ? (i.SetBoidAppearanceInfo(this.O$m, (0, puerts_1.$ref)(o)), i.SetBoidControlledByCrowdAi(this.O$m, this.O0f), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid完成", ["CrowdAiBoidId", this.O$m]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 设置日灵外观失败"), !1))
    }
    F$m() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: SunSpiritCrowdPerform销毁CrowdAiBoid", ["CrowdAiBoidId", this.O$m]), ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.O$m) && ControllerHolder_1.ControllerHolder.CrowdAiController.DestroyCrowdAiBoid(this.O$m), this.O$m = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: SunSpiritCrowdPerform销毁CrowdAiBoid完成")
    }
    OnBattleStateChanged(r) {
        this.FightWithPlayer ? ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem?.EnableBoidIdlePerform(this.O$m, !r) : r && this.O$m ? this.F$m() : r || this.O$m || this.zQf()
    }
}
exports.SunSpiritCrowdPerform = SunSpiritCrowdPerform;
//# sourceMappingURL=SunSpiritCrowdPerform.js.map