"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoController = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    WuWaGoLevelCsvByKey_1 = require("../../../../Core/Define/ConfigQuery/WuWaGoLevelCsvByKey"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GenericPromptDefine_1 = require("../../GenericPrompt/GenericPromptDefine"),
    WuWaGoGlobal_1 = require("../WuWaGoGlobal"),
    WuWaGoNormalGameMode_1 = require("./GameMode/WuWaGoNormalGameMode");
class WuWaGoController extends ControllerBase_1.ControllerBase {
        static Init() {
            var o = super.Init();
            return WuWaGoController.sCe(), WuWaGoController.OnRegisterNetEvent(), o
        }
        static Clear() {
            return WuWaGoController.aCe(), WuWaGoController.OnUnRegisterNetEvent(), super.Clear()
        }
        static async StartGameplay(o) {
            var e, r, a;
            return !(!(await WuWaGoGlobal_1.WuWaGoGlobal.LoadSettingData())
                ?.IsValid() || ((e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(o)) ? (a =
                        WuWaGoController.tLC(e)) ? (e = WuWaGoController.On0(e)) ? (r = ModelManager_1
                        .ModelManager.WuWaGoModel)
                    .InitGameData(a, e) ? (a = r.GameData, WuWaGoController.jn0 = WuWaGoController.$n0(a
                        .PlayMode), WuWaGoController.jn0 ? await WuWaGoController.jn0.Start(a,
                        WuWaGoController.EndGameplay) ? (WuWaGoController.SwitchStage(2), 0) : (Log_1.Log
                        .CheckError() && Log_1.Log.Error("WuWaGo", 18, "GamePlayMode启动失败", ["playMode", a
                            .PlayMode
                        ]), WuWaGoController.hw0(), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                            "WuWaGo", 18, "初始化GamePlayMode失败", ["playMode", a.PlayMode]), WuWaGoController
                        .hw0(), 1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "初始化数据失败", [
                        "key", e.Key
                    ]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "StartGame失败，找不到关卡数据配置"),
                        1) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18,
                        "StartGame失败，找不到原点位置实体配置"), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo",
                        18, "找不到玩法中心实体配置", ["pbDataId", o]), 1)))
        }
        static async PlayPlayTipCinematicAsync() {
            await WuWaGoController.jn0.PlayPlayTipCinematicAsync()
        }
        static RollbackToLastStep() {
            WuWaGoController.jn0?.RollbackToLastStepAsync()
        }
        static RollbackToSavePoint() {
            WuWaGoController.jn0?.RollbackToSavePointAsync()
        }
        static NotifyArrivedSavePoint(o) {
            WuWaGoController.jn0?.NotifyArrivedSavePoint(o)
        }
        static IsRollbackAvailable() {
            return WuWaGoController.jn0?.IsRollbackAvailable() ?? !1
        }
        static tLC(o) {
            var e, r, a;
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "InitOriginPos"), o.Transform) return e =
                Transform_1.Transform.Create(), r = o.Transform, e.SetLocation(Vector_1.Vector.Create(r.Pos
                    ?.X ?? 0, r.Pos?.Y ?? 0, r.Pos?.Z ?? 0)), a = Rotator_1.Rotator.Create(r.Rot?.Y ?? 0, r.Rot
                    ?.Z ?? 0, r.Rot?.X ?? 0), e.SetRotation(a.Quaternion()), e.SetScale3D(Vector_1.Vector
                    .Create(r.Scale?.X ?? 1, r.Scale?.Y ?? 1, r.Scale?.Z ?? 1)), e;
            Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "获取OriginEntity实体Transform失败", ["pbDataId", o
                .Id])
        }
        static On0(o) {
            var e = (0, IComponent_1.getComponent)(o.ComponentsData, "WuWaGoComponent")
                ?.WuWaGoEntity;
            if (e) {
                var r = WuWaGoLevelCsvByKey_1.configWuWaGoLevelCsvByKey.GetConfig(e.LevelKey);
                if (r) return {
                    Key: e.LevelKey,
                    GridDatas: JSON.parse(r.GridDatas),
                    LevelEntityIds: e.LevelEntityIds,
                    RoleInfos: JSON.parse(r.RoleList)
                };
                Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "读取LevelKey数据失败", ["key", e.LevelKey])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "获取OriginEntity实体配置失败", ["pbDataId", o
                .Id])
        }
        static $n0(o) {
            let e = void 0;
            return e = 0 === o ? new WuWaGoNormalGameMode_1.WuWaGoNormalGameMode : e
        }
        static OnRegisterNetEvent() {}
        static OnUnRegisterNetEvent() {}
        static sCe() {}
        static aCe() {}
        static OnTick(o) {
            2 === ModelManager_1.ModelManager.WuWaGoModel?.GameData?.Stage && this.jn0?.Tick(o)
        }
        static SwitchStage(o) {
            ModelManager_1.ModelManager.WuWaGoModel.GameData.Stage = o, WuWaGoController.CLC(o)
        }
        static async CLC(o) {
            switch (o) {
                case 1:
                case 2:
                    break;
                case 3:
                    await WuWaGoController.bd0(ModelManager_1.ModelManager.WuWaGoModel.GameData.IsWin),
                        WuWaGoController.SwitchStage(4);
                    break;
                case 4:
                    WuWaGoController.hw0()
            }
        }
        static async bd0(o) {
            o = o ? 5 : 4;
            ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(o), WuWaGoController
                .k3p = GenericPromptDefine_1.genericPromptView[o], WuWaGoController.q3p = new CustomPromise_1
                .CustomPromise, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnViewShow, WuWaGoController
                    .G3p), await WuWaGoController.q3p.Promise
        }
        static hw0() {
            WuWaGoController.jn0?.End(), WuWaGoController.jn0 = void 0, WuWaGoGlobal_1.WuWaGoGlobal
                .ClearSettingData(), ModelManager_1.ModelManager.WuWaGoModel.ResetGameData()
        }
    }(exports.WuWaGoController = WuWaGoController)
    .jn0 = void 0, WuWaGoController.k3p = void 0, WuWaGoController.q3p = void 0, WuWaGoController.EndGameplay = o => {
        ModelManager_1.ModelManager.WuWaGoModel.GameData.IsWin = o, WuWaGoController.SwitchStage(3)
    }, WuWaGoController.G3p = o => {
        o === WuWaGoController.k3p && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnViewShow,
                WuWaGoController.G3p), WuWaGoController.k3p = void 0, WuWaGoController.q3p?.SetResult(),
            WuWaGoController.q3p = void 0)
    };
//# sourceMappingURL=WuWaGoController.js.map
