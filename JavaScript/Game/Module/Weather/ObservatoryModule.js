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
    TimeOfDayController_1 = require("../TimeOfDay/TimeOfDayController"),
    TimeOfDayModel_1 = require("../TimeOfDay/TimeOfDayModel"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder");
class ObservatoryModule {
    constructor() {
        this.TRf = !1, this.bRf = void 0, this.$vn = void 0, this.wRf = 0, this.RRf = 0, this.QEr = void 0, this._6f = void 0, this.LRf = () => {
            this.PRf(this.wRf)
        }, this.Yht = () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]监听到Sequence停止事件, 恢复正常时间流逝", ["AccelerationPassedTime", this.RRf], ["AccelerationDuration", this.wRf]), this.ARf()
        }, this.uwa = () => {
            this.QEr?.()
        }
    }
    AccelerateTime(e, t, i, r) {
        var o;
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间流逝", ["AreaId", e]), t <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间流逝时长不合法", ["Duration", t]), !1) : !this.TRf && ((o = ObservatoryByAreaId_1.configObservatoryByAreaId.GetConfig(e)) ? (this.TRf = !0, this.wRf = t, this.RRf = 0, this._6f = r, TimeOfDayController_1.TimeOfDayController.PauseTime(), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.PlotSequenceStarted, this.LRf), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.PlotSequenceEnd, this.Yht), ControllerHolder_1.ControllerHolder.FlowController.StartFlowForCallback(o.FlowListName, o.FlowId, o.StateId, () => {
            this.TRf = !1, TimeOfDayController_1.TimeOfDayController.ResumeTimeScale(), this.PlayWeatherControlSequence(i)
        }), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Weather", 79, "[天文台]天气剧情配置不存在", ["AreaId", e]), !1))
    }
    PlayWeatherControlSequence(e) {
        this.QEr = e, this.lwr("/Game/Aki/Scene/InteractionLevel/Animation/3_0/TianQiKongZhiQi/TianQiKongZhiQi.TianQiKongZhiQi")
    }
    PRf(e) {
        if (this.TRf) {
            const o = ModelManager_1.ModelManager.TimeOfDayModel;
            var t = ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor.SequencePlayer,
                r = t.GetFrameRate(),
                t = t.GetFrameDuration() / (r.Numerator / r.Denominator);
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]计算Sequence播放时长(秒)", ["Duration", t]);
            let i = 1;
            0 != t && (i = e / TimeOfDayModel_1.TodDayTime.ConvertFromRealTimeSecond(t)), this.bRf && TimerSystem_1.TimerSystem.Remove(this.bRf), Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间", ["TODDuration", e], ["SequenceDuration", t], ["AccelerationFactor", i]), this.DRf(i), this.bRf = TimerSystem_1.TimerSystem.Forever(e => {
                var e = TimeOfDayModel_1.TodDayTime.ConvertFromRealTimeSecond(e * TimeUtil_1.TimeUtil.Millisecond) * i,
                    t = o.GameTime.Second + e;
                o.GameTime.Second = t, UE.KuroRenderingRuntimeBPPluginBPLibrary.SetGlobalGITime(GlobalData_1.GlobalData.World, TimeOfDayModel_1.TodDayTime.ConvertToHour(t)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间", ["TODCurSecond", o.GameTime.Second], ["PassedTime", this.RRf], ["AccelerationDuration", this.wRf], ["TODDeltaTime", e]), this.RRf += e, this.RRf > this.wRf && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 79, "[天文台]加速时间流逝结束, 恢复正常时间流逝", ["TODCurSecond", o.GameTime.Second], ["PassedTime", this.RRf], ["AccelerationDuration", this.wRf]), this.ARf())
            }, 100)
        } else this.bRf && (TimerSystem_1.TimerSystem.Remove(this.bRf), this.bRf = void 0)
    }
    ARf() {
        this.bRf && TimerSystem_1.TimerSystem.Remove(this.bRf), this.$vn?.Clear(), this.$vn = void 0, this.bRf = void 0, this.TRf = !1, this.wRf = 0, this.RRf = 0, this.DRf(1), this._6f?.()
    }
    DRf(e) {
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