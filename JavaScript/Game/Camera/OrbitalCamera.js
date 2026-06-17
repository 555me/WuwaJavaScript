"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OrbitalCamera = void 0;
const Log_1 = require("../../Core/Common/Log"),
    Entity_1 = require("../../Core/Entity/Entity"),
    GameBudgetAllocatorConfigCreator_1 = require("../World/Define/GameBudgetAllocatorConfigCreator"),
    OrbitalCameraPlayerComponent_1 = require("./OrbitalCameraPlayerComponent"),
    SequenceCameraDisplayComponent_1 = require("./SequenceCameraDisplayComponent");
class OrbitalCamera extends Entity_1.Entity {
    constructor() {
        super(...arguments), this.ele = void 0, this.yme = void 0
    }
    static StaticGameBudgetConfig() {
        return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsAlwaysTick2Config
    }
    get DisplayComponent() {
        return this.ele
    }
    get PlayerComponent() {
        return this.yme
    }
    OnCreate(e) {
        return e ? !!this.AddComponent(SequenceCameraDisplayComponent_1.SequenceCameraDisplayComponent, 0, e) &&
            !!this.AddComponent(OrbitalCameraPlayerComponent_1.OrbitalCameraPlayerComponent, 0, e) && (this
                .RegisterToGameBudgetController(void 0), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "Camera", 57, "Invalid CameraModelInstance on Create OrbitalCamera"), !1)
    }
    OnStart() {
        return this.ele = this.GetComponent(9), this.yme = this.GetComponent(6), !0
    }
    OnClear() {
        return this.ele = void 0, !(this.yme = void 0)
    }
}
exports.OrbitalCamera = OrbitalCamera;
//# sourceMappingURL=OrbitalCamera.js.map
