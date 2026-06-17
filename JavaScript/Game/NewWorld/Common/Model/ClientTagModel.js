"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ClientTagModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase");
class ClientTagModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.AUd = void 0
    }
    OnInit()
    {

        return this.AUd = new Map, !0
    }
    OnClear()
    {

        return this.AUd?.clear(), !(this.AUd = void 0)
    }
    ClientAddTagToTarget(e, t)
    {

        this.AUd.has(e) || this.AUd.set(e, new Set);
        this.AUd.get(e).add(t)
    }
    ClearTargetTagAdded(e)
    {

        return this.AUd.delete(e)
    }
    ClientRemoveTagFromTarget(e, t)
    {

        return !!this.AUd.has(e) && this.AUd.get(e).delete(t)
    }
}
exports.ClientTagModel = ClientTagModel;
//# sourceMappingURL=ClientTagModel.js.map
