"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ObservatoryModule = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ObservatoryByAreaId_1 = require("../../../Core/Define/ConfigQuery/ObservatoryByAreaId"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    GlobalData_1 = require("../../GlobalData"),
    SimpleLevelSequenceActor_1 = require("../../LevelGamePlay/StaticScene/SimpleLevelSequenceActor"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RefCompDefine_1 = require("../../NewWorld/SceneItem/RefCompController/RefCompDefine"),
    TimeOfDayController_1 = require("../TimeOfDay/TimeOfDayController"),
    TimeOfDayModel_1 = require("../TimeOfDay/TimeOfDayModel");
class ObservatoryModule {
    constructor() {
        this.bRf = !1, this.wRf = void 0, this.$vn = void 0, this.RRf = 0, this.LRf = 0, this._qC = void 0, this
            .QEr = void 0, this.u6f = void 0, this.PRf = () => {
                this.ARf(this.RRf)
            }, this.Yht = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]监听到Sequence停止事件, 恢复正常时间流逝", [
                    "AccelerationPassedTime", this.LRf
                ], ["AccelerationDuration", this.RRf]), this.DRf()
            }, this.uwa = () => {
                this.QEr?.()
            }
    }
    AccelerateTime(e, t, i, r) {
        var o;
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间流逝", ["AreaId", e]), t <= 0 ? (Log_1
                .Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间流逝时长不合法", ["Duration", t]), !1) : !this
            .bRf && ((o = ObservatoryByAreaId_1.configObservatoryByAreaId.GetConfig(e)) ? (this.bRf = !0, this.RRf =
                t, this.LRf = 0, this.u6f = r, TimeOfDayController_1.TimeOfDayController.PauseTime(),
                EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.PlotSequenceStarted, this.PRf),
                EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.PlotSequenceEnd, this.Yht),
                ControllerHolder_1.ControllerHolder.FlowController.StartFlowForCallback(o.FlowListName, o
                    .FlowId, o.StateId, () => {
                        this.bRf = !1, TimeOfDayController_1.TimeOfDayController.ResumeTimeScale(), this
                            .PlayWeatherControlSequence(i)
                    }), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Weather", 79, "[天文台]天气剧情配置不存在", [
                "AreaId", e
            ]), !1))
    }
    PlayWeatherControlSequence(e) {
        this.QEr = e, this._qC || (this._qC = CommonParamById_1.configCommonParamById.GetStringConfig(
                "ObservatorySequencePath")), this._qC ? this.lwr(this._qC) : Log_1.Log.CheckError() && Log_1.Log
            .Error("Weather", 79, "[天文台]天文台资源配置ObservatorySequencePath不存在, 检查c.参数.xlsx")
    }
    ARf(e) {
        if (this.bRf) {
            const o = ModelManager_1.ModelManager.TimeOfDayModel;
            var t = ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor.SequencePlayer,
                r = t.GetFrameRate(),
                t = t.GetFrameDuration() / (r.Numerator / r.Denominator);
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]计算Sequence播放时长(秒)", ["Duration", t]);
            let i = 1;
            0 != t && (i = e / TimeOfDayModel_1.TodDayTime.ConvertFromRealTimeSecond(t)), this.wRf && TimerSystem_1
                .TimerSystem.Remove(this.wRf), Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间", [
                    "TODDuration", e
                ], ["SequenceDuration", t], ["AccelerationFactor", i]), this.URf(i), this.wRf = TimerSystem_1
                .TimerSystem.Forever(e => {
                    var e = TimeOfDayModel_1.TodDayTime.ConvertFromRealTimeSecond(e * TimeUtil_1.TimeUtil
                            .Millisecond) * i,
                        t = o.GameTime.Second + e;
                    o.GameTime.Second = t, UE.KuroRenderingRuntimeBPPluginBPLibrary.SetGlobalGITime(GlobalData_1
                            .GlobalData.World, TimeOfDayModel_1.TodDayTime.ConvertToHour(t)), Log_1.Log
                        .CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间", ["TODCurSecond", o.GameTime
                                .Second
                            ], ["PassedTime", this.LRf], ["AccelerationDuration", this.RRf], ["TODDeltaTime",
                            e]), this.LRf += e, this.LRf > this.RRf && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "Weather", 79, "[天文台]加速时间流逝结束, 恢复正常时间流逝", ["TODCurSecond", o.GameTime.Second], [
                                "PassedTime", this.LRf
                            ], ["AccelerationDuration", this.RRf]), this.DRf())
                }, 100)
        } else this.wRf && (TimerSystem_1.TimerSystem.Remove(this.wRf), this.wRf = void 0)
    }
    DRf() {
        this.wRf && TimerSystem_1.TimerSystem.Remove(this.wRf), this.$vn?.Clear(), this.$vn = void 0, this.wRf =
            void 0, this.bRf = !1, this.RRf = 0, this.LRf = 0, this.URf(1), this.u6f?.()
    }
    URf(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]尝试设置体积云流速", ["Speed", e]);
        var t = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        t ? (t = t.GetKuroGlobalGIActor()) ? (t = t.KuroVolumeCloudGlobal?.ChildActor) ? (t.VolumeCloudSpeedMulti =
                e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]设置体积云流速完成", ["Speed", t
                    .VolumeCloudSpeedMulti
                ])) : Log_1.Log.CheckError() && Log_1.Log.Error("Weather", 79, "[天文台]获取KuroVolumeCloud失败") : Log_1
            .Log.CheckError() && Log_1.Log.Error("Weather", 79, "[天文台]获取GlobalGI Actor失败") : Log_1.Log
        .CheckError() && Log_1.Log.Error("Weather", 79, "[天文台]获取KuroGISystem失败")
    }
    lwr(e) {
        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LevelSequence, e => {
            e?.IsValid() ? (this.$vn && this.$vn.IsDirectorValid() ? this.$vn.SetSequenceData(e) : (this
                .$vn && this.$vn.Clear(), this.$vn = new SimpleLevelSequenceActor_1.default(e), this
                .$vn.AddOnFinishedCallback(this.uwa)), this.$vn.PlayLoop(!1, 0, void 0, void 0,
                new RefCompDefine_1.PlayRateStruct)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "Weather", 79, "[天文台]Sequence加载失败")
        }, 100)
    }
}
exports.ObservatoryModule = ObservatoryModule;
//# sourceMappingURL=ObservatoryModule.js.map
