"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsInitDungeonCommand = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CreatureController_1 = require("../../../World/Controller/CreatureController"),
    ChessController_1 = require("../../Activity/ActivityContent/ChessGameplay/ChessController"),
    RacingBetsDefine_1 = require("../RacingBetsDefine"),
    RacingBetsCommandBase_1 = require("./RacingBetsCommandBase");
class RacingBetsInitDungeonCommand extends RacingBetsCommandBase_1.RacingBetsCommandBase {
    constructor() {
        super(...arguments), this.mkc = [], this.fkc = [], this.Y5c = 0, this.CommandType = 50
    }
    Init(t, e, o) {
        this.Y5c = o;
        for (let e = t.length - 1; 0 <= e; e--) {
            var r = t[e],
                a = r.RealPoint(),
                a = ConfigManager_1.ConfigManager.RacingBetsConfig.GetPointIdBySortId(o, a),
                r = {
                    Id: r.DangoId,
                    CreatureDataId: r.EntityId,
                    RotationIsForward: !r.IsAbuDango(),
                    InitPointId: a
                };
            this.mkc.push(r)
        }
        for (const s of e) {
            var n = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(s.EntityId),
                i = s.BackwardEntityId;
            let e = void 0;
            0 !== i && (e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i));
            i = {
                Id: s.Id,
                Location: Vector_1.Vector.Create(n?.Transform?.Pos.X ?? 0, n?.Transform?.Pos.Y ?? 0, n
                    ?.Transform?.Pos.Z ?? 0),
                Rotation: Rotator_1.Rotator.Create(n?.Transform?.Rot?.Y ?? 0, n?.Transform?.Rot?.Z ?? 0, n
                    ?.Transform?.Rot?.X ?? 0),
                BackwardRotation: Rotator_1.Rotator.Create(e?.Transform?.Rot?.Y ?? 0, e?.Transform?.Rot
                    ?.Z ?? 0, e?.Transform?.Rot?.X ?? 0),
                SortIndex: s.SortId
            };
            this.fkc.push(i)
        }
    }
    async OnExecute() {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FreeCamera?.LogicComponent
    ?.ResetToInit();
        const e = new CustomPromise_1.CustomPromise;
        ControllerHolder_1.ControllerHolder.DangoGlobalController.InitGlobalConfig(RacingBetsDefine_1
            .DANGO_GLOBAL_CONFIG_PATH, () => {
                e.SetResult()
            }), await e.Promise, await ChessController_1.ChessController.InitChessGameAsync(this.fkc, this
            .mkc, this.fkc[this.fkc.length - 1].Id), this.s3c(this.mkc), this.GqC(), this.VWp()
    }
    s3c(e) {
        for (const o of e) {
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(o.CreatureDataId);
            t && CreatureController_1.CreatureController.SetEntityEnable(t.Entity, !0,
                "RacingBetsInitDungeonCommand active dango")
        }
    }
    GqC() {
        var e = ConfigManager_1.ConfigManager.RacingBetsConfig.GetLegMatchOrganMap(this.Y5c, ModelManager_1
            .ModelManager.RacingBetsModel.DungeonMatchId);
        if (e) {
            for (var [t, o] of e.entries()) {
                var r, o = ConfigManager_1.ConfigManager.RacingBetsConfig.GetOrganConfig(o);
                o && (r = this.FqC(t)) && (r = new UE.TransformDouble(r.Rotation.ToUeRotator(), r.Location
                        .ToUeVector(), Vector_1.Vector.OneVectorDouble), o.DefaultSceneEffectPath && this
                    .dgp(r, t, o.DefaultSceneEffectPath, 0, 3), o.DynamicSceneEffectPath) && this.dgp(r, t,
                    o.DynamicSceneEffectPath, 1, 3)
            }
            e = Array.from(e.keys());
            ModelManager_1.ModelManager.RacingBetsModel.RefreshPointsDynamicEffects(e)
        }
    }
    dgp(e, t, o, r, a) {
        ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetMapPointConfig(t) && 0 !== (e =
            EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, e, o,
                "[RacingBetsInitDungeonCommand]", new EffectContext_1.EffectContext(void 0, GlobalData_1
                    .GlobalData.World), a)) && (ModelManager_1.ModelManager.RacingBetsModel
            .AddDungeonEffectHandle(e), ModelManager_1.ModelManager.RacingBetsModel.AddPointEffect(t, {
                Handle: e,
                Type: r
            }))
    }
    VWp() {
        var e, t, o = CommonParamById_1.configCommonParamById.GetStringConfig("RacingBetsFinalLoopEffect");
        o && (e = this.fkc[this.fkc.length - 1]) && (t = new UE.TransformDouble(e.Rotation.ToUeRotator(), e
            .Location.ToUeVector(), Vector_1.Vector.OneVectorDouble), this.dgp(t, e.Id, o, 3, 3))
    }
    FqC(t) {
        return this.fkc.find(e => e.Id === t)
    }
    LogInfo() {
        return "RacingBetsInitDungeonCommand"
    }
}
exports.RacingBetsInitDungeonCommand = RacingBetsInitDungeonCommand;
//# sourceMappingURL=RacingBetsInitDungeonCommand.js.map
