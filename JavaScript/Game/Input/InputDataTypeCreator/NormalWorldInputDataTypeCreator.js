"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NormalWorldInputDataTypeCreator = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
InputDataTypeCreator_1 = require("./InputDataTypeCreator");
class NormalWorldInputDataTypeCreator extends InputDataTypeCreator_1.InputDataTypeCreator
{

    GetInputDataType()
    {

        return ModelManager_1.ModelManager.BattleUiModel.MotorcycleData?.LastDriving ? 3 : 0
    }
}
exports.NormalWorldInputDataTypeCreator = NormalWorldInputDataTypeCreator;
//# sourceMappingURL=NormalWorldInputDataTypeCreator.js.map
