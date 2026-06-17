"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MovementLockController = void 0;
const ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    UeMovementTickManageComponent_1 = require("../../NewWorld/Common/Component/UeMovementTickManageComponent"),
    GameBudgetController_1 = require("../GameBudget/GameBudgetController");
class MovementLockController extends ControllerBase_1.ControllerBase {
        static OnLeaveLevel() {
            return 0 !== this.LockMode && this.Unlock(), !0
        }
        static Lock(e) {
            0 !== this.LockMode && this.Unlock(), 1 === e ? UeMovementTickManageComponent_1.UeMovementTickController
                .SetTickManageMode(0) : 2 === e && (UeMovementTickManageComponent_1.UeMovementTickController
                    .SetTickManageMode(2), GameBudgetController_1.GameBudgetController.OpenStreamingSourceMode()),
                this.LockMode = e
        }
        static Unlock() {
            0 !== this.LockMode && (2 === this.LockMode && GameBudgetController_1.GameBudgetController
                .CloseStreamingSourceMode(), UeMovementTickManageComponent_1.UeMovementTickController
                .SetTickManageMode(1), this.LockMode = 0)
        }
    }(exports.MovementLockController = MovementLockController)
    .LockMode = 0;
//# sourceMappingURL=MovementLockController.js.map
