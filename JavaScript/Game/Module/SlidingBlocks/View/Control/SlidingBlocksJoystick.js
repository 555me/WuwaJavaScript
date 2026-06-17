"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SlidingBlocksJoystick = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Joystick_1 = require("../../../BattleUi/Views/Joystick");
class SlidingBlocksJoystick extends Joystick_1.Joystick
{

    SetVisible(e, i)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 18, "Override SetVisible");
        this.JoystickVisible = i
    }
    UpdateJoystickVisible()
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 18, "Override UpdateJoystickVisible")
    }
}
exports.SlidingBlocksJoystick = SlidingBlocksJoystick;
//# sourceMappingURL=SlidingBlocksJoystick.js.map
