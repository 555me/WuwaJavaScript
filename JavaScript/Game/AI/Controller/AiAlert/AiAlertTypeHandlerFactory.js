"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiAlertTypeHandlerFactory = void 0;
const EavesdropAlertHandler_1 = require("./EavesdropAlertHandler");
LawlessZoneAlertHandler_1 = require("./LawlessZoneAlertHandler");
SneakAlertHandler_1 = require("./SneakAlertHandler");
StalkAlertHandler_1 = require("./StalkAlertHandler");
class AiAlertTypeHandlerFactory
{
    static Create(e, r)
    {
        switch (e)
        {
            case 1:
                return new SneakAlertHandler_1.SneakAlertHandler(r);
            case 2:
                return new StalkAlertHandler_1.StalkAlertHandler(r);
            case 3:
                return new EavesdropAlertHandler_1.EavesdropAlertHandler(r);
            case 4:
                return new LawlessZoneAlertHandler_1.LawlessZoneAlertHandler(r);
            default:
                return
        }
    }
}
exports.AiAlertTypeHandlerFactory = AiAlertTypeHandlerFactory;
//# sourceMappingURL=AiAlertTypeHandlerFactory.js.map
