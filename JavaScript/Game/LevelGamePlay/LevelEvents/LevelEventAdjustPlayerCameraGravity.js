"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventAdjustPlayerCameraGravity = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
Vector_1 = require("../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
CameraGravityController_1 = require("../../Camera/FightCameraController/CameraGravityController");
ModelManager_1 = require("../../Manager/ModelManager");
GravityUtils_1 = require("../../Utils/GravityUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventAdjustPlayerCameraGravity extends LevelGeneralBase_1.LevelEventBase
{
    constructor()
    {
        super(...arguments);
        this.Params = void 0;
        this.phv = void 0
    }
    ExecuteNew(r, e)
    {
        r ? (this.Params = r, Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[CameraGravity][关卡事件]行为开始"); this.m8()) : this.FinishExecute(!1)
    }
    async m8()
    {
        await this.qH0();
        this.vhv(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[CameraGravity][关卡事件]行为结束")
    }
    async qH0()
    {
        StringUtils_1.StringUtils.IsNothing(this.Params?.LerpCurve ?? "") || (this.phv = await this.SAo(this.Params.LerpCurve))
    }
    async SAo(e)
    {
        if (!StringUtils_1.StringUtils.IsNothing(e))
        {
            const t = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.CurveFloat; r =>
            {
                r ? t.SetResult(r) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[CameraGravity]曲线资源加载失败", ["Path", e]); t.SetResult(void 0))
            }), t.Promise
        }
    }
    vhv()
    {
        var r, e;
        t = ModelManager_1.ModelManager.CameraModel?.MainModel.FightCamera?.LogicComponent;
        t ? (r = this.Params.LerpTime, (e = this.Params?.GravityDirection) ? ((e = Vector_1.Vector.Create(GravityUtils_1.GravityUtils.GetGravityDirectionByConfigAndActor(e, void 0))).Normalize(), r <= 0 ? t.SetCameraGravityMode(1, e) : (CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.Reset(); CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.GravityMode = 1, CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.TargetGravity.DeepCopy(e); CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.LerpMode = 1; CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.LerpTime = r; CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.LerpTimeCurve = this.phv; t.SetCameraGravityModeByConfig(CameraGravityController_1.CameraGravityController.TempCameraGravityConfig)); this.FinishExecute(!0)) : r <= 0 ? (t.SetCameraGravityMode(2); this.FinishExecute(!0)) : (CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.Reset(); CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.GravityMode = 2; CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.LerpMode = 1; CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.LerpTime = r; CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.LerpTimeCurve = this.phv; t.SetCameraGravityModeByConfig(CameraGravityController_1.CameraGravityController.TempCameraGravityConfig))) : this.FinishExecute(!1)
    }
    OnReset()
    {
        this.phv = void 0
    }
}
exports.LevelEventAdjustPlayerCameraGravity = LevelEventAdjustPlayerCameraGravity;
//# sourceMappingURL=LevelEventAdjustPlayerCameraGravity.js.map
