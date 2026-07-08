"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.StaticMonsterController = void 0;
const WuWaGoMonsterControllerBase_1 = require("./WuWaGoMonsterControllerBase");
class StaticMonsterController extends WuWaGoMonsterControllerBase_1.WuWaGoMonsterControllerBase
{
    constructor(e, t, o)
    {
        super(e, t, o)
    }
    async OnExecuteAction()
    {
        await this.TryAttackForward()
    }
}
exports.StaticMonsterController = StaticMonsterController;
//# sourceMappingURL=StaticMonsterController.js.map
