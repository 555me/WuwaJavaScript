"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraUtil = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
photoModeAllowCharacterMoveSet = new Set([1, 2]);
class PhotoCameraUtil
{
    static IsModeAllowCharacterMove(e)
    {
        return void 0 !== e && photoModeAllowCharacterMoveSet.has(e)
    }
    static IsMoveBlocked()
    {
        var e = ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner;
        return void 0 !== e && 0 !== e.Current
    }
    static ReverseFovByRange(e, o, t)
    {
        return MathUtils_1.MathUtils.RangeClamp(e, o, t, t, o)
    }
}
exports.PhotoCameraUtil = PhotoCameraUtil;
//# sourceMappingURL=PhotoCameraUtil.js.map
