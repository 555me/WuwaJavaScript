"use strict";
var __decorate = this && this.__decorate || function (e, t, r, n) {
    var o, i = arguments.length,
        s = i < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, r) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, r, n);
    else
        for (var a = e.length - 1; 0 <= a; a--)(o = e[a]) && (s = (i < 3 ? o(s) : 3 < i ? o(t, r, s) : o(t, r)) ||
            s);
    return 3 < i && s && Object.defineProperty(t, r, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FreeCameraDisplayComponent = void 0;
const ActorSystem_1 = require("../../Core/Actor/ActorSystem"),
    Log_1 = require("../../Core/Common/Log"),
    EntityComponent_1 = require("../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager");
let FreeCameraDisplayComponent = class FreeCameraDisplayComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.xL0 = void 0, this.uPr = void 0, this.nye = () => {
            this.ti1()
        }, this.uMe = () => {
            this.uPr && (ActorSystem_1.ActorSystem.Put("FreeCameraDisplayComponent.OnClearWorld", this.uPr),
                this.uPr = void 0)
        }
    }
    get BL0() {
        return this.xL0
    }
    get CameraActor() {
        return this.uPr
    }
    OnCreate(e) {
        return e ? (this.xL0 = e, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57,
            "Invalid CameraModelInstance on Create FightCamera"), !1)
    }
    OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.ClearWorld, this.uMe), ModelManager_1.ModelManager
            .GameModeModel.WorldDone && this.ti1(), !0
    }
    ti1() {
        this.uPr || (this.uPr = ControllerHolder_1.ControllerHolder.CameraController.SpawnCameraActor(), this
            .uPr.CustomTimeDilation = this.TimeDilation, 5 === this.BL0.CameraMode && ControllerHolder_1
            .ControllerHolder.CameraController.SetViewTarget(this.uPr, "FreeCamera.OnWorldDone", 0, 0, 0, !
                1, !1, this.BL0.CameraName))
    }
    OnClear() {
        return this.uPr && (ActorSystem_1.ActorSystem.Put("FreeCameraDisplayComponent.OnClear", this.uPr), this
                .uPr = void 0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDone, this.nye) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.ClearWorld, this.uMe) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.ClearWorld, this.uMe), !(this.xL0 = void 0)
    }
    OnChangeTimeDilation(e) {
        this.uPr?.IsValid() && (this.uPr.CustomTimeDilation = e)
    }
};
FreeCameraDisplayComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(325)], FreeCameraDisplayComponent),
    exports.FreeCameraDisplayComponent = FreeCameraDisplayComponent;
//# sourceMappingURL=FreeCameraDisplayComponent.js.map
