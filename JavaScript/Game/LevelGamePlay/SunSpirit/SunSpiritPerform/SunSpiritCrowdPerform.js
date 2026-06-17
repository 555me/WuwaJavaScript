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
    constructor(r, i, o = !0, t = !1) {
        super(r), this.kvf = o, this.y3g = t, this.pMn = Transform_1.Transform.Create(), this.Mme = Transform_1
            .Transform.Create(), this.FightWithPlayer = !1, this.BQm = 0;
        var o = ModelManager_1.ModelManager.CreatureModel.GetEntityData(r.ConfigId);
        o && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(o.BlueprintType)) && (r = (0,
                IEntity_1.decompressEntityData)(o, t), o = (0, IComponent_1.getComponent)(r.ComponentsData,
                "SunSpiritCollectComponent")) && (this.FightWithPlayer = !!o.PlayerBattleConfig, i) && this.pMn
            .Set(i.GetLocation(), i.GetRotation(), i.GetScale3D())
    }
    GetCrowdAiBoidId() {
        return this.BQm
    }
    OnInit() {
        return this.kQm()
    }
    OnDestroy() {
        this.qQm()
    }
    GetTransform(r) {
        var i;
        return !(!ModelManager_1.ModelManager.SunSpiritModel?.GetIsSunSpiritEnable() || !ControllerHolder_1
            .ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.BQm) || !(i = ControllerHolder_1
                .ControllerHolder.CrowdAiController.CrowdAiSubsystem) || (r.FromUeTransform(i
                .GetBoidTransform(this.BQm)), 0))
    }
    GetTransformData(r, i, o) {
        return !!this.GetTransform(this.Mme) && (r?.DeepCopy(this.Mme.GetLocation()), i instanceof Quat_1.Quat ?
            i.DeepCopy(this.Mme.GetRotation()) : i instanceof Rotator_1.Rotator && this.Mme.GetRotation()
            .Rotator(i), o?.DeepCopy(this.Mme.GetScale3D()), !0)
    }
    SetTransform(r) {
        return !1
    }
    SetTransformData(r, i, o) {
        return !1
    }
    UpdateForceSpawn(r) {
        this.y3g !== r && (this.y3g = r, this.GetTransform(this.Mme) ? this.pMn.Set(this.Mme.GetLocation(), this
            .Mme.GetRotation(), this.Mme.GetScale3D()) : this.pMn.Reset(), this.qQm(), this.kQm())
    }
    UpdateCtrlByCrowdAi(r) {
        this.kvf = r;
        var i, r = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem;
        ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.BQm) && r?.IsValid() && (r
            .WasBoidControlledByCrowdAi(this.BQm) !== this.kvf && r.SetBoidControlledByCrowdAi(this.BQm,
                this.kvf), this.kvf) && Global_1.Global.BaseCharacter?.IsValid() && (i = (Global_1.Global
                .BaseCharacter.CharacterActorComponent?.Entity.GetComponent(345))
            ?.BoidComponent?.BoidId ?? 0) && r.SetWatchingBoidAndJoinGroup(this.BQm, i)
    }
    GetCtrlByCrowdAi(r = !1) {
        return r && (r = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem,
                ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.BQm)) && r
        ?.IsValid() && (this.kvf = r.WasBoidControlledByCrowdAi(this.BQm)), this.kvf
    }
    kQm() {
        var r, i;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39,
                "日灵: SunSpiritCrowdPerform生成CrowdAiBoid"), ModelManager_1.ModelManager.SunSpiritModel
            ?.GetIsSunSpiritEnable() ? (i = ModelManager_1.ModelManager.SunSpiritModel.GetSunSpiritConfig(), (
                    r = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem)
                ?.IsValid() ? (ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.BQm) &&
                    ControllerHolder_1.ControllerHolder.CrowdAiController.DestroyCrowdAiBoid(this.BQm), this.pMn
                    .GetLocation()
                    .IsZero() && Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39,
                        "日灵: SunSpiritCrowdPerform生成CrowdAiBoid时，初始位置为0，生成的日灵可能不显示", ["SpiritConfigId", this
                            .SunSpiritData.ConfigId
                        ]), this.BQm = ControllerHolder_1.ControllerHolder.CrowdAiController.SpawnCrowdAiBoid(i
                        .CrowdAiSystemIndex, this.pMn, this.y3g), 0 === this.BQm ? (Log_1.Log.CheckError() &&
                        Log_1.Log.Error("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 内部错误"), !1
                        ) : (i = ModelManager_1.ModelManager.SunSpiritModel
                        ?.GetSunSpiritAppearanceInfoByConfigId(this.SunSpiritData.InstId, this.SunSpiritData
                            .ConfigId), r && i ? (r.SetBoidAppearanceInfo(this.BQm, (0, puerts_1.$ref)(i)), r
                            .SetBoidControlledByCrowdAi(this.BQm, this.kvf), Log_1.Log.CheckDebug() && Log_1.Log
                            .Debug("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid完成", [
                                "CrowdAiBoidId", this.BQm
                            ]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39,
                            "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 设置日灵外观失败"), !1))) : (Log_1.Log
                    .CheckError() && Log_1.Log.Error("SunSpirit", 39,
                        "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, KuroCrowdAiSubsystem未初始化", ["SpiritConfigId",
                            this.SunSpiritData.ConfigId
                        ]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39,
                "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 日灵未启用", ["SpiritConfigId", this.SunSpiritData
                    .ConfigId
                ]), !1)
    }
    Vag() {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39,
            "日灵: SunSpiritCrowdPerform生成CrowdAiBoid"), !ModelManager_1.ModelManager.SunSpiritModel
            ?.GetIsSunSpiritEnable()) return Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39,
            "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 日灵未启用"), !1;
        var r = ModelManager_1.ModelManager.SunSpiritModel.GetSunSpiritConfig(),
            i = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem;
        if (!i?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39,
            "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, KuroCrowdAiSubsystem未初始化"), !1;
        ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.BQm) && ControllerHolder_1
            .ControllerHolder.CrowdAiController.DestroyCrowdAiBoid(this.BQm);
        var o = Global_1.Global.BaseCharacter?.CharacterActorComponent,
            o = (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(o?.ActorLocationProxy ?? this.pMn
                .GetLocation()), i.QueryUsablePositionForBoid(MathUtils_1.MathUtils.CommonTempVector
                .ToUeVectorOld(), r.AroundPlayerPosQueryRadius, r.AroundPlayerPosQueryBoidRadius, r
                .AroundPlayerPosQueryMaxTryCount));
        return o.IsZero() || MathUtils_1.MathUtils.CommonTempVector.FromUeVector(o), this.pMn.SetLocation(
                MathUtils_1.MathUtils.CommonTempVector), this.BQm = ControllerHolder_1.ControllerHolder
            .CrowdAiController.SpawnCrowdAiBoid(r.CrowdAiSystemIndex, this.pMn, !1), 0 === this.BQm ? (Log_1.Log
                .CheckError() && Log_1.Log.Error("SunSpirit", 39,
                    "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 内部错误"), !1) : (o = ModelManager_1.ModelManager
                .SunSpiritModel?.GetSunSpiritAppearanceInfoByConfigId(this.SunSpiritData.InstId, this
                    .SunSpiritData.ConfigId), i && o ? (i.SetBoidAppearanceInfo(this.BQm, (0, puerts_1.$ref)(
                    o)), i.SetBoidControlledByCrowdAi(this.BQm, this.kvf), Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("SunSpirit", 39, "日灵: SunSpiritCrowdPerform生成CrowdAiBoid完成", ["CrowdAiBoidId", this
                        .BQm
                    ]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39,
                    "日灵: SunSpiritCrowdPerform生成CrowdAiBoid失败, 设置日灵外观失败"), !1))
    }
    qQm() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: SunSpiritCrowdPerform销毁CrowdAiBoid", [
                "CrowdAiBoidId", this.BQm
            ]), ControllerHolder_1.ControllerHolder.CrowdAiController.HasCrowdAiBoid(this.BQm) &&
            ControllerHolder_1.ControllerHolder.CrowdAiController.DestroyCrowdAiBoid(this.BQm), this.BQm = 0,
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39,
                "日灵: SunSpiritCrowdPerform销毁CrowdAiBoid完成")
    }
    OnBattleStateChanged(r) {
        this.FightWithPlayer ? ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem
            ?.EnableBoidIdlePerform(this.BQm, !r) : r && this.BQm ? this.qQm() : r || this.BQm || this.Vag()
    }
}
exports.SunSpiritCrowdPerform = SunSpiritCrowdPerform;
//# sourceMappingURL=SunSpiritCrowdPerform.js.map
