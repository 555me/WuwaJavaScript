"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ColorUtils_1 = require("../../../Utils/ColorUtils");
GravityUtils_1 = require("../../../Utils/GravityUtils");
AiLibrary_1 = require("../../Common/AiLibrary");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
CHECK_DIRECTION_ANGLE = 40;
checkDirectionList = [0, 1, -1, 2, -2, 3, -3, 4, -4];
PROFILE_KEY = "TsTaskFindPlayerAroundPoint";
class TsTaskFindPlayerAroundPoint extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.FallbackSearchRadius = 0;
        this.MaxHeightDiff = 0;
        this.ObstacleHeight = 0;
        this.FloorDetectRange = 0;
        this.CheckHeightDiff = !1;
        this.StandPointKey = "";
        this.DebugDraw = !0;
        this.IsInitTsVariables = !1;
        this.TsFallbackSearchRadius = 0;
        this.TsMaxHeightDiff = 0;
        this.TsObstacleHeight = 0;
        this.TsFloorDetectRange = 0;
        this.TsCheckHeightDiff = !1;
        this.TsDebugDraw = !1;
        this.TsStandPointKey = "";
        this.TransformCache = Transform_1.Transform.Create();
        this.Candidate = Vector_1.Vector.Create();
        this.Offset = Vector_1.Vector.Create();
        this.RotatedOffset = Vector_1.Vector.Create();
        this.TargetPos = Vector_1.Vector.Create();
        this.Element = void 0;
        this.FloorHit = Vector_1.Vector.Create();
        this.TmpStart = Vector_1.Vector.Create();
        this.TmpEnd = Vector_1.Vector.Create()
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsFallbackSearchRadius = 0;
        this.TsMaxHeightDiff = 0;
        this.TsObstacleHeight = 0;
        this.TsFloorDetectRange = 0;
        this.TsCheckHeightDiff = !1;
        this.TsDebugDraw = !1;
        this.TsStandPointKey = "";
        this.TransformCache = Transform_1.Transform.Create();
        this.Candidate = Vector_1.Vector.Create();
        this.Offset = Vector_1.Vector.Create();
        this.RotatedOffset = Vector_1.Vector.Create();
        this.TargetPos = Vector_1.Vector.Create();
        this.Element = void 0;
        this.FloorHit = Vector_1.Vector.Create();
        this.TmpStart = Vector_1.Vector.Create();
        this.TmpEnd = Vector_1.Vector.Create()
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsFallbackSearchRadius = this.FallbackSearchRadius; this.TsMaxHeightDiff = this.MaxHeightDiff; this.TsObstacleHeight = this.ObstacleHeight; this.TsFloorDetectRange = this.FloorDetectRange; this.TsCheckHeightDiff = this.CheckHeightDiff; this.TsStandPointKey = this.StandPointKey; this.TsDebugDraw = this.DebugDraw; this.Element = UE.NewObject(UE.TraceSphereElement.StaticClass()))
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        t = t.AiController;
        if (t)
        {
            var s = t.CharActorComp;
            r = t.CharAiDesignComp.Entity.Id;
            h = Global_1.Global.BaseCharacter?.CharacterActorComponent;
            if (h)
            {
                t = h.FloorLocation;
                if (t)
                {
                    var e = t.Z;
                    o = this.Element;
                    a = (AiLibrary_1.AiLibrary.SetupStandPointTraceElement(o, s, s.ScaledRadius; this.TsDebugDraw); this.Offset.Set(-this.TsFallbackSearchRadius, 0, 0), h.ActorGravityDirectProxy);
                    this.TransformCache.FromUeTransform(h.ActorTransform);
                    for (const _ of checkDirectionList)
                    {
                        var l = CHECK_DIRECTION_ANGLE * _;
                        if (this.Offset.RotateAngleAxis(l, a; this.RotatedOffset); this.TransformCache.TransformPosition(this.RotatedOffset; this.Candidate), GravityUtils_1.GravityUtils.AddZnInGravityForActor(h; this.Candidate, -h.ScaledHalfHeight); this.TsDebugDraw && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.Candidate.ToUeVector(), 25, 10, ColorUtils_1.ColorUtils.LinearGreen, 12), AiLibrary_1.AiLibrary.TryValidateStandPoint(s, o; this.Candidate; this.TargetPos, e; this.TsFloorDetectRange; this.TsObstacleHeight; this.TsMaxHeightDiff; this.TsCheckHeightDiff; this.TsDebugDraw, PROFILE_KEY; this.FloorHit; this.TmpStart; this.TmpEnd)) return this.TsStandPointKey && ControllerHolder_1.ControllerHolder.BlackboardController.SetVectorValueByEntity(r; this.TsStandPointKey; this.TargetPos.X; this.TargetPos.Y; this.TargetPos.Z), void this.Finish(!0)
                    }
                }
            }
            this.Finish(!1)
        }
        else this.FinishExecute(!1)
    }
}
exports.default = TsTaskFindPlayerAroundPoint;
//# sourceMappingURL=TsTaskFindPlayerAroundPoint.js.map
