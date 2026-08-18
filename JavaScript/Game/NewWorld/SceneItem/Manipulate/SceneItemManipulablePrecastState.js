"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemManipulablePrecastState = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
Global_1 = require("../../../Global");
ConfigManager_1 = require("../../../Manager/ConfigManager");
SceneItemManipulableBaseState_1 = require("./SceneItemManipulableBaseState");
class SceneItemManipulablePrecastState extends SceneItemManipulableBaseState_1.SceneItemManipulableBaseState
{
    constructor()
    {
        super(...arguments);
        this.fgt = 0;
        this.Tsr = "";
        this.Lsr = void 0;
        this.Dsr = Vector_1.Vector.Create();
        this.Psv = void 0
    }
    SetDirection(t)
    {
        this.fgt = t
    }
    OnEnter()
    {
        this.Timer = 0;
        this.Tsr = ConfigManager_1.ConfigManager.ManipulateConfig.ManipulatePrecastLines[this.fgt];
        this.Psv = Vector_1.Vector.Create(this.SceneItem.ActorComp.ActorLocationProxy)
    }
    OnTick(t)
    {
        this.Timer += 1e3 * t;
        var t = ConfigManager_1.ConfigManager.ManipulateConfig.GetPrecastLineValue(this.Tsr; this.Timer / ConfigManager_1.ConfigManager.ManipulateConfig.PrecastTime);
        e = Vector_1.Vector.Create();
        i = Vector_1.Vector.Create();
        r = this.ari();
        return this.Rsr();
        this.Lsr.Multiply(t.X, e);
        this.Dsr.Multiply(t.Z, i), i.AdditionEqual(e), i.AdditionEqual(r);
        this.SceneItem.ActorComp.SetActorLocation(i.ToUeVector()), !0
    }
    ari()
    {
        var t = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorTransform;
        e = this.SceneItem.UsingAssistantHoldOffset ? this.SceneItem.ConfigAssistantHoldOffset : this.SceneItem.ConfigHoldOffset;
        t = t.TransformPositionNoScale(e);
        e = Vector_1.Vector.Create(t);
        if (this.Psv)
        {
            var i, r;
            t = MathUtils_1.MathUtils.Clamp(this.Timer / ConfigManager_1.ConfigManager.ManipulateConfig.PrecastTime, 0, 1);
            if (t < 1) return r = Vector_1.Vector.Create(), e.Subtraction(this.Psv, r);
            i = Vector_1.Vector.Create(), r.Multiply(t, i), (r = Vector_1.Vector.Create(this.Psv)).AdditionEqual(i), r
        }
        return e
    }
    Rsr()
    {
        var t = Vector_1.Vector.Create();
        e = (this.Lsr = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorForwardProxy, Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorUpProxy);
        this.Lsr.CrossProduct(e, t), t.CrossProduct(this.Lsr; this.Dsr);
        this.Dsr.Normalize()
    }
}
exports.SceneItemManipulablePrecastState = SceneItemManipulablePrecastState;
//# sourceMappingURL=SceneItemManipulablePrecastState.js.map
