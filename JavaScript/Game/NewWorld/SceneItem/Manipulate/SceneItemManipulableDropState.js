"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemManipulableDropState = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    Global_1 = require("../../../Global"),
    LevelGamePlayController_1 = require("../../../LevelGamePlay/LevelGamePlayController"),
    SceneItemManipulableBaseState_1 = require("./SceneItemManipulableBaseState");
class SceneItemManipulableDropState extends SceneItemManipulableBaseState_1.SceneItemManipulableBaseState {
    constructor() {
        super(...arguments), this.HitCallbackFlag = !1, this.HitCallback = void 0, this.HitCallbackWrapper = (e,
            t) => {
            t !== Global_1.Global.BaseCharacter.CharacterActorComponent.Owner && (this.SceneItem
                .ForceMoving = !1, this.HitCallback) && !this.HitCallbackFlag && (this.HitCallback(e,
                t), this.HitCallbackFlag = !0)
        }
    }
    SetHitCallback(e) {
        this.HitCallback = e
    }
    SetEnterCallback(e) {
        this.EnterCallback = e
    }
    OnEnter() {
        this.SceneItem.ForceMoving = !0, this.SceneItem.TryEnableTick(!0), this.SceneItem.ActorComp.Owner
            .OnActorHit.Add(this.HitCallbackWrapper);
        var e = this.SceneItem.ActorComp.GetPrimitiveComponent(),
            t = this.SceneItem.Config.ThrowCfg.MotionConfig;
        t.Type === IComponent_1.EThrowMotion.FreeFall && (this.HQu(e, t), this.$Qu(e, t)), this.SceneItem
            .NeedRemoveControllerId = !0, LevelGamePlayController_1.LevelGamePlayController
            .ManipulatableBeCastOrDrop2Server(this.SceneItem.Entity.Id, Protocol_1.Aki.Protocol.Zw_
                .Proto_EControlStateLetGo), FNameUtil_1.FNameUtil.IsNothing(this.SceneItem.ManipulateBaseConfig
                .待机状态碰撞预设) || this.SceneItem.ActorComp.GetPrimitiveComponent()
            .SetCollisionProfileName(this.SceneItem.ManipulateBaseConfig.待机状态碰撞预设), this.EnterCallback && this
            .EnterCallback()
    }
    HQu(e, t) {
        t = t?.Velocity;
        t && e.SetPhysicsLinearVelocity(Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0)
            .ToUeVectorOld())
    }
    $Qu(e, t) {
        var t = t?.AngularVelocity;
        t && (t = Vector_1.Vector.Create(MathUtils_1.MathUtils.GetRandomRange(t.X?.Left ?? 0, t.X?.Right ?? 0),
            MathUtils_1.MathUtils.GetRandomRange(t.Y?.Left ?? 0, t.Y?.Right ?? 0), MathUtils_1.MathUtils
            .GetRandomRange(t.Z?.Left ?? 0, t.Z?.Right ?? 0)), e.SetPhysicsAngularVelocity(t
            .ToUeVectorOld()))
    }
    OnExit() {
        this.SceneItem.ForceMoving = !1, this.SceneItem.ActorComp.Owner.OnActorHit.Clear()
    }
}
exports.SceneItemManipulableDropState = SceneItemManipulableDropState;
//# sourceMappingURL=SceneItemManipulableDropState.js.map
