"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Quat_1 = require("../../../../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon"),
    GlobalData_1 = require("../../../../../GlobalData");
class TsTraceBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
    Constructor() {}
    static SphereDetect(r, e, t, i, n = !0, a = !1) {
        TsTraceBlueprintFunctionLibrary.SphereElement || (TsTraceBlueprintFunctionLibrary.SphereElement = new UE
            .TraceSphereElement);
        var c = TsTraceBlueprintFunctionLibrary.SphereElement;
        return c.Radius = r, c.WorldContextObject = GlobalData_1.GlobalData.World, c.SetStartLocation(e.X, e.Y,
            e.Z), c.SetEndLocation(t.X, t.Y, t.Z), c.SetObjectTypesQuery(i), c.bIsSingle = n, a && (c
            .SetDrawDebugTrace(2), c.DrawTime = 1), TraceElementCommon_1.TraceElementCommon.SphereTrace(c,
            "SphereDetect")
    }
    static BoxDetect(r, e, t, i, n = !0, a = !1) {
        TsTraceBlueprintFunctionLibrary.BoxElement || (TsTraceBlueprintFunctionLibrary.BoxElement = new UE
            .TraceBoxElement);
        var c = TsTraceBlueprintFunctionLibrary.BoxElement,
            r = (c.WorldContextObject = GlobalData_1.GlobalData.World, c.SetBoxHalfSize(r.X, r.Y, r.Z), c
                .SetStartLocation(e.X, e.Y, e.Z), c.SetEndLocation(t.X, t.Y, t.Z),
                TsTraceBlueprintFunctionLibrary.LookVector.FromUeVector(t), TsTraceBlueprintFunctionLibrary
                .LookVector.X -= t.X, TsTraceBlueprintFunctionLibrary.LookVector.Y -= t.Y,
                TsTraceBlueprintFunctionLibrary.LookVector.Z -= t.Z, TsTraceBlueprintFunctionLibrary.LookVector
                .Normalize(), MathUtils_1.MathUtils.LookRotationUpFirst(TsTraceBlueprintFunctionLibrary
                    .LookVector, Vector_1.Vector.UpVectorProxy, TsTraceBlueprintFunctionLibrary.LookQuat),
                TsTraceBlueprintFunctionLibrary.LookQuat.Rotator());
        return c.SetBoxOrientation(r.Pitch, r.Yaw, r.Roll), c.SetObjectTypesQuery(i), c.bIsSingle = n, a && (c
            .SetDrawDebugTrace(2), c.DrawTime = 1), TraceElementCommon_1.TraceElementCommon.BoxTrace(c,
            "BoxDetect")
    }
}
TsTraceBlueprintFunctionLibrary.SphereElement = void 0, TsTraceBlueprintFunctionLibrary.BoxElement = void 0,
    TsTraceBlueprintFunctionLibrary.LookVector = Vector_1.Vector.Create(), TsTraceBlueprintFunctionLibrary.LookQuat =
    Quat_1.Quat.Create(), exports.default = TsTraceBlueprintFunctionLibrary;
//# sourceMappingURL=TsTraceBlueprintFunctionLibrary.js.map
