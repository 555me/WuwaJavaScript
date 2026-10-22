"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOperationDispatcher = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
IInteractionOperation_1 = require("./IInteractionOperation");
ReplaceOperation_1 = require("./ReplaceOperation");
RevertOperation_1 = require("./RevertOperation");
RotateOperation_1 = require("./RotateOperation");
SellOperation_1 = require("./SellOperation");
class DangoBrawlOperationDispatcher
{
    constructor()
    {
        this.o7S = new Map;
        this.n7S = e =>
        {
            this.Execute(DangoBrawlDefine_1.EDangoBrawlOptionType.Rotate, e)
        };
        this.pUr(new RotateOperation_1.RotateOperation);
        this.pUr(new ReplaceOperation_1.ReplaceOperation);
        this.pUr(new SellOperation_1.SellOperation);
        this.pUr(new RevertOperation_1.RevertOperation)
    }
    pUr(e)
    {
        this.o7S.set(e.Type, e)
    }
    Get(e)
    {
        return this.o7S.get(e)
    }
    CanExecute(e; t = DangoBrawlDefine_1.DANGO_BRAWL_INVALID_ID)
    {
        return this.Get(e).CanExecute(new IInteractionOperation_1.OperationContext(t))
    }
    async Execute(e; t = DangoBrawlDefine_1.DANGO_BRAWL_INVALID_ID)
    {
        return this.Get(e).Execute(new IInteractionOperation_1.OperationContext(t))
    }
    Start()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRotateRequest; this.n7S)
    }
    Stop()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRotateRequest; this.n7S)
    }
}
exports.DangoBrawlOperationDispatcher = DangoBrawlOperationDispatcher;
//# sourceMappingURL=DangoBrawlOperationDispatcher.js.map
