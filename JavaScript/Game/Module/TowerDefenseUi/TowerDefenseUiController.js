"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TowerDefenseUiController = void 0;
const Stats_1 = require("../../../Core/Common/Stats"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    TowerDefenseHeadStateManager_1 = require("./HeadState/TowerDefenseHeadStateManager");
class TowerDefenseUiController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return this.HeadStateManager = new TowerDefenseHeadStateManager_1.TowerDefenseHeadStateManager, this
                .HeadStateManager.Init(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this
                    .nye), !0
        }
        static OnLeaveLevel() {
            return this.HeadStateManager && this.HeadStateManager.Clear(), !(this.IsEnable = !1)
        }
        static OnClear() {
            return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), this
                .HeadStateManager && (this.HeadStateManager.Clear(), this.HeadStateManager = void 0), !(this
                    .IsEnable = !1)
        }
        static OnTick(e) {
            this.IsEnable && (TowerDefenseUiController.gW.Start(), this.HeadStateManager?.Tick(e),
                TowerDefenseUiController.gW.Stop())
        }
    }(exports.TowerDefenseUiController = TowerDefenseUiController)
    .gW = Stats_1.Stat.Create("TowerDefenseUiController.OnTick"), TowerDefenseUiController.HeadStateManager = void 0,
    TowerDefenseUiController.IsEnable = !1, TowerDefenseUiController.nye = () => {
        TowerDefenseUiController.IsEnable = void 0 !== ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
            .CurSubController, TowerDefenseUiController.IsEnable && TowerDefenseUiController.HeadStateManager
            ?.OnWorldDone()
    };
//# sourceMappingURL=TowerDefenseUiController.js.map
