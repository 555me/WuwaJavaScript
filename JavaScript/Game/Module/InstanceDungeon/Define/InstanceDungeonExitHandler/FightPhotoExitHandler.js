"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoExitHandler = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class FightPhotoExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase {
    Checker() {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager
                .InstanceDungeonConfig.GetConfig(e))) || 42 !== e.InstSubType)
    }
    HandleExit(e) {
        var r = ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.GetActivityData()
            .GetCurrentLevelData()
            .IsFinished ? 395 : 394,
            r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(r);
        r.IsEscViewTriggerCallBack = !1, r.FunctionMap.set(0, e?.CancelBack), r.FunctionMap.set(1, e
            ?.CancelBack), r.FunctionMap.set(2, () => {
            ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController
                .LeaveInstanceDungeon(), e?.ConfirmBack && e?.ConfirmBack()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
}
exports.FightPhotoExitHandler = FightPhotoExitHandler;
//# sourceMappingURL=FightPhotoExitHandler.js.map
