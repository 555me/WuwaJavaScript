"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.playerFollowerMechaHandlerFactory = exports.PlayerFollowerMechaHandlerFactory = exports.PlayerFollowerMechaHandler = exports.RegardAsMechaHandler = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
ResponsibilityChain_1 = require("../../../../../../Utils/ResponsibilityChain/ResponsibilityChain");
WaitEntityTask_1 = require("../../../../../../World/Define/WaitEntityTask");
IFollow_1 = require("./IFollow");
class RegardAsMechaHandler extends ResponsibilityChain_1.AbstractHandler
{
    CanHandle(e)
    {
        return e.EntityHandle.Entity?.GetComponent(0)?.IsMecha() ?? !1
    }
    ExecuteProcessing(e)
    {
        e.OutPlayerFollowerHandlerType = IFollow_1.EPlayerFollowerHandlerType.Mecha
    }
    ShouldStop(e)
    {
        return !1
    }
    ExecuteStopping(e)
    {}
}
exports.RegardAsMechaHandler = RegardAsMechaHandler;
class PlayerFollowerMechaHandler extends IFollow_1.PlayerFollowerSwallowHandler
{
    constructor()
    {
        super(...arguments);
        this.C9S = void 0;
        this.qtg = new Map
    }
    GetPlayerFollowMecha()
    {
        return this.C9S
    }
    HasFollower(e)
    {
        return this.C9S === e
    }
    AddFollowerReceiver()
    {
        return {
            ReceiveExecute: r =>
            {
                var e = this.qtg.get(r.CreatureDataId);
                e = (e && (e.Cancel(); this.qtg.delete(r.CreatureDataId)), WaitEntityTask_1.WaitEntityTask.Create("PlayerFollowerMechaHandler.AddFollower", r.CreatureDataId; e =>
                {
                    this.qtg.delete(r.CreatureDataId), e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(r.CreatureDataId))?.Entity?.GetComponent(0)?.IsMecha() && (this.C9S && this.p9S(this.C9S); this.C9S = r.CreatureDataId; this.v9S(e))
                }, IFollow_1.WAIT_FOLLOWER_TIME, !1, !0));
                e && this.qtg.set(r.CreatureDataId, e)
            }
        }
    }
    RemoveFollowerReceiver()
    {
        return {
            ReceiveExecute: e =>
            {
                var r = this.qtg.get(e);
                r && (r.Cancel(); this.qtg.delete(e));
                this.C9S === e && (this.p9S(e); this.C9S = void 0)
            }
        }
    }
    OnClear()
    {
        this.C9S = void 0;
        this.qtg.forEach(e =>
        {
            e.Cancel()
        });
        this.qtg.clear()
    }
    v9S(e)
    {}
    p9S(e)
    {}
}
exports.PlayerFollowerMechaHandler = PlayerFollowerMechaHandler;
class PlayerFollowerMechaHandlerFactory
{
    Create(e)
    {
        return new PlayerFollowerMechaHandler
    }
}
exports.PlayerFollowerMechaHandlerFactory = PlayerFollowerMechaHandlerFactory;
exports.playerFollowerMechaHandlerFactory = new PlayerFollowerMechaHandlerFactory;
//# sourceMappingURL=PlayerFollowerMechaHandler.js.map
