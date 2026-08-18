"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiCameraTargetTypeUiSceneActor = void 0;
const UE = require("ue");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
GlobalData_1 = require("../../../GlobalData");
UiCameraTargetTypeBase_1 = require("./UiCameraTargetTypeBase");
class UiCameraTargetTypeUiSceneActor extends UiCameraTargetTypeBase_1.UiCameraTargetTypeBase
{
    GetTargetActor(e)
    {
        var a = UE.KuroUiSceneSystem.GetKuroUiSceneSystem(GlobalData_1.GlobalData.World.GetWorld()).GetAllUiSceneLoadingState();
        if (3 === a) return UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(e.TargetActorTag), 1)
    }
    GetTargetBodyKey()
    {}
    GetTargetSkeletalMesh()
    {}
}
exports.UiCameraTargetTypeUiSceneActor = UiCameraTargetTypeUiSceneActor;
//# sourceMappingURL=UiCameraTargetTypeUiSceneActor.js.map
