"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsOrganEffectCommand = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    RacingBetsCommandBase_1 = require("./RacingBetsCommandBase");
class RacingBetsOrganEffectCommand extends RacingBetsCommandBase_1.RacingBetsCommandBase {
    constructor() {
        super(...arguments), this.CommandType = 15, this.jHC = void 0
    }
    Init(e) {
        this.jHC = e
    }
    async OnExecute() {
        var e, a = new CustomPromise_1.CustomPromise,
            r = (UiManager_1.UiManager.OpenView("RacingBetsTerrainTip", [this.jHC.cqC, this.jHC.Kz_, a]),
                ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
                .Id),
            n = ConfigManager_1.ConfigManager.RacingBetsConfig.GetPointTotal(r),
            n = ((this.jHC.zkp - 1) % n + n) % n + 1,
            r = ConfigManager_1.ConfigManager.RacingBetsConfig.GetPointIdBySortId(r, n),
            n = ConfigManager_1.ConfigManager.RacingBetsConfig.GetOrganConfig(this.jHC.cqC);
        r && n && n.ActiveSceneEffectPath && (e = (r = ModelManager_1.ModelManager.ChessModel
                    .GetChessboardPoint(r))
                .GetPointLocation(), r = r.GetPointRotator(!0), r = new UE.TransformDouble(r.ToUeRotator(), e
                    .ToUeVector(), Vector_1.Vector.OneVectorDouble), 0 !== (e = EffectSystem_1.EffectSystem
                    .SpawnEffect(GlobalData_1.GlobalData.World, r, n.ActiveSceneEffectPath,
                        "[RacingBetsOrganEffectCommand]", void 0, 3))) && ModelManager_1.ModelManager
            .RacingBetsModel.AddDungeonEffectHandle(e), await a.Promise
    }
    LogInfo() {
        return "RacingBetsOrganEffectCommand"
    }
}
exports.RacingBetsOrganEffectCommand = RacingBetsOrganEffectCommand;
//# sourceMappingURL=RacingBetsOrganEffectCommand.js.map
