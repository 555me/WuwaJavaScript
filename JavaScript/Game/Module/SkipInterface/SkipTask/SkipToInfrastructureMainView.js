"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkipToInfrastructureMainView = void 0;
const InfrastructureController_1 = require("../../Infrastructure/InfrastructureController");
SkipTask_1 = require("./SkipTask");
class SkipToInfrastructureMainView extends SkipTask_1.SkipTask
{

    OnRun()
    {

        InfrastructureController_1.InfrastructureController.OpenInfrastructureMainView();
        this.Finish()
    }
}
exports.SkipToInfrastructureMainView = SkipToInfrastructureMainView;
//# sourceMappingURL=SkipToInfrastructureMainView.js.map
