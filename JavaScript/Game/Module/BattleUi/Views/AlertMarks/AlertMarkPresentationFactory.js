"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlertMarkPresentationFactory = void 0;
const EavesdropAlertMarkPresentation_1 = require("./EavesdropAlertMarkPresentation");
LawlessZoneAlertMarkPresentation_1 = require("./LawlessZoneAlertMarkPresentation");
SneakAlertMarkPresentation_1 = require("./SneakAlertMarkPresentation");
StalkAlertMarkPresentation_1 = require("./StalkAlertMarkPresentation");
class AlertMarkPresentationFactory
{
    static CreateAll(e)
    {
        return [new SneakAlertMarkPresentation_1.SneakAlertMarkPresentation(e), new StalkAlertMarkPresentation_1.StalkAlertMarkPresentation(e), new EavesdropAlertMarkPresentation_1.EavesdropAlertMarkPresentation(e), new LawlessZoneAlertMarkPresentation_1.LawlessZoneAlertMarkPresentation(e)]
    }
}
exports.AlertMarkPresentationFactory = AlertMarkPresentationFactory;
//# sourceMappingURL=AlertMarkPresentationFactory.js.map
