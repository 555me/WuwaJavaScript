"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FirstPersonTurretController = void 0;
const ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    LevelGeneralContextDefine_1 = require("../../LevelGamePlay/LevelGeneralContextDefine"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    InstanceDungeonController_1 = require("../InstanceDungeon/InstanceDungeonController");
class FirstPersonTurretController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return !0
    }
    static OnTick(e) {}
    static Start(e) {
        this.sa0 = !0, this.nx?.Release(), this.nx = LevelGeneralContextDefine_1.GeneralLogicTreeContext.Create(
            e.BtType, e.TreeIncId, e.TreeConfigId, e.NodeId), this.aa0(), this.EFo()
    }
    static End() {
        this.sa0 = !1, this.la0(), this.nx?.Release(), this.nx = void 0, this.ua0()
    }
    static OnClear() {
        return this.End(), !0
    }
    static EFo() {
        UiManager_1.UiManager.IsViewOpen("FirstPersonTurretView") ? this.Hqe() : UiManager_1.UiManager
            .OpenViewWithLayer("FirstPersonTurretView", UiLayerType_1.ELayerType.Float, void 0, this.ca0),
            UiManager_1.UiManager.IsViewOpen("FirstPersonTurretCrosshairView") || UiManager_1.UiManager
            .OpenView("FirstPersonTurretCrosshairView"), ModelManager_1.ModelManager.BattleUiModel
            ?.ChildViewData?.HideBattleView(8, [5, 7, 8, 11, 17])
    }
    static ua0() {
        UiManager_1.UiManager.IsViewOpen("FirstPersonTurretView") && UiManager_1.UiManager.CloseView(
                "FirstPersonTurretView"), UiManager_1.UiManager.IsViewOpen("FirstPersonTurretCrosshairView") &&
            UiManager_1.UiManager.CloseView("FirstPersonTurretCrosshairView"), ModelManager_1.ModelManager
            .BattleUiModel?.ChildViewData?.ShowBattleView(8)
    }
    static Hqe() {
        var e = this.da0();
        e && (e.OnExitClicked = this.ma0)
    }
    static da0() {
        return UiManager_1.UiManager.GetViewByName("FirstPersonTurretView")
    }
    static aa0() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1
            .actionMappings.玩法放弃, this.bMe)
    }
    static la0() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1
            .actionMappings.玩法放弃, this.bMe)
    }
}
exports.FirstPersonTurretController = FirstPersonTurretController, (_a = FirstPersonTurretController)
    .sa0 = !1, FirstPersonTurretController.nx = void 0, FirstPersonTurretController.ca0 = e => {
        e && _a.sa0 ? _a.Hqe() : _a.ua0()
    }, FirstPersonTurretController.bMe = (e, r) => {
        _a.sa0 && 0 === r && e === InputMappingsDefine_1.actionMappings.玩法放弃 && _a.ma0()
    }, FirstPersonTurretController.ma0 = () => {
        InstanceDungeonController_1.InstanceDungeonController.OnClickInstanceDungeonExitButton(void 0, void 0, !0)
    };
//# sourceMappingURL=FirstPersonTurretController.js.map
