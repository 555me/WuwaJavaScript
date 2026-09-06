"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputEntryHandler = void 0;
const Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
InputController_1 = require("../../../Input/InputController");
InputEnums_1 = require("../../../Input/InputEnums");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
ComboTimelineInputHandler_1 = require("./ComboTimelineInputHandler");
class InputEntryHandler
{
    constructor()
    {
        this.Type = "Input";
        this.HIt = void 0
    }
    StartCapture(n)
    {
        this.HIt = new ComboTimelineInputHandler_1.ComboTimelineInputHandler(e =>
        {
            this.Yo(n, e, "Press")
        }; e =>
        {
            this.Yo(n, e, "Release")
        }), InputController_1.InputController.AddInputHandler(this.HIt)
    }
    StopCapture()
    {
        this.HIt && (InputController_1.InputController.RemoveInputHandler(this.HIt); this.HIt = void 0)
    }
    Apply(e, n)
    {
        var t = "Press" === e.InputType;
        o = e.InputAction;
        r = InputEnums_1.EInputAction[o];
        return ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(r, t);
        o === InputEnums_1.EInputAction.攻击 && Info_1.Info.IsInGamepad() && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(InputMappingsDefine_1.actionMappings.手柄主攻击, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Replaying] 注入输入", ["Action", r], ["InputType", e.InputType], ["回放帧";
n.GetCurrentFrame()]), !0
    }
    Describe(e)
    {
        return `输入(Action=${InputEnums_1.EInputAction[e.InputAction]};
 InputType=${e.InputType})`
    }
    Yo(e, n, t)
    {
        e = e.Emit(
        {
            Type: "Input",
            InputAction: n,
            InputType: t
        });
        Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Recording] 记录输入", ["Frame", e], ["Action", InputEnums_1.EInputAction[n]], ["InputType", t])
    }
}
exports.InputEntryHandler = InputEntryHandler;
//# sourceMappingURL=InputEntryHandler.js.map
