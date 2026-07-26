"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
Global_1 = require("../Global");
ControllerHolder_1 = require("../Manager/ControllerHolder");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateCameraStateChange extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.是否为单客户端 = !1;
        this.是否跟随 = !1;
        this.切人时恢复跟随 = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, r)
    {
        e = e.GetOwner();
        return (!this.是否为单客户端 || e instanceof TsBaseCharacter_1.default && Global_1.Global.BaseCharacter === e) && (ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.IsFollowing = this.是否跟随; ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.RestoreFollowingOnChangeRole = this.切人时恢复跟随, !0)
    }
    K2_NotifyEnd(e, t)
    {
        e = e.GetOwner();
        return (!this.是否为单客户端 || e instanceof TsBaseCharacter_1.default && Global_1.Global.BaseCharacter === e) && (ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.IsFollowing = !0)
    }
    GetNotifyName()
    {
        return "相机是否跟随角色移动"
    }
}
exports.default = TsAnimNotifyStateCameraStateChange;
//# sourceMappingURL=TsAnimNotifyStateCameraStateChange.js.map
