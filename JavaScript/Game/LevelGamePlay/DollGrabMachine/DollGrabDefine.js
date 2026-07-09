"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EndlessAudioStateInfo = exports.GMAEPLAY_MUSIC_EVENT_NAME = exports.ROOF_DISSOLVE_EVENT_NAME = exports.CLAW_MOVE_VERTICAL_EVENT_NAME = exports.CLAW_MOVE_HORIZONTAL_EVENT_NAME = exports.CONVEYOR_BELT_EVENT_NAME = exports.HELP_ID_ENDLESS_MODE = exports.GUIDE_GROUP_ID_ENDLESS_MODE = exports.BASE_ASPECT_RATIO = exports.DollGrabCameraConfig = exports.DollGrabMachineItem = exports.DOLL_GRAB_MACHINE_CAMERA_REASON = exports.SHOWCASE_CAMERA_REASON = exports.LIGHT_GROUP_ACTOR_REF_KEY = exports.ROOF_ACTOR_REF_KEY = exports.BOUNDARY_TRIGGER_GROUP_REF_KEY = exports.CONVEYOR_BELT_MESH_BP_REF_KEY = exports.DISSOLVE_ACTOR_REF_KEY = exports.ENDLESS_SPAWN_POINT_REF_KEY = exports.ELEMENT_CONTAINER_REF_KEY = exports.CLAW_CHAIN_REF_KEY = exports.CLAW_ROOT_CTRL_KEY = exports.CONVEYOR_BELT_REF_KEY = exports.TELEPORT_TRIGGER_REF_KEY = exports.DOLL_ITEM_POOL_REF_KEY = exports.DROP_TRIGGER_REF_KEY = exports.CLAW_ANIM_SEQ_REF_KEY = exports.CLAW_REF_KEY = exports.DG_CONFIG_DA_PATH = exports.DollDeliveryInfo = exports.DollMapInfo = exports.DollItemInfo = exports.DollGrabMachineClawDirection = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
DollGrabItemsCsvById_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemsCsvById");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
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
class DollItemInfo
{
    constructor()
    {
        this.DollShowCaseActor = void 0;
        this.DollIdleAnimPath = "";
        this.ShowedItemIds = new Set;
        this.ViewCameraInfo = void 0;
        this.MainItemId = 0;
        this.PartDollIdList = [];
        this.OriginalMaterialMap = new Map;
        this.BindingItemIdSet = new Set
    }
    IsCollectComplete()
    {
        return this.ShowedItemIds.size === this.PartDollIdList.length + 1
    }
    GetShowedItemCount()
    {
        return this.ShowedItemIds.size
    }
    GetTotalItemCount()
    {
        return this.PartDollIdList.length + 1
    }
    HasShowedItem(t)
    {
        return this.ShowedItemIds.has(t)
    }
    GetIndexByItemId(t)
    {
        return t === this.MainItemId ? 0 : 0 <= (t = this.PartDollIdList.indexOf(t)) ? t + 1 : -1
    }
}
exports.DollItemInfo = DollItemInfo;
class DollMapInfo
{
    constructor()
    {
        this.CollectItemIdSet = new Set;
        this.CurrentScore = 0
    }
}
exports.DollMapInfo = DollMapInfo;
class DollDeliveryInfo
{
    constructor(t, s, e, o)
    {
        this.ItemId = 0;
        this.LightIndex = 0;
        this.IsComplete = !1;
        this.IsLast = !1;
        this.ItemId = t;
        this.LightIndex = s;
        this.IsComplete = e;
        this.IsLast = o
    }
}
exports.DollDeliveryInfo = DollDeliveryInfo;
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
exports.ROOF_ACTOR_REF_KEY = "Roof";
exports.LIGHT_GROUP_ACTOR_REF_KEY = "Lights";
exports.SHOWCASE_CAMERA_REASON = "ShowcaseFixCamera";
exports.DOLL_GRAB_MACHINE_CAMERA_REASON = "DollGrabMachineFixCamera";
class DollGrabMachineItem
{
    constructor(t, s, e, o, r)
    {
        this.ItemId = 0;
        this.CategoryId = 0;
        this.ItemActor = void 0;
        this.OriginLocation = Vector_1.Vector.Create();
        this.OriginRotation = Rotator_1.Rotator.Create();
        this.IsTouchGet = !1;
        this.AddTime = void 0;
        this.DropId = 0;
        this.EndlessScore = 0;
        this.ItemBpPath = "";
        this.IsEndlessStartItem = !1;
        this.ItemId = t;
        this.CategoryId = s;
        this.ItemActor = e, o && this.OriginLocation.DeepCopy(o), r && this.OriginRotation.DeepCopy(r);
        t = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(this.CategoryId);
        t && (this.IsTouchGet = t.IsTouchGet, 0 < t.AddTime && (this.AddTime = t.AddTime); this.EndlessScore = t.InfiniteModeScore; this.ItemBpPath = t.ItemBpPath + "_C"; this.DropId = t.DropId)
    }
}
exports.DollGrabMachineItem = DollGrabMachineItem;
class DollGrabCameraConfig
{
    constructor(t, s, e, o, r, i, h)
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
        this.Fov = h
    }
}
exports.DollGrabCameraConfig = DollGrabCameraConfig;
exports.BASE_ASPECT_RATIO = 16 / 9;
exports.GUIDE_GROUP_ID_ENDLESS_MODE = 34303;
exports.HELP_ID_ENDLESS_MODE = 671;
exports.CONVEYOR_BELT_EVENT_NAME = "play_nteract_crane_game_conveyor_belt_loop";
exports.CLAW_MOVE_HORIZONTAL_EVENT_NAME = "play_nteract_crane_game_crane_move";
exports.CLAW_MOVE_VERTICAL_EVENT_NAME = "play_nteract_crane_game_crane_up_down";
exports.ROOF_DISSOLVE_EVENT_NAME = "play_interact_crane_game_roof_melting";
exports.GMAEPLAY_MUSIC_EVENT_NAME = "ui_music_3_5_wawaji";
class EndlessAudioStateInfo
{
    constructor(t, s)
    {
        this.Duration = 0;
        this.AudioState = void 0;
        this.AudioTimerHandle = void 0;
        this.Duration = t;
        this.AudioState = s
    }
    StartAudio()
    {
        this.Duration ? this.AudioTimerHandle = TimerSystem_1.TimerSystem.Delay(() =>
        {
            AudioSystem_1.AudioSystem.SetState(this.AudioState.Group; this.AudioState.State);
            this.AudioTimerHandle = void 0
        }, 1e3 * this.Duration) : AudioSystem_1.AudioSystem.SetState(this.AudioState.Group; this.AudioState.State)
    }
    StopAudio()
    {
        this.AudioTimerHandle && (TimerSystem_1.TimerSystem.Remove(this.AudioTimerHandle); this.AudioTimerHandle = void 0)
    }
    PauseAudio()
    {
        this.AudioTimerHandle && TimerSystem_1.TimerSystem.Pause(this.AudioTimerHandle)
    }
    ResumeAudio()
    {
        this.AudioTimerHandle && TimerSystem_1.TimerSystem.Resume(this.AudioTimerHandle)
    }
}
exports.EndlessAudioStateInfo = EndlessAudioStateInfo;
//# sourceMappingURL=DollGrabDefine.js.map
