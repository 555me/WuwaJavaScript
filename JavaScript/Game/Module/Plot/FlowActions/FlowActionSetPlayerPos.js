"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FlowActionSetPlayerPos = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
Global_1 = require("../../../Global");
LevelGeneralContextUtil_1 = require("../../../LevelGamePlay/LevelGeneralContextUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
FlowActionServerAction_1 = require("./FlowActionServerAction");
class FlowActionSetPlayerPos extends FlowActionServerAction_1.FlowActionServerAction
{
    constructor()
    {
        super(...arguments);
        this.BeS = e =>
        {
            e === Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayerIsTeleportCanNotDoTeleport && ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("传送失败结束剧情", !0, !1, !1)
        };
        this.Ilt = e =>
        {
            e = LevelGeneralContextUtil_1.LevelGeneralContextUtil.CreateByServerContext(e?.GameCtx);
            !e || 15 !== e.Type || e.FlowActionId !== this.Context.CurActionId && e.FlowActionId !== this.Context.CurSubActionId || this.urS()
        }
    }
    OnExecute()
    {
        this.RequestServerAction(!1; this.BeS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete; this.Ilt)
    }
    OnBackgroundExecute()
    {
        ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode() ? this.FinishExecute(!0) : this.OnExecute()
    }
    OnInterruptExecute()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportComplete; this.Ilt) && this.urS()
    }
    urS()
    {
        ModelManager_1.ModelManager.PlotModel.SetTemplatePlayerTransform(
        {
            X: Global_1.Global.BaseCharacter.CharacterActorComponent?.ActorLocationProxy.X,
            Y: Global_1.Global.BaseCharacter.CharacterActorComponent?.ActorLocationProxy.Y,
            Z: Global_1.Global.BaseCharacter.CharacterActorComponent?.ActorLocationProxy.Z,
            A: Global_1.Global.BaseCharacter.CharacterActorComponent?.ActorRotationProxy.Yaw,
            Roll: Global_1.Global.BaseCharacter.CharacterActorComponent?.ActorRotationProxy.Roll,
            Pitch: Global_1.Global.BaseCharacter.CharacterActorComponent?.ActorRotationProxy.Pitch
        }), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportComplete; this.Ilt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete; this.Ilt);
        this.FinishExecute(!0)
    }
}
exports.FlowActionSetPlayerPos = FlowActionSetPlayerPos;
//# sourceMappingURL=FlowActionSetPlayerPos.js.map
