"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraUtil = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
PhotoRoleBodyByRoleIdAndMorph_1 = require("../../../../../Core/Define/ConfigQuery/PhotoRoleBodyByRoleIdAndMorph");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
photoModeAllowCharacterMoveSet = new Set([1, 2]);
photoCameraBodyTypeMap = new Map([["FemaleS", 1], ["FemaleM", 2], ["FemaleXL", 3], ["FemaleMS", 4], ["MaleS", 5], ["MaleM", 6], ["MaleXL", 7], ["FemaleZ", 8], ["FemaleZ2", 9], ["LittleFox", 10]]);
class PhotoCameraUtil
{
    static IsModeAllowCharacterMove(o)
    {
        return void 0 !== o && photoModeAllowCharacterMoveSet.has(o)
    }
    static IsMoveBlocked()
    {
        var o = ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner;
        return void 0 !== o && 0 !== o.Current
    }
    static IsInCursorMode()
    {
        var o = ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner;
        return void 0 !== o && 3 === o.Current
    }
    static IsCameraMoveBlockedByUi()
    {
        var o = ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner;
        return void 0 !== o && 0 !== o.Current && 3 !== o.Current
    }
    static ReverseFovByRange(o, e, r)
    {
        return MathUtils_1.MathUtils.RangeClamp(o, e, r, r, e)
    }
    static ToPhotoCameraBodyType(o)
    {
        var e;
        return o ? void 0 === (e = photoCameraBodyTypeMap.get(o)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照体型:配表体型字符串在EPhotoCameraBodyType中没有同名枚举,请先在蓝图枚举中补充", ["RoleBody", o]), 0) : e : 0
    }
    static GetBodyType(o, e)
    {
        var r;
        return 0 === e ? (r = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(o)) ? PhotoCameraUtil.ToPhotoCameraBodyType(r.RoleBody) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照体型:默认形态取不到角色配置", ["RoleId", o]), 0) : (r = PhotoRoleBodyByRoleIdAndMorph_1.configPhotoRoleBodyByRoleIdAndMorph.GetConfig(o, e)) ? PhotoCameraUtil.ToPhotoCameraBodyType(r.RoleBody) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照体型:非默认形态在拍照体型表中没有配置", ["RoleId", o], ["Morph", e]), 0)
    }
}
exports.PhotoCameraUtil = PhotoCameraUtil;
//# sourceMappingURL=PhotoCameraUtil.js.map
