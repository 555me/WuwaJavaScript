"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsInitDungeonCommand = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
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
    Init(t, e, r) {
        this.Y5c = r;
        for (let e = t.length - 1; 0 <= e; e--) {
            var o = t[e],
                a = o.RealPoint(),
                a = ConfigManager_1.ConfigManager.RacingBetsConfig.GetPointIdBySortId(r, a),
                o = {
                    Id: o.DangoId,
                    CreatureDataId: o.EntityId,
                    RotationIsForward: !o.IsAbuDango(),
                    InitPointId: a
                };
            this.mkc.push(o)
        }
        for (const s of e) {
            var n = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(s.EntityId),
                i = s.BackwardEntityId;
            let e = void 0;
            0 !== i && (e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i));
            i = {
                Id: s.Id,
                Location: Vector_1.Vector.Create(n?.Transform?.Pos.X ?? 0, n?.Transform?.Pos.Y ?? 0, n?.Transform?.Pos.Z ?? 0),
                Rotation: Rotator_1.Rotator.Create(n?.Transform?.Rot?.Y ?? 0, n?.Transform?.Rot?.Z ?? 0, n?.Transform?.Rot?.X ?? 0),
                BackwardRotation: Rotator_1.Rotator.Create(e?.Transform?.Rot?.Y ?? 0, e?.Transform?.Rot?.Z ?? 0, e?.Transform?.Rot?.X ?? 0),
                SortIndex: s.SortId
            };
            this.fkc.push(i)
        }
    }
    async OnExecute() {
        ControllerHolder_1.ControllerHolder.CameraController.FreeCamera?.LogicComponent?.ResetToInit();
        const e = new CustomPromise_1.CustomPromise;
        ControllerHolder_1.ControllerHolder.DangoGlobalController.InitGlobalConfig(RacingBetsDefine_1.DANGO_GLOBAL_CONFIG_PATH, () => {
            e.SetResult()
        }), await e.Promise, await ChessController_1.ChessController.InitChessGameAsync(this.fkc, this.mkc, this.fkc[this.fkc.length - 1].Id), this.s3c(this.mkc), this.AxC(), this.PCp()
    }
    s3c(e) {
        for (const r of e) {
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(r.CreatureDataId);
            t && CreatureController_1.CreatureController.SetEntityEnable(t.Entity, !0, "RacingBetsInitDungeonCommand active dango")
        }
    }
    AxC() {
        var e = ConfigManager_1.ConfigManager.RacingBetsConfig.GetLegMatchOrganMap(this.Y5c, ModelManager_1.ModelManager.RacingBetsModel.DungeonMatchId);
        if (e) {
            for (var [t, r] of e.entries()) {
                var o, r = ConfigManager_1.ConfigManager.RacingBetsConfig.GetOrganConfig(r);
                r && (o = this.DxC(t)) && (o = new UE.TransformDouble(o.Rotation.ToUeRotator(), o.Location.ToUeVector(), Vector_1.Vector.OneVectorDouble), r.DefaultSceneEffectPath && this.fnp(o, t, r.DefaultSceneEffectPath, 0, 3), r.DynamicSceneEffectPath) && this.fnp(o, t, r.DynamicSceneEffectPath, 1, 3)
            }
            e = Array.from(e.keys());
            ModelManager_1.ModelManager.RacingBetsModel.RefreshPointsDynamicEffects(e)
        }
    }
    fnp(e, t, r, o, a) {
        e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, e, r, "[RacingBetsInitDungeonCommand]", void 0, a);
        0 !== e && (ModelManager_1.ModelManager.RacingBetsModel.AddDungeonEffectHandle(e), ModelManager_1.ModelManager.RacingBetsModel.AddPointEffect(t, {
            Handle: e,
            Type: o
        }))
    }
    PCp() {
        var e, t, r = CommonParamById_1.configCommonParamById.GetStringConfig("RacingBetsFinalLoopEffect");
        r && (e = this.fkc[this.fkc.length - 1]) && (t = new UE.TransformDouble(e.Rotation.ToUeRotator(), e.Location.ToUeVector(), Vector_1.Vector.OneVectorDouble), this.fnp(t, e.Id, r, 3, 3))
    }
    DxC(t) {
        return this.fkc.find(e => e.Id === t)
    }
    LogInfo() {
        return "RacingBetsInitDungeonCommand"
    }
}
exports.RacingBetsInitDungeonCommand = RacingBetsInitDungeonCommand;
//# sourceMappingURL=RacingBetsInitDungeonCommand.js.map