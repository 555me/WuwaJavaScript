"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TowerExitHandler = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class TowerExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase {
    Checker() {
        return ModelManager_1.ModelManager.TowerModel.CheckInTower()
    }
    HandleExit(e) {
        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(133);
        r.IsEscViewTriggerCallBack = !1, r.FunctionMap.set(1, () => {
            UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("TowerGuide"),
                ControllerHolder_1.ControllerHolder.TowerController.OpenTowerView(!0), e?.CancelBack &&
                e?.CancelBack()
        }), r.FunctionMap.set(2, () => {
            ModelManager_1.ModelManager.TowerModel.IsWaitTowerSettlement || (UiTimeDilation_1
                .UiTimeDilation.DeleteWaitSetTimeDilationTag("TowerGuide"), ControllerHolder_1
                .ControllerHolder.TowerController.ReChallengeTower(), e?.ConfirmBack && e
                .ConfirmBack())
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
}
exports.TowerExitHandler = TowerExitHandler;
//# sourceMappingURL=TowerExitHandler.js.map
