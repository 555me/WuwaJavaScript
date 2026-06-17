"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabCameraConfig = exports.DollGrabMachineItem = exports.DOLL_GRAB_MACHINE_CAMERA_REASON = exports.SHOWCASE_CAMERA_REASON = exports.BOUNDARY_TRIGGER_GROUP_REF_KEY = exports.CONVEYOR_BELT_MESH_BP_REF_KEY = exports.DISSOLVE_ACTOR_REF_KEY = exports.ENDLESS_SPAWN_POINT_REF_KEY = exports.ELEMENT_CONTAINER_REF_KEY = exports.CLAW_CHAIN_REF_KEY = exports.CLAW_ROOT_CTRL_KEY = exports.CONVEYOR_BELT_REF_KEY = exports.TELEPORT_TRIGGER_REF_KEY = exports.DOLL_ITEM_POOL_REF_KEY = exports.DROP_TRIGGER_REF_KEY = exports.CLAW_ANIM_SEQ_REF_KEY = exports.CLAW_REF_KEY = exports.DG_CONFIG_DA_PATH = exports.DollGrabMachineClawDirection = void 0;
const DollGrabItemsCsvById_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemsCsvById");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
class DollGrabMachineClawDirection
{
    constructor(t = 0; s = 0)
    {
        this.X = 0;
        this.Y = 0;
        this.X = t;
        this.Y = s
    }
    ClearObject()
    {
        return !0
    }
}
exports.DollGrabMachineClawDirection = DollGrabMachineClawDirection;
exports.DG_CONFIG_DA_PATH = "/Game/Aki/GamePlay/DollGrab/DA_DollGrabMachineGlobalConfig.DA_DollGrabMachineGlobalConfig";
exports.CLAW_REF_KEY = "Claw";
exports.CLAW_ANIM_SEQ_REF_KEY = "ClawAnimSeq";
exports.DROP_TRIGGER_REF_KEY = "DropTriggerBox";
exports.DOLL_ITEM_POOL_REF_KEY = "ItemsPool";
exports.TELEPORT_TRIGGER_REF_KEY = "RecycleGroup";
exports.CONVEYOR_BELT_REF_KEY = "ConveyBelt";
exports.CLAW_ROOT_CTRL_KEY = "ClawCtrl";
exports.CLAW_CHAIN_REF_KEY = "Chain";
exports.ELEMENT_CONTAINER_REF_KEY = "ElementContainer";
exports.ENDLESS_SPAWN_POINT_REF_KEY = "EndlessSpawnPoints";
exports.DISSOLVE_ACTOR_REF_KEY = "CenterDissolve";
exports.CONVEYOR_BELT_MESH_BP_REF_KEY = "ConveyBeltCtrl";
exports.BOUNDARY_TRIGGER_GROUP_REF_KEY = "BoundaryTriggerGroup";
exports.SHOWCASE_CAMERA_REASON = "ShowcaseFixCamera";
exports.DOLL_GRAB_MACHINE_CAMERA_REASON = "DollGrabMachineFixCamera";
class DollGrabMachineItem
{
    constructor(t, s, e, o)
    {
        this.ItemId = 0;
        this.CategoryId = 0;
        this.ItemActor = void 0;
        this.OriginLocation = Vector_1.Vector.Create();
        this.IsTouchGet = !1;
        this.AddTime = void 0;
        this.DropId = 0;
        this.EndlessScore = 0;
        this.ItemBpPath = "";
        this.IsEndlessStartItem = !1;
        this.ItemId = t;
        this.CategoryId = s;
        this.ItemActor = e, o && this.OriginLocation.DeepCopy(o);
        t = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(this.CategoryId);
        t && (this.IsTouchGet = t.IsTouchGet, 0 < t.AddTime && (this.AddTime = t.AddTime); this.EndlessScore = t.InfiniteModeScore; this.ItemBpPath = t.ItemBpPath + "_C"; this.DropId = t.DropId)
    }
}
exports.DollGrabMachineItem = DollGrabMachineItem;
class DollGrabCameraConfig
{
    constructor(t, s, e, o, r, i, a)
    {
        this.CameraLocation = Vector_1.Vector.Create();
        this.CameraRotation = Rotator_1.Rotator.Create();
        this.FadeInTime = 0;
        this.FadeOutTime = 0;
        this.IsDisableCollision = !1;
        this.IsDisableDither = !1;
        this.Fov = 0;
        this.CameraLocation.DeepCopy(t);
        this.CameraRotation.DeepCopy(s);
        this.FadeInTime = e;
        this.FadeOutTime = o;
        this.IsDisableCollision = r;
        this.IsDisableDither = i;
        this.Fov = a
    }
}
exports.DollGrabCameraConfig = DollGrabCameraConfig;
//# sourceMappingURL=DollGrabDefine.js.map
