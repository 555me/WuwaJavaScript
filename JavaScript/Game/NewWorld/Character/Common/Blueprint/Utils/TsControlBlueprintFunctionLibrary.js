"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
Global_1 = require("../../../../../Global");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
tmpVector2D = new UE.Vector2D;
tmpVector = Vector_1.Vector.Create();
class TsControlBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
{

    Constructor()
    {}
    static GetMoveVectorCache(t)
    {

        var t = EntitySystem_1.EntitySystem.GetComponent(t, 69);
        if (t) return t = t.GetMoveVectorCache();
        tmpVector2D.X = t.X;
        tmpVector2D.Y = t.Y, tmpVector2D
    }
    static GetMoveDirectionCache(t)
    {

        var t = EntitySystem_1.EntitySystem.GetComponent(t, 69);
        if (t) return t = t.GetMoveDirectionCache();
        tmpVector2D.X = t.X;
        tmpVector2D.Y = t.Y, tmpVector2D
    }
    static GetWorldMoveDirectionCache(t)
    {

        var t = EntitySystem_1.EntitySystem.GetComponent(t, 69);
        if (t) return t = t.GetWorldMoveDirectionCache();
        tmpVector2D.X = t.X;
        tmpVector2D.Y = t.Y, tmpVector2D
    }
    static GetMoveVector(t)
    {

        t = EntitySystem_1.EntitySystem.GetComponent(t, 69);
        if (t) return t.GetMoveVector(tmpVector);
        tmpVector2D.X = tmpVector.X;
        tmpVector2D.Y = tmpVector.Y, tmpVector2D
    }
    static GetMoveDirection(t)
    {

        t = EntitySystem_1.EntitySystem.GetComponent(t, 69);
        if (t) return t.GetMoveDirection(tmpVector);
        tmpVector2D.X = tmpVector.X;
        tmpVector2D.Y = tmpVector.Y, tmpVector2D
    }
    static PlayKuroForceFeedback(t, e, r, o, c)
    {

        Info_1.Info.IsInGamepad() && Global_1.Global.CharacterController && ControllerHolder_1.ControllerHolder.GamepadController.PlayKuroForceFeedback(t, e, r, o, c)
    }
    static StopKuroForceFeedback(t, e)
    {

        Global_1.Global.CharacterController && Global_1.Global.CharacterController.StopKuroForceFeedback(t, e)
    }
    static BpInputReceiveEndPlay(t)
    {

        t = EntitySystem_1.EntitySystem.Get(t);
        !t || t.IsEnd || UE.KuroStaticLibrary.IsWorldTearingDown(Info_1.Info.World) || Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "Bp Input Destroy at Wrong Time.", ["Actor";
t.GetComponent(3)?.Actor?.GetName()])
    }
    static SetUseControllerRotationYaw(t, e)
    {

        t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        t && (t.UseControllerRotation = e)
    }
    static SetBpInputComponent(t, e)
    {

        var r = EntitySystem_1.EntitySystem.GetComponent(t, 69);
        t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        r && (r.SetBpInputComp(e), t?.Actor) && (e.OwnerActor = t.Actor)
    }
}
exports.default = TsControlBlueprintFunctionLibrary;
//# sourceMappingURL=TsControlBlueprintFunctionLibrary.js.map
