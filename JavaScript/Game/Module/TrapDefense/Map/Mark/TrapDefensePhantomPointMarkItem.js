"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefensePhantomPointMarkItem = void 0;
const Vector_1 = require("../../../../../Core/Utils/Math/Vector");
ModelManager_1 = require("../../../../Manager/ModelManager");
TrapDefenseMarkItem_1 = require("./TrapDefenseMarkItem");
class TrapDefensePhantomPointMarkItem extends TrapDefenseMarkItem_1.TrapDefenseMarkItem
{

    constructor(e, t)
    {

        super(e, t);
        this.Ijc = [];
        this.Tjc = 0, [this.Tjc;
this.Ijc] = t ?? []
    }
    get PhantomPoint()
    {

        return this.Ijc[0] ?? Vector_1.Vector.ZeroVectorProxy
    }
    get PhantomRoutePoints()
    {

        return this.Ijc
    }
    get SplineId()
    {

        return this.Tjc
    }
    get MarkType()
    {

        return 2
    }
    OnInitialize()
    {

        this.EnableCachePosition = !0
    }
    get WorldPosition()
    {

        return this.PhantomPoint
    }
    IsActivated()
    {

        return ModelManager_1.ModelManager.TrapDefenseModel.GetCurrentBatchData().SplineList.includes(this.SplineId)
    }
}
exports.TrapDefensePhantomPointMarkItem = TrapDefensePhantomPointMarkItem;
//# sourceMappingURL=TrapDefensePhantomPointMarkItem.js.map
