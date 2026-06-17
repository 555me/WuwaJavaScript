"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.CameraNearClipController = exports.CameraNearClipConfig = exports.ECameraNearClipConstructorMap =
    exports.CameraAbsoluteNearClipConfig = exports.CameraRelativeNearClipConfig = exports.CameraBaseNearClipConfig =
    void 0;
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    PriorityQueue_1 = require("../../Core/Container/PriorityQueue"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    TickSystem_1 = require("../../Core/Tick/TickSystem"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    CameraModel_1 = require("./CameraModel");
class CameraBaseNearClipConfig {
    constructor(e) {
        this.NearClipType = e
    }
}
class CameraRelativeNearClipConfig extends(exports.CameraBaseNearClipConfig = CameraBaseNearClipConfig) {
    constructor(e, r) {
        super(0), this.TargetType = e, this.Distance = r
    }
}
exports.CameraRelativeNearClipConfig = CameraRelativeNearClipConfig;
class CameraAbsoluteNearClipConfig extends CameraBaseNearClipConfig {
    constructor(e) {
        super(1), this.Distance = e
    }
}
exports.CameraAbsoluteNearClipConfig = CameraAbsoluteNearClipConfig;
class CameraRelativeNearClipAction {
    constructor(e, r) {
        this.Id = e, this.NearClipConfig = r, this.k6C = !1, this.q6C = 0, this.Wnf = TickSystem_1.TickSystem
            .InvalidId, this.O6C = e => {
                var r = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent;
                r?.Valid && (r.FinalCameraDistance < this.NearClipConfig.Distance ? this.G6C(CameraModel_1
                    .CAMER_DEFAULT_NEAR_CLIP) : this.G6C(r.FinalCameraDistance - this.NearClipConfig
                    .Distance))
            }
    }
    Start() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraNearClip][CameraRelativeNearClipAction]Start",
                ["Id", this.Id], ["Type", this.NearClipConfig.NearClipType], ["Distance", this.NearClipConfig
                    .Distance.toFixed(2)
                ]), this.Wnf = TickSystem_1.TickSystem.Add(this.O6C, "CameraRelativeNearClipAction", 5, !1)
            .Id
    }
    G6C(e) {
        MathUtils_1.MathUtils.IsNearlyEqual(this.q6C, e, 1) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera",
                57, "[CameraNearClip][CameraRelativeNearClipAction]AfterTick", ["Id", this.Id], ["Type", this
                    .NearClipConfig.NearClipType
                ], ["Distance", this.NearClipConfig.Distance.toFixed(2)], ["this.CurrentClipDistance", this
                .q6C], ["targetNearClipDistance", e]), this.q6C = e, UE.KuroCameraFunctionLibrary
            .DelaySetNearClipPlane(this.q6C))
    }
    IsPause() {
        return this.k6C
    }
    Pause() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraNearClip][CameraRelativeNearClipAction]Pause",
                ["Id", this.Id], ["Type", this.NearClipConfig.NearClipType], ["Distance", this.NearClipConfig
                    .Distance.toFixed(2)
                ], ["this.CurrentClipDistance", this.q6C]), this.k6C = !0, this.Wnf !== TickSystem_1.TickSystem
            .InvalidId && TickSystem_1.TickSystem.Pause(this.Wnf)
    }
    Resume() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
                "[CameraNearClip][CameraRelativeNearClipAction]Resume", ["Id", this.Id], ["Type", this
                    .NearClipConfig.NearClipType
                ], ["Distance", this.NearClipConfig.Distance.toFixed(2)], ["this.CurrentClipDistance", this.q6C]),
            this.k6C = !1, this.Wnf !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this
                .Wnf)
    }
    End() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraNearClip][CameraRelativeNearClipAction]End", [
                "Id", this.Id
            ], ["Type", this.NearClipConfig.NearClipType], ["Distance", this.NearClipConfig.Distance.toFixed(
            2)]), this.Wnf !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.Wnf),
            this.Wnf = TickSystem_1.TickSystem.InvalidId)
    }
}
class CameraAbsoluteNearClipAction {
    constructor(e, r) {
        this.Id = e, this.NearClipConfig = r, this.k6C = !1
    }
    Start() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraNearClip][CameraAbsoluteNearClipAction]Start",
            ["Id", this.Id], ["Type", this.NearClipConfig.NearClipType], ["Distance", this.NearClipConfig
                .Distance.toFixed(2)
            ]), UE.KuroCameraFunctionLibrary.DelaySetNearClipPlane(this.NearClipConfig.Distance)
    }
    IsPause() {
        return this.k6C
    }
    Pause() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraNearClip][CameraAbsoluteNearClipAction]Pause",
            ["Id", this.Id], ["Type", this.NearClipConfig.NearClipType], ["Distance", this.NearClipConfig
                .Distance.toFixed(2)
            ]), this.k6C = !0
    }
    Resume() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
                "[CameraNearClip][CameraAbsoluteNearClipAction]Resume", ["Id", this.Id], ["Type", this
                    .NearClipConfig.NearClipType
                ], ["Distance", this.NearClipConfig.Distance.toFixed(2)]), this.k6C = !1, UE
            .KuroCameraFunctionLibrary.DelaySetNearClipPlane(this.NearClipConfig.Distance)
    }
    End() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraNearClip][CameraAbsoluteNearClipAction]End", [
                "Id", this.Id
            ], ["Type", this.NearClipConfig.NearClipType], ["Distance", this.NearClipConfig.Distance.toFixed(
            2)])
    }
}
exports.ECameraNearClipConstructorMap = {
    [0]: CameraRelativeNearClipAction,
    1: CameraAbsoluteNearClipAction
};
class CameraNearClipConfig {
    constructor(e) {
        this.Priority = e, this.Id = 0, this.MarkDelete = !1, this.Type = 0, this.CameraBaseNearClip = void 0, this
            .Id = ++CameraNearClipConfig.NUe
    }
    IsValid() {
        return !0
    }
    SetRelativeNearClip(e, r) {
        return this.Type = 0, this.CameraBaseNearClip = new CameraRelativeNearClipConfig(e, r), this.Id
    }
    SetAbsoluteNearClip(e) {
        return this.Type = 1, this.CameraBaseNearClip = new CameraAbsoluteNearClipConfig(e), this.Id
    }
}(exports.CameraNearClipConfig = CameraNearClipConfig)
.NUe = 0;
class CameraNearClipController extends ControllerBase_1.ControllerBase {
        static F6C(e, r) {
            return e.Priority === r.Priority ? -1 : r.Priority - e.Priority
        }
        static EnableRelativeNearClip(e, r) {
            e = new CameraNearClipConfig(e);
            return e.SetRelativeNearClip(0, r), CameraNearClipController.N6C.Push(e), CameraNearClipController.V6C
                .set(e.Id, e), CameraNearClipController.H6C(), e.Id
        }
        static EnableAbsoluteNearClip(e, r) {
            e = new CameraNearClipConfig(e);
            return e.SetAbsoluteNearClip(r), CameraNearClipController.N6C.Push(e), CameraNearClipController.V6C.set(
                e.Id, e), CameraNearClipController.H6C(), e.Id
        }
        static DisableCameraNearClip(e) {
            var r, a = CameraNearClipController.V6C.get(e);
            a && (a.MarkDelete = !0, CameraNearClipController.j6C.has(a)) && ((r = CameraNearClipController.j6C.get(
                    a)) && r.End(), CameraNearClipController.j6C.delete(a)), e === CameraNearClipController.$6C &&
                this.W6C("因为禁用销毁，id: " + e), CameraNearClipController.H6C()
        }
        static GetCameraNearClipConfig() {
            for (; !CameraNearClipController.N6C.Empty;) {
                var e = CameraNearClipController.N6C.Top;
                if (!e) return;
                if (!e.MarkDelete && e.IsValid()) return e;
                CameraNearClipController.N6C.Pop(), CameraNearClipController.V6C.delete(e.Id)
            }
        }
        static ClearLevelEventAdjustPlayerCameraNearClip() {
            CameraNearClipController.LevelEventAdjustPlayerCameraNearClipId <= 0 || (CameraNearClipController
                .DisableCameraNearClip(CameraNearClipController.LevelEventAdjustPlayerCameraNearClipId),
                CameraNearClipController.LevelEventAdjustPlayerCameraNearClipId = 0)
        }
        static EnableLevelEventAdjustPlayerCameraNearClip(e) {
            CameraNearClipController.ClearLevelEventAdjustPlayerCameraNearClip(), void 0 !== e && (e <= 0 ? Log_1
                .Log.CheckError() && Log_1.Log.Error("Camera", 57,
                    "[CameraNearClip][Invalid Near Clip Distance", ["distance", e]) : CameraNearClipController
                .LevelEventAdjustPlayerCameraNearClipId = CameraNearClipController.EnableRelativeNearClip(1e3,
                    e))
        }
        static ClearSequenceCameraPlayerComponentNearClip() {
            CameraNearClipController.SequenceCameraPlayerComponentNearClipId <= 0 || (CameraNearClipController
                .DisableCameraNearClip(CameraNearClipController.SequenceCameraPlayerComponentNearClipId),
                CameraNearClipController.SequenceCameraPlayerComponentNearClipId = 0)
        }
        static EnableSequenceCameraPlayerComponentNearClip(e) {
            CameraNearClipController.ClearSequenceCameraPlayerComponentNearClip(), e <= 0 ? Log_1.Log
            .CheckError() && Log_1.Log.Error("Camera", 57, "[CameraNearClip][Invalid Sequence Near Clip Distance", [
                    "distance", e
                ]) : CameraNearClipController.SequenceCameraPlayerComponentNearClipId = CameraNearClipController
                .EnableAbsoluteNearClip(2e3, e)
        }
        static ClearTsAnimNotifyStateNearClip() {
            CameraNearClipController.TsAnimNotifyStateNearClipId <= 0 || (CameraNearClipController
                .DisableCameraNearClip(CameraNearClipController.TsAnimNotifyStateNearClipId),
                CameraNearClipController.TsAnimNotifyStateNearClipId = 0)
        }
        static EnableTsAnimNotifyStateNearClip(e) {
            CameraNearClipController.ClearTsAnimNotifyStateNearClip(), e <= 0 ? Log_1.Log.CheckError() && Log_1.Log
                .Error("Camera", 57, "[CameraNearClip][Invalid ANS Near Clip Distance", ["distance", e]) :
                CameraNearClipController.TsAnimNotifyStateNearClipId = CameraNearClipController
                .EnableAbsoluteNearClip(500, e)
        }
        static H6C() {
            var r, a = this.GetCameraNearClipConfig();
            if (a) {
                if (CameraNearClipController.$6C !== a?.Id) {
                    CameraNearClipController.K6C && CameraNearClipController.K6C.Pause(), CameraNearClipController
                        .W6C("将要更新新裁剪面，还原默认裁剪面");
                    let e = void 0;
                    if (CameraNearClipController.j6C.has(a)) {
                        const e = CameraNearClipController.j6C.get(a);
                        if (!e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57,
                            "[CameraNearClip][不应该出现此情况][错误的缓存对象]"));
                        e.Resume()
                    } else {
                        if (0 === a.Type ? (r = a.CameraBaseNearClip, e = new exports.ECameraNearClipConstructorMap[
                                a.Type](a.Id, r)) : 1 === a.Type && (r = a.CameraBaseNearClip, e = new exports
                                .ECameraNearClipConstructorMap[a.Type](a.Id, r)), !e) return void(Log_1.Log
                            .CheckError() && Log_1.Log.Error("Camera", 57, "[CameraNearClip][请补充对应类型实现]", [
                                "Type", a.Type
                            ]));
                        CameraNearClipController.j6C.set(a, e), e.Start()
                    }
                    CameraNearClipController.$6C = a.Id, CameraNearClipController.K6C = e
                }
            } else CameraNearClipController.W6C("没有有效配置")
        }
        static OnClear() {
            return this.ClearAll("CameraNearClipController触发OnClear"), !0
        }
        static W6C(e) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraNearClip][还原近裁剪面]", ["reason", e]),
                CameraNearClipController.$6C = 0, CameraNearClipController.K6C = void 0, UE
                .KuroCameraFunctionLibrary.DelaySetNearClipPlane(CameraModel_1.CAMER_DEFAULT_NEAR_CLIP)
        }
        static ClearAll(e) {
            this.W6C(e);
            for (var [, r] of CameraNearClipController.j6C) r && r.End();
            CameraNearClipController.j6C.clear(), CameraNearClipController.V6C.clear(), CameraNearClipController.N6C
                .Clear()
        }
    }(exports.CameraNearClipController = CameraNearClipController)
    .$6C = 0, CameraNearClipController.K6C = void 0, CameraNearClipController.j6C = new Map, CameraNearClipController
    .V6C = new Map, CameraNearClipController.N6C = new PriorityQueue_1.PriorityQueue(CameraNearClipController.F6C),
    CameraNearClipController.LevelEventAdjustPlayerCameraNearClipId = 0, CameraNearClipController
    .SequenceCameraPlayerComponentNearClipId = 0, CameraNearClipController.TsAnimNotifyStateNearClipId = 0;
//# sourceMappingURL=CameraNearClipController.js.map
