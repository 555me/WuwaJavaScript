"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoDestinationCommand = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ChessController_1 = require("../../Activity/ActivityContent/ChessGameplay/ChessController"),
    RacingBetsCommandBase_1 = require("./RacingBetsCommandBase");
class RacingBetsDangoDestinationCommand extends RacingBetsCommandBase_1.RacingBetsCommandBase {
    constructor() {
        super(...arguments), this.eyc = 0, this.CommandType = 12
    }
    Init(e) {
        this.eyc = e
    }
    async OnExecute() {
        var e, t = CommonParamById_1.configCommonParamById.GetStringConfig("RacingBetsFinalEffect"),
            a = (ModelManager_1.ModelManager.ChessModel?.GetChessItem(this.eyc))
            ?.GetCurrentPoint();
        a && ((e = ModelManager_1.ModelManager.RacingBetsModel?.GetPointEffectByType(a.GetId(), 3)) &&
            EffectSystem_1.EffectSystem.IsValid(e.Handle) && EffectSystem_1.EffectSystem.StopEffectById(e
                .Handle, "[RacingBetsDangoDestinationCommand] Stop destination loop effect", !0), e = new UE
            .TransformDouble(a.GetPointRotator(!0)
                .ToUeRotator(), a.GetPointLocation()
                .ToUeVector(), Vector_1.Vector.OneVectorDouble), 0 !== (a = EffectSystem_1.EffectSystem
                .SpawnEffect(GlobalData_1.GlobalData.World, e, t, "[RacingBetsDangoDestinationCommand]",
                    void 0, 3)) && ModelManager_1.ModelManager.RacingBetsModel?.AddDungeonEffectHandle(a),
            await ChessController_1.ChessController.ChessItemPerformAsync(this.eyc, 3))
    }
}
exports.RacingBetsDangoDestinationCommand = RacingBetsDangoDestinationCommand;
//# sourceMappingURL=RacingBetsDangoDestinationCommand.js.map
