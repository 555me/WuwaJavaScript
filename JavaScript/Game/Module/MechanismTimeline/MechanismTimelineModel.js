"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MechanismTimelineModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
MechanismEventCenter_1 = require("./MechanismEvent/MechanismEventCenter");
class MechanismTimelineModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.PNu = new WeakMap
    }
    OnInit()
    {

        var e = super.OnInit();
        return MechanismEventCenter_1.MechanismEventCenter.RegisterEvents(), e
    }
    OnClear()
    {

        return MechanismEventCenter_1.MechanismEventCenter.Clear(), super.OnClear()
    }
    RegisterSequenceContext(e, t)
    {

        e?.IsValid() && this.PNu.set(e, t)
    }
    UnRegisterSequenceContext(e)
    {

        e?.IsValid() && this.PNu.delete(e)
    }
    GetContextByPlayer(e)
    {

        return this.PNu.get(e)
    }
}
exports.MechanismTimelineModel = MechanismTimelineModel;
//# sourceMappingURL=MechanismTimelineModel.js.map
