"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const ControllerHolder_1 = require("../Manager/ControllerHolder");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateEnableSequenceCameraDither extends TsAnimNotifyStateBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, r)
    {
        var o = ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera?.PlayerComponent;
        return !!o && (o.SetDitherEffectEnable(0), !0)
    }
    K2_NotifyEnd(e, t)
    {
        var r = ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera?.PlayerComponent;
        return !!r && (r.SetDitherEffectDisable(0), !0)
    }
    GetNotifyName()
    {
        return "特写镜头开启角色虚化"
    }
}
exports.default = TsAnimNotifyStateEnableSequenceCameraDither;
//# sourceMappingURL=TsAnimNotifyStateEnableSequenceCameraDither.js.map
