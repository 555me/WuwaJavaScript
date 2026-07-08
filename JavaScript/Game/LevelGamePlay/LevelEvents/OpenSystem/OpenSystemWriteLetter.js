"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenSystemWriteLetter = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemWriteLetter extends OpenSystemBase_1.OpenSystemBase
{
    async ExecuteOpenView(e, t)
    {
        e = e?.WriteLetterConfig?.LetterId;
        return !!e && (t = 9 === t?.Type, ControllerHolder_1.ControllerHolder.WriteLetterController.OpenLetterBackupDisplayByConfig(e, t))
    }
    GetViewName(e, t)
    {
        return "LetterBackupDisplayView"
    }
}
exports.OpenSystemWriteLetter = OpenSystemWriteLetter;
//# sourceMappingURL=OpenSystemWriteLetter.js.map
