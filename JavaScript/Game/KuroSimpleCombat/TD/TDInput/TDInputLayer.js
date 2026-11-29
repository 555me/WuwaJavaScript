"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseInputLayer = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
InputEnums_1 = require("../../../Input/InputEnums");
InputLayer_1 = require("../../../Input/InputLayer");
KscEnv_1 = require("../../KscEnv");
KscLog_1 = require("../../KscLog");
TDPlayerController_1 = require("../TDPlayer/TDPlayerController");
class TowerDefenseInputLayer extends InputLayer_1.InputLayer
{
    constructor()
    {
        super(...arguments);
        this.qsd = !1
    }
    GetLayerType()
    {
        return 9
    }
    HandlePress(e, n)
    {
        switch (KscLog_1.KscLog.Debug("Input", 85, KscEnv_1.KscEnv.KscWorld, "塔防输入层按下", ["action", e], ["action name", InputEnums_1.EInputAction[e]], ["time", n]), e)
        {
            case InputEnums_1.EInputAction.攻击:
                return this.tWu(0, n);
                TowerDefenseInputLayer.GetSwallowCommand();
            case InputEnums_1.EInputAction.跳跃:
                return new UE.SInputCommand(2, 1, void 0);
            case InputEnums_1.EInputAction.闪避:
                return new UE.SInputCommand(4, 1, void 0);
            case InputEnums_1.EInputAction.幻象1:
                return this.Gsd();
                TowerDefenseInputLayer.GetSwallowCommand();
            case InputEnums_1.EInputAction.走跑切换:
                return
        }
        return TowerDefenseInputLayer.GetSwallowCommand()
    }
    HandleRelease(e, n)
    {
        switch (KscLog_1.KscLog.Debug("Input", 85, KscEnv_1.KscEnv.KscWorld, "塔防输入层抬起", ["action", e], ["action name", InputEnums_1.EInputAction[e]], ["time", n]), e)
        {
            case InputEnums_1.EInputAction.攻击:
                return this.tWu(1, n);
                TowerDefenseInputLayer.GetSwallowCommand();
            case InputEnums_1.EInputAction.幻象1:
                return this.cid();
                TowerDefenseInputLayer.GetSwallowCommand()
        }
        return TowerDefenseInputLayer.GetSwallowCommand()
    }
    HandleHold(e, n)
    {
        switch (KscLog_1.KscLog.Debug("Input", 85, KscEnv_1.KscEnv.KscWorld, "塔防输入层长按", ["action", e], ["action name", InputEnums_1.EInputAction[e]], ["time", n]), e)
        {
            case InputEnums_1.EInputAction.攻击:
                return this.tWu(2, n);
                TowerDefenseInputLayer.GetSwallowCommand();
            case InputEnums_1.EInputAction.幻象1:
                return this.Fsd();
                TowerDefenseInputLayer.GetSwallowCommand()
        }
        return TowerDefenseInputLayer.GetSwallowCommand()
    }
    tWu(e, n)
    {
        TDPlayerController_1.TowerDefensePlayerController.HandleTowerDefenseCommit(e, n)
    }
    cid()
    {
        this.qsd || TDPlayerController_1.TowerDefensePlayerController.HandleUseItem();
        this.qsd = !1
    }
    Gsd()
    {
        this.qsd = !1
    }
    Fsd()
    {
        Info_1.Info.IsInTouch() && (this.qsd = !0)
    }
}
exports.TowerDefenseInputLayer = TowerDefenseInputLayer;
//# sourceMappingURL=TDInputLayer.js.map
