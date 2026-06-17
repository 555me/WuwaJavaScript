"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SlidingBlocksNode = void 0;
const IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class SlidingBlocksNode extends ChildQuestNodeBase_1.ChildQuestNodeBase
{

    constructor()
    {

        super(...arguments);
        this.Lo = void 0
    }
    get CorrelativeEntities()
    {}
    OnCreate(e)
    {

        return !!super.OnCreate(e) && (e = e.Condition).Type === IQuest_1.EChildQuest.FinishTetris && (this.Lo = e, !0)
    }
    OnNodeActive()
    {

        super.OnNodeActive(), ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(24, 3)
    }
    OnStart(e)
    {

        super.OnStart(e);
        this.iRC()
    }
    OnEnd(e)
    {

        ControllerHolder_1.ControllerHolder.SlidingBlocksController.OnGameEnd(e)
    }
    OnDestroy()
    {

        ControllerHolder_1.ControllerHolder.SlidingBlocksController.DestroyGameplay()
    }
    async iRC()
    {

        await ControllerHolder_1.ControllerHolder.SlidingBlocksController.StartGame(this.Lo; this.Context) || ControllerHolder_1.ControllerHolder.SlidingBlocksController.SendGameEnd(1)
    }
}
exports.SlidingBlocksNode = SlidingBlocksNode;
//# sourceMappingURL=SlidingBlocksNode.js.map
