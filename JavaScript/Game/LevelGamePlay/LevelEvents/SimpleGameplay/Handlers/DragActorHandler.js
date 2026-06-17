"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    IAction_1 = require("../../../../../UniverseEditor/Interface/IAction"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SimpleGameplayHandler_1 = require("../SimpleGameplayHandler"),
    SELF_ENTITY_PB_DATA_ID = -1e4;
class DragActorHandlerBase {
    GetTargetEntity(e, r) {
        if (r && 1 === r.Type) return e === SELF_ENTITY_PB_DATA_ID ? EntitySystem_1.EntitySystem.Get(r.EntityId) :
            ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)
            ?.Entity;
        Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 72,
            "DragActorHandlerBase.GetTargetEntity: context is not EntityContext")
    }
}
class DragActorOpenHandler extends DragActorHandlerBase {
    constructor() {
        super(...arguments), this.Type = "DragActor"
    }
    Open(e, r, t) {
        e = this.GetTargetEntity(e.TargetEntityId, t.Context);
        e?.Valid && (t.SetFinishSendSelfEvent(r.FinishSendSelfEvent), t.SetFailSendSelfEvent(r.FailSendSelfEvent), t
            .SetCreatureDataId(e.CheckGetComponent(0)
                .GetCreatureDataId()), r = e.CheckGetComponent(1)
            ?.ActorLocationProxy, ControllerHolder_1.ControllerHolder.SplineConstrainedDragController
            .EnableDragActorPlay({
                Type: IAction_1.EToggleDragActorPlayType.Enable,
                CameraConfig: {
                    FadeInTime: .5,
                    FadeOutTime: .5,
                    Fov: 60,
                    CenterPos: {
                        X: r?.X,
                        Y: r?.Y,
                        Z: r?.Z
                    },
                    CenterRot: {
                        X: 0,
                        Y: 0,
                        Z: 0
                    }
                }
            }))
    }
}
SimpleGameplayHandler_1.SimpleGameplayHandlerRegistry.RegisterOpen(new DragActorOpenHandler);
//# sourceMappingURL=DragActorHandler.js.map
