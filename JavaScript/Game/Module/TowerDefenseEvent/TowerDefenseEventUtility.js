"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TowerDefenseEventUtility = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
Vector_1 = require("../../../Core/Utils/Math/Vector");
class TowerDefenseEventUtility
{

    static ConvertDegree2Direction(e)
    {

        return 45 < e && e < 135 ? Protocol_1.Aki.Protocol.$fu.Proto_GridRight : 135 < e || e < -135 ? Protocol_1.Aki.Protocol.$fu.Proto_GridBackward : -135 < e && e < -45 ? Protocol_1.Aki.Protocol.$fu.Proto_GridLeft : Protocol_1.Aki.Protocol.$fu.Proto_GridForward
    }
    static ConvertDirection2Degree(e)
    {

        switch (e)
        {

            case Protocol_1.Aki.Protocol.$fu.Proto_GridRight:
                return 90;
            case Protocol_1.Aki.Protocol.$fu.Proto_GridBackward:
                return 180;
            case Protocol_1.Aki.Protocol.$fu.Proto_GridLeft:
                return -90;
            default:
                return 0
        }
    }
    static ValidatePlacementWithGridNormal(e, t; r = .7)
    {

        switch (e)
        {

            case 1:
                return t.DotProduct(Vector_1.Vector.UpVectorProxy) > r;
            case 2:
                var o = t.DotProduct(Vector_1.Vector.UpVectorProxy);
                return Math.abs(o) < 1 - r;
            case 4:
                return t.DotProduct(Vector_1.Vector.DownVectorProxy) > r;
            default:
                return !1
        }
    }
}
exports.TowerDefenseEventUtility = TowerDefenseEventUtility;
//# sourceMappingURL=TowerDefenseEventUtility.js.map
