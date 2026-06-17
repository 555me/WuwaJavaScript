"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureCameraComponent = void 0;
const Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FurnitureDefine_1 = require("../FurnitureDefine");
class FurnitureCameraComponent {
    constructor() {
        this.J5g = 0, this.z5g = void 0, this.z6g = void 0, this.e8g = void 0
    }
    EnterAreaCamera(e, r) {
        this.J5g = 1;
        this.e8g = {
            AreaCameraId: e
        };
        var e = ConfigManager_1.ConfigManager.FurnitureConfig.GetAreaCameraConfig(e),
            t = Vector_1.Vector.Create(),
            o = (t.FromConfigVector(e.CameraLocation), e.CameraRotator),
            t = {
                Pos: t,
                Rot: Rotator_1.Rotator.Create(o.Y, o.Z, o.X),
                Fov: e.CameraFov
            },
            o = r ?? {
                FadeInTime: FurnitureDefine_1.FURNITURE_AREA_CAMERA_FADE_IN_TIME,
                FadeInExp: FurnitureDefine_1.FURNITURE_AREA_CAMERA_FADE_IN_EXP
            };
        this.t8g(t, o)
    }
    EnterSlotCamera(t, o) {
        this.J5g = 2, this.z6g = t;
        var a = ModelManager_1.ModelManager.FurnitureModel.MapId,
            i = t.SlotEntityId,
            a = ModelManager_1.ModelManager.FurnitureModel.GetSceneSlotEntitySlotComponentData(a, i);
        if (a) {
            i = t.SubSlotIndex, t = i === FurnitureDefine_1.FURNITURE_SCENE_SLOT_SUB_SLOT_INDEX;
            let r = a.FurnitureCamera;
            if (r) {
                t || (t = a.Slots[i]?.SlotCamera) && (r = t);
                var a = Vector_1.Vector.Create(),
                    i = (a.FromConfigVector(r.Pos), Rotator_1.Rotator.Create(r.Rot.Y ?? 0, r.Rot.Z ?? 0, r.Rot.X ??
                        0)),
                    t = {
                        Pos: a,
                        Rot: i,
                        Fov: r.Fov ?? FurnitureDefine_1.FURNITURE_SLOT_CAMERA_FOV
                    };
                let e = o;
                e || (a = r.FadeInTime, o = void 0 !== (i = r.FadeInCurve?.BlendExp), a = void 0 !== a ? a :
                    FurnitureDefine_1.FURNITURE_SLOT_CAMERA_FADE_IN_TIME, o = o ? i : FurnitureDefine_1
                    .FURNITURE_SLOT_CAMERA_FADE_IN_EXP, e = {
                        FadeInTime: a,
                        FadeInExp: o
                    }), this.t8g(t, e)
            }
        }
    }
    t8g(e, r) {
        this.z5g = e;
        var t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent;
        t && t.EnterFixSceneSubCamera(e.Pos, e.Rot, e.Fov, r.FadeInTime, 0, 1, void 0, 3, r.FadeInExp, 0, 0)
    }
    ExitFurnitureCamera() {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent
            .ExitFixSceneSubCamera()
    }
    GetCameraMode() {
        return this.J5g
    }
    GetCameraContext() {
        return this.z5g
    }
    GetSlotContext() {
        return this.z6g
    }
    GetAreaCameraContext() {
        return this.e8g
    }
}
exports.FurnitureCameraComponent = FurnitureCameraComponent;
//# sourceMappingURL=FurnitureCameraComponent.js.map
