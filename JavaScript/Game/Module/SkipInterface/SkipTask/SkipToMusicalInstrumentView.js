"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkipToMusicalInstrumentView = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
SkipTask_1 = require("./SkipTask");
class SkipToMusicalInstrumentView extends SkipTask_1.SkipTask
{
    OnRun(e)
    {
        this.Finish(), ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Enter(
        {
            Type: Number(e)
        })
    }
}
exports.SkipToMusicalInstrumentView = SkipToMusicalInstrumentView;
//# sourceMappingURL=SkipToMusicalInstrumentView.js.map
