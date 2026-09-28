"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComboTimelineInputHandler = void 0;
const InputFilter_1 = require("../../../Input/InputFilter");
ComboTimelineDefine_1 = require("../ComboTimelineDefine");
class ComboTimelineInputHandler
{
    constructor(e, t)
    {
        this.qOi = e;
        this.lG = t;
        this.S$r = new InputFilter_1.InputFilter(ComboTimelineDefine_1.recordedInputActions, void 0, void 0, void 0)
    }
    GetPriority()
    {
        return ComboTimelineDefine_1.RECORDER_INPUT_PRIORITY
    }
    GetInputFilter()
    {
        return this.S$r
    }
    HandlePressEvent(e, t)
    {
        this.qOi(e)
    }
    HandleReleaseEvent(e, t)
    {
        this.lG(e)
    }
    HandleHoldEvent(e, t)
    {}
    HandleInputAxis(e, t)
    {}
    ClearInputAxis(e)
    {}
    ClearSingleAxisInput(e, t)
    {}
    PreProcessInput(e, t)
    {}
    PostProcessInput(e, t)
    {}
}
exports.ComboTimelineInputHandler = ComboTimelineInputHandler;
//# sourceMappingURL=ComboTimelineInputHandler.js.map
