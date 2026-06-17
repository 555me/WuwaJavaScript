"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputDataTypeCreatorFactory = void 0;
const NormalWorldInputDataTypeCreator_1 = require("./NormalWorldInputDataTypeCreator"),
    PinballBattleInputDataTypeCreator_1 = require("./PinballBattleInputDataTypeCreator"),
    SpringManorInputDataTypeCreator_1 = require("./SpringManorInputDataTypeCreator"),
    SurvivorsRogueInputDataTypeCreator_1 = require("./SurvivorsRogueInputDataTypeCreator"),
    TrapDefenseInputDataTypeCreator_1 = require("./TrapDefenseInputDataTypeCreator");
class InputDataTypeCreatorFactory {
    static Initialize() {
        this.WZm.set(37, new TrapDefenseInputDataTypeCreator_1.TrapDefenseInputDataTypeCreator), this.WZm.set(41,
            new SurvivorsRogueInputDataTypeCreator_1.SurvivorsRogueInputDataTypeCreator), this.WZm.set(45,
            new PinballBattleInputDataTypeCreator_1.PinballBattleInputDataTypeCreator), this.L0g.set(2,
            new SpringManorInputDataTypeCreator_1.SpringManorInputDataTypeCreator)
    }
    static GetInputDataCreator(t, a) {
        let e = void 0;
        return (e = 12 === t ? this.L0g.get(a) : this.WZm.get(t)) || this.QZm
    }
}(exports.InputDataTypeCreatorFactory = InputDataTypeCreatorFactory)
.WZm = new Map, InputDataTypeCreatorFactory.L0g = new Map, InputDataTypeCreatorFactory.QZm =
    new NormalWorldInputDataTypeCreator_1.NormalWorldInputDataTypeCreator;
//# sourceMappingURL=InputDataTypeCreatorFactory.js.map
