"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneCamera = void 0;
const Log_1 = require("../../Core/Common/Log"),
    Entity_1 = require("../../Core/Entity/Entity"),
    GameBudgetAllocatorConfigCreator_1 = require("../World/Define/GameBudgetAllocatorConfigCreator"),
    SceneCameraDisplayComponent_1 = require("./SceneCameraDisplayComponent"),
    SceneCameraInputComponent_1 = require("./SceneCameraInputComponent"),
    SceneCameraPlayerComponent_1 = require("./SceneCameraPlayerComponent");
class SceneCamera extends Entity_1.Entity {
    constructor() {
        super(...arguments), this.ele = void 0, this.yme = void 0, this.yB1 = void 0
    }
    static StaticGameBudgetConfig() {
        return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsAlwaysTick2Config
    }
    get CameraActor() {
        return this.ele?.CineCamera
    }
    get DisplayComponent() {
        return this.ele
    }
    get PlayerComponent() {
        return this.yme
    }
    get InputComponent() {
        return this.yB1
    }
    OnCreate(e) {
        return e ? !(!this.AddComponent(SceneCameraDisplayComponent_1.SceneCameraDisplayComponent, 0, e) || !
            this.AddComponent(SceneCameraPlayerComponent_1.SceneCameraPlayerComponent, 0, e) || !this
            .AddComponent(SceneCameraInputComponent_1.SceneCameraInputComponent, 0, e) || (this
                .RegisterToGameBudgetController(void 0), 0)) : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "Camera", 57, "Invalid CameraModelInstance on Create FreeCamera"), !1)
    }
    OnStart() {
        return this.ele = this.GetComponent(7), this.yme = this.GetComponent(8), this.yB1 = this.GetComponent(
            369), !0
    }
    OnClear() {
        return this.ele = void 0, this.yme = void 0, !(this.yB1 = void 0)
    }
}
exports.SceneCamera = SceneCamera;
//# sourceMappingURL=SceneCamera.js.map
