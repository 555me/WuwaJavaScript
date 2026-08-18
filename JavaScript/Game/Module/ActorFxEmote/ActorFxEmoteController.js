"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActorFxEmoteController = void 0;
const Log_1 = require("../../../Core/Common/Log");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
GameplayCueController_1 = require("../../NewWorld/Character/Common/Component/Abilities/GameplayCueSFX/Controller/GameplayCueController");
ActorFxEmoteModel_1 = require("./ActorFxEmoteModel");
class ActorFxEmoteController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.zpe), !0
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.zpe);
        this.StopAll(), !0
    }
    static Play(e, t, o, r, a, n)
    {
        var l, i, s, _;
        m = this.Fry(e);
        return m ? (l = o ?? ActorFxEmoteModel_1.DEFAULT_SOCKET_KEY; i = ModelManager_1.ModelManager.ActorFxEmoteModel.GetOrCreateEntityData(e); this.Nry(i, m, l); m.GetCueByCueId(t) && this.d0y(i, m, t); _ = m.GetCueByCueId(t); s = {
            RelativePositionOverride:
            {
                X: r.X,
                Y: r.Y,
                Z: r.Z
            },
            RelativeRotationOverride:
            {
                X: a.Pitch,
                Y: a.Yaw,
                Z: a.Roll
            },
            ScaleOverride:
            {
                X: n.X,
                Y: n.Y,
                Z: n.Z
            }
        }, o && (s.SocketNameOverride = o), (t = m.AddCue(t, s)) === GameplayCueController_1.INVALID_CUE_HANDLE || t === GameplayCueController_1.INSTANT_CUE_HANDLE ? GameplayCueController_1.INVALID_CUE_HANDLE : (_ && (s = m.GetCueByHandle(t)) && (_ = {
            SocketName: o,
            RelativePosition:
            {
                X: r.X,
                Y: r.Y,
                Z: r.Z
            },
            RelativeRotation:
            {
                X: a.Pitch,
                Y: a.Yaw,
                Z: a.Roll
            },
            Scale:
            {
                X: n.X,
                Y: n.Y,
                Z: n.Z
            }
        }, s.OnGameplayCueEffectOverride(_)), i.SocketHandles.set(l, t), t)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 105, "[ActorFxEmote] 播放失败：找不到 GameplayCue 组件", ["EntityId", e]), GameplayCueController_1.INVALID_CUE_HANDLE)
    }
    static StopSocket(e, t)
    {
        var o = ModelManager_1.ModelManager.ActorFxEmoteModel.GetEntityData(e);
        o && (e = this.Fry(e)) && this.Nry(o, e, t ?? ActorFxEmoteModel_1.DEFAULT_SOCKET_KEY)
    }
    static StopEntity(e)
    {
        var t = ModelManager_1.ModelManager.ActorFxEmoteModel.GetEntityData(e);
        if (t)
        {
            var o = this.Fry(e);
            if (o)
                for (const r of t.SocketHandles.values()) o.RemoveCueByHandle(r);
            t.SocketHandles.clear(), ModelManager_1.ModelManager.ActorFxEmoteModel.RemoveEntityData(e)
        }
    }
    static StopAll()
    {
        ModelManager_1.ModelManager.ActorFxEmoteModel.ForEachEntityData((e, t) =>
        {
            var o = this.Fry(e);
            if (o)
                for (const r of t.SocketHandles.values()) o.RemoveCueByHandle(r);
            t.SocketHandles.clear()
        })
    }
    static Nry(e, t, o)
    {
        var r = e.SocketHandles.get(o);
        void 0 !== r && r !== GameplayCueController_1.INVALID_CUE_HANDLE && t.RemoveCueByHandle(r), e.SocketHandles.delete(o)
    }
    static d0y(e, t, o)
    {
        for (var [r, a] of Array.from(e.SocketHandles.entries())) t.GetCueByHandle(a)?.CueConfig.Id === o && (t.RemoveCueByHandle(a), e.SocketHandles.delete(r))
    }
    static Fry(e)
    {
        return EntitySystem_1.EntitySystem.GetComponent(e, 243)
    }
}
exports.ActorFxEmoteController = ActorFxEmoteController, (_a = ActorFxEmoteController).zpe = (e, t) =>
{
    t && _a.StopEntity(t.Id)
};
//# sourceMappingURL=ActorFxEmoteController.js.map
