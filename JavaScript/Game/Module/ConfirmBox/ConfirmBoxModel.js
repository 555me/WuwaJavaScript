"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ConfirmBoxModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
class ConfirmBoxModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.NotShowAgainSet = new Set
    }
    OnClear()
    {
        return this.NotShowAgainSet.clear(), !0
    }
}
exports.ConfirmBoxModel = ConfirmBoxModel;
//# sourceMappingURL=ConfirmBoxModel.js.map
