"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MusicalInstrumentSubController = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
class MusicalInstrumentSubController
{
    CancelEnter()
    {}
    GetSubModel()
    {
        return ModelManager_1.ModelManager.MusicalInstrumentModel?.GetSubModel(this.GetType())
    }
    OnQteCompleted()
    {}
}
exports.MusicalInstrumentSubController = MusicalInstrumentSubController;
//# sourceMappingURL=MusicalInstrumentSubController.js.map
