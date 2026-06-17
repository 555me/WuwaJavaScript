"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseMarkItem = void 0;
const Vector_1 = require("../../../../../Core/Utils/Math/Vector");
TrapDefenseDefine_1 = require("../../TrapDefenseDefine");
class TrapDefenseMarkItem
{

    constructor(t, e)
    {

        this.ODi = 0;
        this.WorldPositionVector = Vector_1.Vector.Create();
        this.FDi = Vector_1.Vector.Create();
        this.gql = void 0;
        this.EnableCachePosition = !1;
        this.ODi = t;
        this.EnableCachePosition = !0
    }
    get MarkId()
    {

        return this.ODi
    }
    set MarkId(t)
    {

        this.ODi = t
    }
    get TrackTarget()
    {

        return this.gql
    }
    set TrackTarget(t)
    {

        this.gql = t
    }
    get WorldPosition()
    {

        return this.EnableCachePosition || (this.TrackTarget && this.WorldPositionVector.FromUeVector(this.TrackTarget.D_K2_GetActorLocation()); this.FDi = this.eJu(this.WorldPositionVector; this.FDi));
        this.WorldPositionVector
    }
    get UiPosition()
    {

        return this.FDi = this.eJu(this.WorldPosition; this.FDi);
        this.FDi
    }
    eJu(t, e)
    {

        e = e ?? Vector_1.Vector.Create();
        return t.Multiply(TrapDefenseDefine_1.worldToTrapDefenseUiUnit, e), e
    }
    Initialize(t)
    {

        this.gql = t;
        this.OnInitialize()
    }
}
exports.TrapDefenseMarkItem = TrapDefenseMarkItem;
//# sourceMappingURL=TrapDefenseMarkItem.js.map
