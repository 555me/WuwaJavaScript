"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleTrialExitHandler = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class RoleTrialExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase {
    Checker() {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager
                .InstanceDungeonConfig.GetConfig(e))) || 40 !== e.InstSubType)
    }
    HandleExit(e) {
        var r = this.v_0() ? 512 : 352,
            r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(r);
        r.IsEscViewTriggerCallBack = !1, r.FunctionMap.set(0, e?.CancelBack), r.FunctionMap.set(1, () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                .RestartInstanceDungeon(), e?.CancelBack && e.CancelBack()
        }), r.FunctionMap.set(2, () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                .LeaveInstanceDungeonRequest(), e?.ConfirmBack && e?.ConfirmBack()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
    v_0() {
        for (const r of ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki
                .Protocol.uks.Proto_RoleTrialActivity))
            if (r && r.IsRoleInstanceOn()) {
                var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetTrialRoleListByTrialActivityId(r.Id);
                if (e && 0 < e.length) return !0
            } return !1
    }
}
exports.RoleTrialExitHandler = RoleTrialExitHandler;
//# sourceMappingURL=RoleTrialExitHandler.js.map
