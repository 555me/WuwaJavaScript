"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraInputDistribute = void 0;
const Log_1 = require("../../../../Core/Common/Log");
PhotoCameraUtil_1 = require("../../../Camera/FightCameraController/SpecialGameplay/PhotoCamera/PhotoCameraUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
InputDistributeDefine_1 = require("../InputDistributeDefine");
InputDistributeSetup_1 = require("./InputDistributeSetup");
class PhotoCameraInputDistribute extends InputDistributeSetup_1.InputDistributeSetup
{
    OnRefresh()
    {
        var e;
        t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraSpecialGameplayController;
        return !!t?.CheckIsInSpecialGameplay(4) && (t = t.GetCurrentGameplay()?.CurrentMode; e = [InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag], PhotoCameraUtil_1.PhotoCameraUtil.IsModeAllowCharacterMove(t) && !PhotoCameraUtil_1.PhotoCameraUtil.IsMoveBlocked() && e.push(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.MoveInputTag), Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 10, "[InputDistribute]拍照相机输入分发", ["mode", t], ["tags", e]); this.SetInputDistributeTags(e), !0)
    }
}
exports.PhotoCameraInputDistribute = PhotoCameraInputDistribute;
//# sourceMappingURL=PhotoCameraInputDistribute.js.map
