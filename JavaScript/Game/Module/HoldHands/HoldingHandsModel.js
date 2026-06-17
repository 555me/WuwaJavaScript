"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HoldingHandsModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
class HoldingHandsModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.Relations = new Map
    }
    OnInit()
    {

        return !0
    }
    OnClear()
    {

        return this.Relations.clear(), !0
    }
    SetRelation(e, t)
    {

        this.Relations.set(e, t)
    }
    DeleteRelation(e)
    {

        this.Relations.delete(e)
    }
    GetRelation(e)
    {

        return this.Relations.get(e)
    }
}
exports.HoldingHandsModel = HoldingHandsModel;
//# sourceMappingURL=HoldingHandsModel.js.map
