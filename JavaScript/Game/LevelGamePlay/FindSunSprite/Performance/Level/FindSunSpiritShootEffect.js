"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FindSunSpiritShootEffect = void 0;
const UE = require("ue"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    OFFSET_LENGTH = -150;
class FindSunSpiritShootEffect {
    constructor() {
        this.v3g = "", this.y3g = "", this.Mme = Transform_1.Transform.Create(), this.cz = Vector_1.Vector.Create(), this.fz = Vector_1.Vector.Create()
    }
    InitConfig(t, e) {
        this.v3g = t, this.y3g = e, this.Mme.SetRotation(ModelManager_1.ModelManager.FindSunSpiritModel.LevelQuat)
    }
    SpawnEffect(t) {
        var e = this.cz,
            i = this.fz,
            i = (e.FromUeVector(Global_1.Global.CharacterCameraManager.D_GetCameraLocation()), i.FromUeVector(Global_1.Global.CharacterCameraManager.GetActorUpVector()), e.AdditionEqual(i.MultiplyEqual(OFFSET_LENGTH)), this.Mme),
            e = (i.SetLocation(e), EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, i.ToUeTransform(), this.v3g, "[FindSunSpiritGuideLine.SpawnShootLineEffect]")),
            e = EffectSystem_1.EffectSystem.GetNiagaraComponent(e),
            r = UE.KismetMathLibrary.WD_WorldToLocal(GlobalData_1.GlobalData.World, t.ToUeVector());
        e?.SetNiagaraVariableVec3("end", r), i.SetLocation(t), EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, i.ToUeTransform(), this.y3g, "[FindSunSpiritGuideLine.SpawnShootEndEffect]")
    }
}
exports.FindSunSpiritShootEffect = FindSunSpiritShootEffect;
//# sourceMappingURL=FindSunSpiritShootEffect.js.map