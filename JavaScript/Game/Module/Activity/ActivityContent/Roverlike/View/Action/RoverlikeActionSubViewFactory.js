"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeActionSubViewFactory = void 0;
const Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
RoverlikeSubViewBlessingReinforcement_1 = require("./SubView/RoverlikeSubViewBlessingReinforcement");
RoverlikeSubViewBlessingSuitPreview_1 = require("./SubView/RoverlikeSubViewBlessingSuitPreview");
RoverlikeSubViewBlessingSuitSelect_1 = require("./SubView/RoverlikeSubViewBlessingSuitSelect");
RoverlikeSubViewEvent_1 = require("./SubView/RoverlikeSubViewEvent");
RoverlikeSubViewSelectBlessing_1 = require("./SubView/RoverlikeSubViewSelectBlessing");
RoverlikeSubViewSelectReinforcement_1 = require("./SubView/RoverlikeSubViewSelectReinforcement");
class RoverlikeActionSubViewFactory
{
    static ServerTypeToSubViewType(e)
    {
        switch (e)
        {
            case Protocol_1.Aki.Protocol.$_v.Proto_RoverRogueBlessSelect:
                return 3;
            case Protocol_1.Aki.Protocol.$_v.Proto_RoverRogueRoleEnhanceSelect:
                return 4;
            case Protocol_1.Aki.Protocol.$_v.Proto_RoverRogueBlessEnhanceSelect:
                return 6
        }
        return 0
    }
    static CreateSubView(e)
    {
        switch (e)
        {
            case 1:
                return new RoverlikeSubViewBlessingSuitPreview_1.RoverlikeSubViewBlessingSuitPreview;
            case 2:
                return new RoverlikeSubViewBlessingSuitSelect_1.RoverlikeSubViewBlessingSuitSelect;
            case 3:
                return new RoverlikeSubViewSelectBlessing_1.RoverlikeSubViewSelectBlessing;
            case 4:
                return new RoverlikeSubViewSelectReinforcement_1.RoverlikeSubViewSelectReinforcement;
            case 6:
                return new RoverlikeSubViewBlessingReinforcement_1.RoverlikeSubViewBlessingReinforcement;
            case 5:
                return new RoverlikeSubViewEvent_1.RoverlikeSubViewEvent;
            default:
                return
        }
    }
}
exports.RoverlikeActionSubViewFactory = RoverlikeActionSubViewFactory;
//# sourceMappingURL=RoverlikeActionSubViewFactory.js.map
