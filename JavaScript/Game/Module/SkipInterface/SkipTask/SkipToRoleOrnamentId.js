"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkipToRoleOrnamentId = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
SkipTask_1 = require("./SkipTask");
class SkipToRoleOrnamentId extends SkipTask_1.SkipTask
{
    OnRun(e)
    {
        ControllerHolder_1.ControllerHolder.RoleController.OpenOrnamentPreviewView(e);
        this.Finish()
    }
}
exports.SkipToRoleOrnamentId = SkipToRoleOrnamentId;
//# sourceMappingURL=SkipToRoleOrnamentId.js.map
