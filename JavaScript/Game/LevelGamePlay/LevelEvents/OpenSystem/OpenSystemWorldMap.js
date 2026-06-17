"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemWorldMap = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemWorldMap extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, r)
    {

        const o = new CustomPromise_1.CustomPromise;
        let s = !1;
        e = {

            MarkType: 0,
            MarkId: void 0,
            RegionalTerminalBarItemParams:
            {

                IsUnfold: e.MapConfig?.ExpandAreaTerminal
            }
        };
        return ControllerHolder_1.ControllerHolder.WorldMapController.OpenView(2, !1, e, (e, r) =>
        {

            s = e;
            o.SetResult()
        }), await o.Promise, s
    }
    GetViewName(e, r)
    {

        return "WorldMapView"
    }
}
exports.OpenSystemWorldMap = OpenSystemWorldMap;
//# sourceMappingURL=OpenSystemWorldMap.js.map
