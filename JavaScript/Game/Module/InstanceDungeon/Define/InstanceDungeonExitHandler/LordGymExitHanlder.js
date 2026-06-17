"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymExitHandler = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    LordGymDefine_1 = require("../../../LordGym/LordGymDefine"),
    InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class LordGymExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase {
    Checker() {
        return ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon()
    }
    HandleExit(e) {
        var r = this.TZ0(),
            r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(r);
        const n = this.MK0();
        r.IsEscViewTriggerCallBack = !1, r.FunctionMap.set(0, e?.CancelBack), r.FunctionMap.set(1, () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(n)
                .then(e => {
                    e && ControllerHolder_1.ControllerHolder.LordGymController
                        .ClearChallengeFailViewDelay()
                })
        }), r.FunctionMap.set(2, () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                .RestartInstanceDungeon()
                .then(e => {
                    e && ControllerHolder_1.ControllerHolder.LordGymController
                        .ClearChallengeFailViewDelay()
                })
                .finally(() => {
                    e?.CancelBack && e.CancelBack()
                })
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
    MK0() {
        var e = this.RZ0();
        if (void 0 !== e) {
            e = ControllerHolder_1.ControllerHolder.LordGymController.GetLordGymGuideEntranceId(e);
            if (0 < e) return e
        }
        return LordGymDefine_1.THIRD_ENTRANCE_ID
    }
    TZ0() {
        switch (this.RZ0()) {
            case 4:
                return 535;
            case 3:
                return 416;
            case 1:
            case 2:
                return 533;
            default:
                return 416
        }
    }
    RZ0() {
        var e = ModelManager_1.ModelManager.LordGymModel?.CurrentChallengeLordGymId ?? 0;
        return !(e <= 0) && (e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(e)) ? e.Version :
            void 0
    }
}
exports.LordGymExitHandler = LordGymExitHandler;
//# sourceMappingURL=LordGymExitHanlder.js.map
