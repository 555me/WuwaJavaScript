"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ObservatoryModule = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ObservatoryByAreaId_1 = require("../../../Core/Define/ConfigQuery/ObservatoryByAreaId"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    GlobalData_1 = require("../../GlobalData"),
    SimpleLevelSequenceActor_1 = require("../../LevelGamePlay/StaticScene/SimpleLevelSequenceActor"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RefCompDefine_1 = require("../../NewWorld/SceneItem/RefCompController/RefCompDefine"),
    FlowController_1 = require("../Plot/Flow/FlowController"),
    TimeOfDayController_1 = require("../TimeOfDay/TimeOfDayController"),
    TimeOfDayModel_1 = require("../TimeOfDay/TimeOfDayModel");
class ObservatoryModule {
    constructor() {
        this.BIf = !1, this.kIf = void 0, this.$vn = void 0, this.qIf = 0, this.OIf = 0, this.QEr = void 0, this.tGf = void 0, this.GIf = () => {
            this.FIf(this.qIf)
        }, this.Yht = () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]监听到Sequence停止事件, 恢复正常时间流逝", ["AccelerationPassedTime", this.OIf], ["AccelerationDuration", this.qIf]), this.NIf()
        }, this.uwa = () => {
            this.QEr?.()
        }
    }
    AccelerateTime(e, t, i, o) {
        var r;
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间流逝", ["AreaId", e]), t <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间流逝时长不合法", ["Duration", t]), !1) : !this.BIf && ((r = ObservatoryByAreaId_1.configObservatoryByAreaId.GetConfig(e)) ? (this.BIf = !0, this.qIf = t, this.OIf = 0, this.tGf = o, TimeOfDayController_1.TimeOfDayController.PauseTime(), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.PlotSequenceStarted, this.GIf), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.PlotSequenceEnd, this.Yht), FlowController_1.FlowController.StartFlowForCallback(r.FlowListName, r.FlowId, r.StateId, () => {
            this.BIf = !1, TimeOfDayController_1.TimeOfDayController.ResumeTimeScale(), this.PlayWeatherControlSequence(i)
        }), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Weather", 79, "[天文台]天气剧情配置不存在", ["AreaId", e]), !1))
    }
    PlayWeatherControlSequence(e) {
        this.QEr = e, this.lwr("/Game/Aki/Scene/InteractionLevel/Animation/3_0/TianQiKongZhiQi/TianQiKongZhiQi.TianQiKongZhiQi")
    }
    FIf(e) {
        if (this.BIf) {
            const r = ModelManager_1.ModelManager.TimeOfDayModel;
            var t = ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor.SequencePlayer,
                o = t.GetFrameRate(),
                t = t.GetFrameDuration() / (o.Numerator / o.Denominator);
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]计算Sequence播放时长(秒)", ["Duration", t]);
            let i = 1;
            0 != t && (i = e / TimeOfDayModel_1.TodDayTime.ConvertFromRealTimeSecond(t)), this.kIf && TimerSystem_1.TimerSystem.Remove(this.kIf), Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间", ["TODDuration", e], ["SequenceDuration", t], ["AccelerationFactor", i]), this.VIf(i), this.kIf = TimerSystem_1.TimerSystem.Forever(e => {
                var e = TimeOfDayModel_1.TodDayTime.ConvertFromRealTimeSecond(e * TimeUtil_1.TimeUtil.Millisecond) * i,
                    t = r.GameTime.Second + e;
                r.GameTime.Second = t, UE.KuroRenderingRuntimeBPPluginBPLibrary.SetGlobalGITime(GlobalData_1.GlobalData.World, TimeOfDayModel_1.TodDayTime.ConvertToHour(t)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间", ["TODCurSecond", r.GameTime.Second], ["PassedTime", this.OIf], ["AccelerationDuration", this.qIf], ["TODDeltaTime", e]), this.OIf += e, this.OIf > this.qIf && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间流逝结束, 恢复正常时间流逝", ["TODCurSecond", r.GameTime.Second], ["PassedTime", this.OIf], ["AccelerationDuration", this.qIf]), this.NIf())
            }, 100)
        } else this.kIf && (TimerSystem_1.TimerSystem.Remove(this.kIf), this.kIf = void 0)
    }
    NIf() {
        this.kIf && TimerSystem_1.TimerSystem.Remove(this.kIf), this.$vn?.Clear(), this.$vn = void 0, this.kIf = void 0, this.BIf = !1, this.qIf = 0, this.OIf = 0, this.VIf(1), this.tGf?.()
    }
    VIf(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]尝试设置体积云流速", ["Speed", e]);
        var t = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        t ? (t = t.GetKuroGlobalGIActor()) ? (t = t.KuroVolumeCloudGlobal?.ChildActor) ? (t.VolumeCloudSpeedMulti = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]设置体积云流速完成", ["Speed", t.VolumeCloudSpeedMulti])) : Log_1.Log.CheckError() && Log_1.Log.Error("Weather", 79, "[天文台]获取KuroVolumeCloud失败") : Log_1.Log.CheckError() && Log_1.Log.Error("Weather", 79, "[天文台]获取GlobalGI Actor失败") : Log_1.Log.CheckError() && Log_1.Log.Error("Weather", 79, "[天文台]获取KuroGISystem失败")
    }
    lwr(e) {
        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LevelSequence, e => {
            e?.IsValid() ? (this.$vn ? this.$vn.SetSequenceData(e) : (this.$vn = new SimpleLevelSequenceActor_1.default(e), this.$vn.AddOnFinishedCallback(this.uwa)), this.$vn.PlayLoop(!1, 0, void 0, void 0, new RefCompDefine_1.PlayRateStruct)) : Log_1.Log.CheckError() && Log_1.Log.Error("Weather", 79, "[天文台]Sequence加载失败")
        }, 100)
    }
}
exports.ObservatoryModule = ObservatoryModule;
//# sourceMappingURL=ObservatoryModule.js.map