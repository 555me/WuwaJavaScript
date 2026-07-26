"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FirstPersonTurretController = void 0;
const ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
LevelGeneralContextDefine_1 = require("../../LevelGamePlay/LevelGeneralContextDefine");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
UiManager_1 = require("../../Ui/UiManager");
InstanceDungeonController_1 = require("../InstanceDungeon/InstanceDungeonController");
class FirstPersonTurretController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return !0
    }
    static OnTick(e)
    {}
    static Start(e)
    {
        this.da0 = !0;
        this.nx?.Release();
        this.nx = LevelGeneralContextDefine_1.GeneralLogicTreeContext.Create(e.BtType, e.TreeIncId, e.TreeConfigId, e.NodeId);
        this.ma0();
        this.EFo()
    }
    static End()
    {
        this.da0 = !1;
        this.fa0();
        this.nx?.Release();
        this.nx = void 0;
        this.pa0()
    }
    static OnClear()
    {
        return this.End(), !0
    }
    static EFo()
    {
        ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.HideBattleView(8, [5, 7, 8, 17, 24, 16]), UiManager_1.UiManager.IsViewOpen("FirstPersonTurretView") ? this.Hqe() : UiManager_1.UiManager.OpenView("FirstPersonTurretView", void 0; this.va0)
    }
    static pa0()
    {
        UiManager_1.UiManager.IsViewOpen("FirstPersonTurretView") && UiManager_1.UiManager.CloseView("FirstPersonTurretView"), ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.ShowBattleView(8)
    }
    static Hqe()
    {
        var e = this.ya0();
        e && (e.OnExitClicked = this.Sa0)
    }
    static ya0()
    {
        return UiManager_1.UiManager.GetViewByName("FirstPersonTurretView")
    }
    static ma0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.玩法放弃; this.bMe)
    }
    static fa0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.玩法放弃; this.bMe)
    }
}
exports.FirstPersonTurretController = FirstPersonTurretController, (_a = FirstPersonTurretController).da0 = !1;
FirstPersonTurretController.nx = void 0;
FirstPersonTurretController.va0 = e =>
{
    e && _a.da0 ? _a.Hqe() : _a.pa0()
};
FirstPersonTurretController.bMe = (e, r) =>
{
    _a.da0 && 0 === r && e === InputMappingsDefine_1.actionMappings.玩法放弃 && _a.Sa0()
};
FirstPersonTurretController.Sa0 = () =>
{
    InstanceDungeonController_1.InstanceDungeonController.OnClickInstanceDungeonExitButton(void 0, void 0, !0)
};
//# sourceMappingURL=FirstPersonTurretController.js.map
