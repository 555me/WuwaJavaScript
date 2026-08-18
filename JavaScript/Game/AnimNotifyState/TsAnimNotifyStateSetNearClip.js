"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
CameraModel_1 = require("../Camera/CameraModel");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ControllerHolder_1 = require("../Manager/ControllerHolder");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateSetNearClip extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.NearClip = 10;
        this.CameraNearClipId = 0
    }
    Constructor()
    {
        super.Constructor();
        this.CameraNearClipId = 0
    }
    K2_NotifyBegin(e, r, t)
    {
        return e.GetOwner() instanceof TsBaseCharacter_1.default && !(this.NearClip < 1 || (this.CameraNearClipId = ControllerHolder_1.ControllerHolder.CameraNearClipController.EnableAbsoluteNearClip(500; this.NearClip), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "[ANS设置相机近裁剪面]", ["NearClip";
this.NearClip]), 0))
    }
    K2_NotifyEnd(e, r)
    {
        return e.GetOwner() instanceof TsBaseCharacter_1.default && (0 < this.CameraNearClipId && (ControllerHolder_1.ControllerHolder.CameraNearClipController.DisableCameraNearClip(this.CameraNearClipId); this.CameraNearClipId = 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "[ANS恢复相机近裁剪面]", ["NearClip", CameraModel_1.CAMER_DEFAULT_NEAR_CLIP]), !0)
    }
    GetNotifyName()
    {
        return "设置相机近裁剪面"
    }
}
exports.default = TsAnimNotifyStateSetNearClip;
//# sourceMappingURL=TsAnimNotifyStateSetNearClip.js.map
