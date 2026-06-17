"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ResetPlayerModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
class ResetPlayerModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.IsReseting = !1;
        this.CueHandleSet = new Set;
        this.DisableMoveEntityHandle = void 0
    }
}
exports.ResetPlayerModel = ResetPlayerModel;
//# sourceMappingURL=ResetPlayerModel.js.map
