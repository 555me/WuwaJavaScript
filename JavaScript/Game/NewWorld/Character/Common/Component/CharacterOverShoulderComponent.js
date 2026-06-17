"use strict";
var __decorate = this && this.__decorate || function (t, e, i, r) {
    var s, o = arguments.length,
        h = o < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, r);
    else
        for (var n = t.length - 1; 0 <= n; n--)(s = t[n]) && (h = (o < 3 ? s(h) : 3 < o ? s(e, i, h) : s(e, i)) ||
            h);
    return 3 < o && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterOverShoulderComponent = exports.OverShoulderModeConfig = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes"),
    OVER_SHOULDER_CONFIG_PATH =
    "/Game/Aki/Character/Role/Common/Data/DA/DA_OverShoulderModeConfig.DA_OverShoulderModeConfig";
class OverShoulderModeConfig {
    constructor() {
        this.MaxTurnSpeed = 0, this.MinTurnSpeed = 0, this.LerpBeginDeg = 0, this.SprintExitDegAbs = 0, this
            .LerpPow = 1, this.LerpCurve = void 0, this.TagList = []
    }
    InitFromAsset(e) {
        this.MaxTurnSpeed = e.MaxTurnSpeed, this.MinTurnSpeed = e.MinTurnSpeed, this.LerpBeginDeg = e.LerpBeginDeg,
            this.LerpPow = e.LerpPow, this.LerpCurve = e.LerpCurve, this.SprintExitDegAbs = e.SprintExitInputDegAbs;
        for (let t = 0; t < e.TagList.GameplayTags.Num(); t++) this.TagList.push(e.TagList.GameplayTags.Get(t)
            .TagId)
    }
    IsValid() {
        return this.MinTurnSpeed <= this.MaxTurnSpeed && 0 < this.MinTurnSpeed && 0 < this.SprintExitDegAbs
    }
    TryAddOrRemoveTags(t, e = !0) {
        var i = t.GetComponent(221);
        if (i)
            if (e)
                for (const r of this.TagList) i.AddTag(r);
            else
                for (const s of this.TagList) i.RemoveTag(s)
    }
    GetLerpDegAlpha(t) {
        t = MathUtils_1.MathUtils.Clamp(t, 0, 1);
        return this.LerpCurve?.IsValid() ? MathUtils_1.MathUtils.Clamp(this.LerpCurve.GetFloatValue(t), 0, 1) : Math
            .pow(t, this.LerpPow)
    }
}
exports.OverShoulderModeConfig = OverShoulderModeConfig;
let CharacterOverShoulderComponent = class CharacterOverShoulderComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.InputComp = void 0, this.StateComp = void 0, this
            .TagComp = void 0, this.GaitComp = void 0, this.apC = !1, this.Tsp = void 0, this.hpC = void 0, this
            ._pC = void 0
    }
    static get Dependencies() {
        return [3, 69, 221]
    }
    OnStart() {
        return this.ActorComp = this.Entity.GetComponent(3), this.InputComp = this.Entity.GetComponent(69), this
            .StateComp = this.Entity.GetComponent(189), this.TagComp = this.Entity.GetComponent(221), this
            .GaitComp = this.Entity.GetComponent(104), this.upC(), !0
    }
    OnEnd() {
        return this.cpC(), !0
    }
    upC() {
        this._pC = this.TagComp?.ListenForTagAddOrRemove(-967083046, (t, e) => {
            e ? this.dpC() : this.mpC()
        })
    }
    cpC() {
        this.mpC(), this.hpC?.TryAddOrRemoveTags(this.Entity, !1), this.hpC = void 0, this._pC?.EndTask(), this
            ._pC = void 0
    }
    Rsp() {
        this.Tsp && this.Lsp(), this.Tsp = ControllerHolder_1.ControllerHolder.InputController.CreateInputLayer(
                11), this.Tsp.Init(this.Entity), ControllerHolder_1.ControllerHolder.InputController
            .AddInputLayer(this.Entity.Id, this.Tsp)
    }
    Lsp() {
        this.Tsp && (ControllerHolder_1.ControllerHolder.InputController.RemoveInputLayer(this.Tsp), this.Tsp
            .Clear(), this.Tsp = void 0)
    }
    dpC() {
        ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_OverShoulderModeConfig_C", () => {
            ResourceSystem_1.ResourceSystem.LoadAsync(OVER_SHOULDER_CONFIG_PATH, UE
                .BP_OverShoulderModeConfig_C, t => {
                    var e;
                    t?.IsValid() && ((e = new OverShoulderModeConfig)
                        .InitFromAsset(t), e.IsValid()) && (this.hpC = e, this.fpC())
                })
        })
    }
    fpC() {
        !this.apC && this.hpC && (this.apC = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 50,
                "[OverShoulderMode] 进入越肩模式", ["EntityId", this.Entity.Id]), this.hpC.TryAddOrRemoveTags(this
                .Entity, !0), this.Rsp(), this.InputComp?.EnableOverShoulderMode(this.hpC), this.GaitComp
            ?.EnableSprintStop(!1))
    }
    mpC() {
        this.apC && (this.apC = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 50,
                "[OverShoulderMode] 退出越肩模式", ["EntityId", this.Entity.Id]), this.hpC?.TryAddOrRemoveTags(
                this.Entity, !1), this.StateComp?.SetDirectionState(CharacterUnifiedStateTypes_1
                .ECharDirectionState.FaceDirection), this.Entity?.GetComponent(50)
            ?.SetLockedRotation(!1), this.Lsp(), this.InputComp?.EnableOverShoulderMode(void 0), this
            .GaitComp?.EnableSprintStop(!0))
    }
};
CharacterOverShoulderComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(366)],
    CharacterOverShoulderComponent), exports.CharacterOverShoulderComponent = CharacterOverShoulderComponent;
//# sourceMappingURL=CharacterOverShoulderComponent.js.map
