"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DollGrabModel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    DollGrabDefine_1 = require("./DollGrabDefine");
class DollGrabModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.DollGrabMachineGlobalConfig = void 0, this.DollGrabClawSequence = void 0
    }
    LoadDollGrabMachineGlobalConfig() {
        this.DollGrabMachineGlobalConfig || ResourceSystem_1.ResourceSystem.LoadTypeAsync(
            "BP_DollGrabMachineGlobalConfig_C", () => {
                ResourceSystem_1.ResourceSystem.LoadAsync(DollGrabDefine_1.DG_CONFIG_DA_PATH, UE
                    .BP_DollGrabMachineGlobalConfig_C, e => {
                        e ? this.DollGrabMachineGlobalConfig = e : Log_1.Log.CheckError() && Log_1.Log
                            .Error("DollGrabMachine", 93, "[DollGrabUtility] 配置加载失败", ["Path",
                                DollGrabDefine_1.DG_CONFIG_DA_PATH
                            ])
                    })
            })
    }
    ExecuteAdjustPlayerCamera(e, o, l, r) {
        MathUtils_1.MathUtils.CommonTempVector.FromUeVector(o.CameraLocation), e.ActorRotationProxy.Quaternion()
            .RotateVector(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempVector), e
            .ActorLocationProxy.Addition(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils
                .CommonTempVector), MathUtils_1.MathUtils.CommonTempRotator.DeepCopy(e.ActorRotationProxy),
            MathUtils_1.MathUtils.CommonTempRotator.AdditionEqual(o.CameraRotation), ControllerHolder_1
            .ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(
                MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempRotator, o.Fov, o
                .FadeInTime, o.FadeOutTime, 2, () => {
                    r?.(1)
                }, 0, 0, 0, 0, !1, void 0, !1, void 0, l)
    }
    ExecuteRestorePlayerCamera(e) {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent
            .ExitGameplaySubCamera(e, void 0, !1)
    }
    LoadDollGrabClawSequence(o) {
        this.DollGrabMachineGlobalConfig && !this.DollGrabClawSequence && ResourceSystem_1.ResourceSystem
            .LoadAsync(this.DollGrabMachineGlobalConfig.钩爪Seq.ToAssetPathName(), UE.LevelSequence, e => {
                e ? (this.DollGrabClawSequence = e, o?.()) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "DollGrabMachine", 93, "[DollGrabModel] 钩爪Seq序列加载失败", ["Path", this
                        .DollGrabMachineGlobalConfig.钩爪Seq.ToAssetPathName()
                    ])
            })
    }
}
exports.DollGrabModel = DollGrabModel;
//# sourceMappingURL=DollGrabModel.js.map
