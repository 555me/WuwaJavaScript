"use strict";
var __decorate = this && this.__decorate || function (e, t, n, i) {
    var r, o = arguments.length,
        s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (s = (o < 3 ? r(s) : 3 < o ? r(t, n, s) : r(t, n)) ||
            s);
    return 3 < o && s && Object.defineProperty(t, n, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WidgetCameraDisplayComponent = void 0;
const ActorSystem_1 = require("../../Core/Actor/ActorSystem"),
    EntityComponent_1 = require("../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    CameraController_1 = require("./CameraController");
let WidgetCameraDisplayComponent = class WidgetCameraDisplayComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.xL0 = void 0, this.pxr = void 0, this.nye = () => {
            this.pxr = CameraController_1.CameraController.SpawnCineCamera(), 2 === this.BL0.CameraMode &&
                CameraController_1.CameraController.SetViewTarget(this.pxr, "WidgetCamera.OnWorldDone", 0,
                    0, 0, !1, !1, this.BL0.CameraName)
        }, this.Kza = () => {
            this.pxr && (ActorSystem_1.ActorSystem.Put("WidgetCameraDisplayComponent.OnUiManagerClearAsync",
                this.pxr), this.pxr = void 0)
        }
    }
    get BL0() {
        return this.xL0
    }
    get CineCamera() {
        return this.pxr
    }
    OnCreate(e) {
        return this.xL0 = e, !0
    }
    OnInit() {
        return this.pxr = CameraController_1.CameraController.SpawnCineCamera(), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.OnUiManagerClearAsync, this.Kza), !!this.pxr
    }
    OnClear() {
        return this.pxr && (ActorSystem_1.ActorSystem.Put("WidgetCameraDisplayComponent.OnClear", this.pxr),
                this.pxr = void 0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDone, this
            .nye) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye),
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnUiManagerClearAsync, this.Kza) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUiManagerClearAsync, this.Kza), !(this
                .xL0 = void 0)
    }
    OnChangeTimeDilation(e) {
        this.pxr?.IsValid() && (this.pxr.CustomTimeDilation = e)
    }
};
WidgetCameraDisplayComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(12)],
    WidgetCameraDisplayComponent), exports.WidgetCameraDisplayComponent = WidgetCameraDisplayComponent;
//# sourceMappingURL=WidgetCameraDisplayComponent.js.map
