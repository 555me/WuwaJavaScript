"use strict";
var __decorate = this && this.__decorate || function (t, o, e, i) {
    var r, s = arguments.length,
        n = s < 3 ? o : null === i ? i = Object.getOwnPropertyDescriptor(o, e) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, o, e, i);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (n = (s < 3 ? r(n) : 3 < s ? r(o, e, n) : r(o, e)) ||
            n);
    return 3 < s && n && Object.defineProperty(o, e, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleOutlookComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    MotorDecorationsById_1 = require("../../../../Core/Define/ConfigQuery/MotorDecorationsById"),
    MotorFrameById_1 = require("../../../../Core/Define/ConfigQuery/MotorFrameById"),
    MotorStickerById_1 = require("../../../../Core/Define/ConfigQuery/MotorStickerById"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    BaseOutlookComponent_1 = require("../../Common/Component/BaseOutlookComponent"),
    SOAR_WING_INDEX = 101,
    SOAR_WING_ID = 800001,
    SOAR_WING_HIDE_DELAY = 1200;
class StickerParams {
    constructor(t, o = 0) {
        this.StickerId = 0, this.PdHandle = 0, this.StickerId = t, this.PdHandle = o
    }
}
let MotorcycleOutlookComponent = class MotorcycleOutlookComponent extends BaseOutlookComponent_1.BaseOutlookComponent {
    constructor() {
        super(...arguments), this.sj0 = SOAR_WING_ID, this.TagComp = void 0, this.CharRenderComp = void 0, this
            .CurrentStickers = new Array, this.SoarWingDecoration = void 0, this.dAC = void 0, this.w4C =
            new Set, this.AIC = (t, o) => {
                if (o) {
                    if (this.w4C.has(t)) return;
                    this.w4C.add(t)
                } else {
                    if (!this.w4C.has(t)) return;
                    this.w4C.delete(t)
                }
                this.SoarWingDecoration && (o ? 1 === this.w4C.size : 0 === this.w4C.size) && (this.dAC && (
                    TimerSystem_1.TimerSystem.Remove(this.dAC), this.dAC = void 0), o ? (this
                    .SoarWingDecoration.MeshComp?.GetAnimInstance()
                    ?.SyncAnimStates(void 0), this.SoarWingDecoration.SetVisible(!0,
                        "Motorcycle.OnSoarTagExist true")) : this.dAC = TimerSystem_1.TimerSystem.Delay(
                    () => {
                        0 < this.w4C.size ? Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6,
                            "[Decoration][Motor] 不可以隐藏翱翔翼", ["tags", JSON.stringify(this.w4C)]) : (
                            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6,
                                "[Decoration][Motor] 翱翔翼由计时器触发了隐藏"), this.SoarWingDecoration
                            .SetVisible(!1, "Motorcycle.OnSoarTagCExist false"))
                    }, SOAR_WING_HIDE_DELAY))
            }, this.gAC = (t, o) => {
                o || (0 < this.w4C.size ? (this.SoarWingDecoration?.MeshComp?.GetAnimInstance()
                    ?.SyncAnimStates(void 0), this.SoarWingDecoration?.SetVisible(!0,
                        "Motorcycle.OnVehicleEntered true")) : this.SoarWingDecoration?.SetVisible(!1,
                    "Motorcycle.OnVehicleEntered false"))
            }, this.AddRenderMesh = t => {
                var o = this.Entity.GetComponent(3),
                    o = (o && t.MeshComp && o.Actor.CharRenderingComponent.AddComponent(t.MeshComp.GetName(), t
                        .MeshComp), this.Entity.GetComponent(267));
                o && t.MeshComp && o.VehicleOwner.CharRenderingComponent.AddComponent(t.MeshComp.GetName(), t
                    .MeshComp)
            }
    }
    OnStart() {
        var t = this.Entity.GetComponent(251);
        return this.TagComp = this.Entity.GetComponent(221), t && (this.SkelMeshComp = t.Actor.Mesh, this
            .CharRenderComp = t.Actor.CharRenderingComponent, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "Decoration", 6, "[Decoration][Motor] EquipMotor OnStart"), this.aj0(), this.EquipMotor(t
                .CreatureData.MotorOutlookInfo)), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
            EventDefine_1.EEventName.OnVehicleBeenEntered, this.gAC), !0
    }
    aj0() {
        var t = this.Entity.GetComponent(251);
        if (t?.CreatureData.MotorOutlookInfo) {
            var o = MotorFrameById_1.configMotorFrameById.GetConfig(t.CreatureData.MotorOutlookInfo.bvg);
            if (o) return this.sj0 = o.Wing, void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6,
                "[Decoration][Motor] 初始化摩托翱翔翼ID", ["wing", this.sj0]))
        }
        this.sj0 = SOAR_WING_ID, Log_1.Log.CheckWarn() && Log_1.Log.Warn("Decoration", 6,
            "[Decoration][Motor] 初始化摩托翱翔翼失败，使用默认ID", ["Frame", t?.CreatureData.MotorOutlookInfo?.bvg])
    }
    OnEnd() {
        return this.SkelMeshComp && (this.TagComp?.RemoveTagAddOrRemoveListener(-1809415382, this.AIC), this
                .TagComp?.RemoveTagAddOrRemoveListener(933315870, this.AIC)), this.dAC && (TimerSystem_1
                .TimerSystem.Remove(this.dAC), this.dAC = void 0), this.w4C.clear(), EventSystem_1.EventSystem
            .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.gAC), !0
    }
    OnActivate() {
        this.w4C.clear(), this.dAC && (TimerSystem_1.TimerSystem.Remove(this.dAC), this.dAC = void 0), this
            .SkelMeshComp && (this.SoarWingDecoration = this.CreateDecorationItem(this.SkelMeshComp,
                SOAR_WING_INDEX, !1, !0), this.SoarWingDecoration.SetDecorationId(this.sj0), this.TagComp) && (
                this.TagComp.HasTag(-1809415382) && this.w4C.add(-1809415382), this.TagComp.HasTag(933315870) &&
                this.w4C.add(933315870), 0 < this.w4C.size ? (this.SoarWingDecoration.MeshComp
                    ?.GetAnimInstance()
                    ?.SyncAnimStates(void 0), this.SoarWingDecoration.SetVisible(!0,
                        "Motorcycle.OnActivate true")) : this.SoarWingDecoration.SetVisible(!1,
                    "Motorcycle.OnActivate false"), this.TagComp.AddTagAddOrRemoveListener(-1809415382, this
                    .AIC), this.TagComp.AddTagAddOrRemoveListener(933315870, this.AIC))
    }
    EquipMotor(t) {
        return this.EquipDecoration(t?.Tvg), this.EquipMotorSticker(t?.Gpf)
    }
    GetDecorationModelId(t) {
        return MotorDecorationsById_1.configMotorDecorationsById.GetConfig(t)
            ?.ModelId
    }
    EquipMotorSticker(t) {
        var o = t ?? [];
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Decoration", 6, "[Decoration][Motor] Equip MotorStickers", [
            "length", o.length
        ]);
        for (let t = 0; t < o.length; ++t) {
            this.CurrentStickers.length <= t && this.CurrentStickers.push(new StickerParams(0));
            var e, i, r = this.CurrentStickers[t],
                s = o[t];
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Decoration", 6, "[Decoration][Motor] Equip MotorSticker", [
                "Index", t
            ], ["From", r.StickerId], ["To", s]), r.StickerId !== s && (r.PdHandle && (this.CharRenderComp
                ?.RemoveMaterialControllerData(r.PdHandle), r.PdHandle = 0), r.StickerId = s) && ((e =
                    MotorStickerById_1.configMotorStickerById.GetConfig(s))
                ?.MaterialDA ? (i = ResourceSystem_1.ResourceSystem.Load(e.MaterialDA, UE
                    .PD_CharacterControllerData_C)) ? r.PdHandle = this.CharRenderComp
                ?.AddMaterialControllerData(i) ?? 0 : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Decoration",
                    6, "[Decoration][Motor] Motor CharCtrl not found.", ["Path", e?.MaterialDA]) : Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("Decoration", 6,
                    "[Decoration][Motor] Motor stickerId not found.", ["Id", s]))
        }
        for (let t = o.length; t < this.CurrentStickers.length; ++t) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Decoration", 6, "[Decoration][Motor] EquipMotor Clear", [
                "Index", t
            ]);
            var n = this.CurrentStickers[t];
            n.PdHandle && (this.CharRenderComp?.RemoveMaterialControllerData(n.PdHandle), n.PdHandle = 0), n
                .StickerId = 0
        }
        return !0
    }
    DisableSoarWing() {
        0 < this.w4C.size ? Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "[Decoration][Motor] 不可以隐藏翱翔翼",
            ["tags", JSON.stringify(this.w4C)]) : (this.dAC && (TimerSystem_1.TimerSystem.Remove(this.dAC),
            this.dAC = void 0), this.SoarWingDecoration?.SetVisible(!1, "Motorcycle.DisableSoarWing"))
    }
};
MotorcycleOutlookComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(274)], MotorcycleOutlookComponent),
    exports.MotorcycleOutlookComponent = MotorcycleOutlookComponent;
//# sourceMappingURL=MotorcycleOutlookComponent.js.map
