"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameBudgetStreamingSourceMode = exports.GameBudgetPlotMode = exports.GameBudgetNormalMode = exports.GameBudgetModeBase = void 0;
const cpp_1 = require("cpp");
GameBudgetInterfaceController_1 = require("../../../Core/GameBudgetAllocator/GameBudgetInterfaceController");
Global_1 = require("../../Global");
ModelManager_1 = require("../../Manager/ModelManager");
class GameBudgetModeBase
{

    OnEnterMode()
    {}
    OnExitMode()
    {}
    AllowSwitchMode()
    {

        return !0
    }
    AllowSetCenterActor()
    {

        return !0
    }
    AllowSetCenterOffset()
    {

        return !0
    }
    AllowAddAssistantActor()
    {

        return !0
    }
}
class GameBudgetNormalMode extends(exports.GameBudgetModeBase = GameBudgetModeBase)
{

    get GameBudgetModeName()
    {

        return "EGameBudgetMode.Normal"
    }
    get Mode()
    {

        return 1
    }
    OnEnterMode()
    {

        GameBudgetInterfaceController_1.GameBudgetInterfaceController.SetCenterRole(Global_1.Global.BaseCharacter)
    }
}
exports.GameBudgetNormalMode = GameBudgetNormalMode;
class GameBudgetPlotMode extends GameBudgetModeBase
{

    get GameBudgetModeName()
    {

        return "EGameBudgetMode.Plot"
    }
    get Mode()
    {

        return 2
    }
    OnEnterMode()
    {

        GameBudgetInterfaceController_1.GameBudgetInterfaceController.SetCenterRole(Global_1.Global.BaseCharacter);
        var e = ModelManager_1.ModelManager.CameraModel?.SequenceCamera?.DisplayComponent?.CineCamera;
        e && (GameBudgetInterfaceController_1.GameBudgetInterfaceController.SequenceCamera = e, cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(e))
    }
    OnExitMode()
    {

        var e = GameBudgetInterfaceController_1.GameBudgetInterfaceController.SequenceCamera;
        e && (cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(e); GameBudgetInterfaceController_1.GameBudgetInterfaceController.SequenceCamera = void 0)
    }
}
exports.GameBudgetPlotMode = GameBudgetPlotMode;
class GameBudgetStreamingSourceMode extends GameBudgetModeBase
{

    get GameBudgetModeName()
    {

        return "EGameBudgetMode.StreamingSource"
    }
    get Mode()
    {

        return 3
    }
    OnEnterMode()
    {

        cpp_1.FKuroGameBudgetAllocatorInterface.SetDisableAssistantCenterActor(!0), GameBudgetInterfaceController_1.GameBudgetInterfaceController.SetCenterRole(ModelManager_1.ModelManager.GameModeModel?.StreamingSource)
    }
    OnExitMode()
    {

        cpp_1.FKuroGameBudgetAllocatorInterface.SetDisableAssistantCenterActor(!1)
    }
    AllowSwitchMode()
    {

        return !1
    }
    AllowSetCenterActor()
    {

        return !1
    }
    AllowSetCenterOffset()
    {

        return !1
    }
    AllowAddAssistantActor()
    {

        return !1
    }
}
exports.GameBudgetStreamingSourceMode = GameBudgetStreamingSourceMode;
//# sourceMappingURL=GameBudgetMode.js.map
