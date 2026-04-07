"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponEnvInteractionAudioController = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    GlobalConfigFromCsvByName_1 = require("../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    GlobalData_1 = require("../../GlobalData"),
    DEFAULT_PLAY_AUDIO_CD = 300,
    CUT_GRASS_AUDIO_KEY = "play_interact_cyber_grass_cut",
    PLAY_AUDIO_THRESHOLD = .9,
    foliageArray = ["/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04AS.FT_Small3_Gra_04AS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04BS.FT_Small3_Gra_04BS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04CS.FT_Small3_Gra_04CS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04DS.FT_Small3_Gra_04DS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04ES.FT_Small3_Gra_04ES", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04FS.FT_Small3_Gra_04FS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/TianWenTai/Common/Foliage/FT/FT_Small3_Obs_Gra_01AS.FT_Small3_Obs_Gra_01AS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/TianWenTai/Common/Foliage/FT/FT_Small3_Obs_Gra_01BS.FT_Small3_Obs_Gra_01BS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/TianWenTai/Common/Foliage/FT/FT_Small3_Obs_Gra_01CS.FT_Small3_Obs_Gra_01CS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/TianWenTai/Common/Foliage/FT/FT_Small3_Obs_Gra_01DS.FT_Small3_Obs_Gra_01DS"];
class WeaponEnvInteractionAudioController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        if (3 === Info_1.Info.PlatformType) {
            GlobalData_1.GlobalData.BpEventManager.武器交互场景时.Remove(WeaponEnvInteractionAudioController.mbf), GlobalData_1.GlobalData.BpEventManager.武器交互场景时.Add(WeaponEnvInteractionAudioController.mbf), WeaponEnvInteractionAudioController.s_C = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroInteractionEffectSystem.StaticClass()), WeaponEnvInteractionAudioController.s_C || Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 31, "武器交互场景时: 获取 InteractionEffectSystem 失败");
            var o = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("GrassCutAudioCd"),
                o = (WeaponEnvInteractionAudioController.a_C = o ? parseFloat(o.Value) * TimeUtil_1.TimeUtil.InverseMillisecond : DEFAULT_PLAY_AUDIO_CD, GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("GrassCutAudioThreshold"));
            WeaponEnvInteractionAudioController.wqC = o ? parseFloat(o.Value) : PLAY_AUDIO_THRESHOLD, WeaponEnvInteractionAudioController.obC = UE.NewArray(UE.BuiltinString);
            for (const e of foliageArray) WeaponEnvInteractionAudioController.obC.Add(e)
        }
        return !0
    }
    static OnLeaveLevel() {
        return 3 !== Info_1.Info.PlatformType || (WeaponEnvInteractionAudioController.s_C = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroInteractionEffectSystem.StaticClass()), WeaponEnvInteractionAudioController.s_C) || Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 31, "武器交互场景时: 获取 InteractionEffectSystem 失败"), !0
    }
    static OnClear() {
        return 3 === Info_1.Info.PlatformType && (GlobalData_1.GlobalData.BpEventManager.武器交互场景时.Remove(WeaponEnvInteractionAudioController.mbf), WeaponEnvInteractionAudioController.s_C = void 0), !0
    }
}(exports.WeaponEnvInteractionAudioController = WeaponEnvInteractionAudioController).s_C = void 0, WeaponEnvInteractionAudioController.h_C = 0, WeaponEnvInteractionAudioController.a_C = 0, WeaponEnvInteractionAudioController.wqC = 0, WeaponEnvInteractionAudioController.obC = void 0, WeaponEnvInteractionAudioController.mbf = (o, e, n) => {
    WeaponEnvInteractionAudioController.s_C && WeaponEnvInteractionAudioController.s_C.IsValid() || (Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 31, "武器交互场景时: InteractionEffectSystem 无效"), WeaponEnvInteractionAudioController.s_C = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroInteractionEffectSystem.StaticClass()));
    var a = WeaponEnvInteractionAudioController.s_C.SearchInteractionFoliageArray(WeaponEnvInteractionAudioController.obC);
    let r = 0;
    for (let o = 0; o < a.Num(); o++) r += a.Get(o);
    WeaponEnvInteractionAudioController.s_C.GrassCutReadBack > WeaponEnvInteractionAudioController.wqC && Time_1.Time.PlayerTime - WeaponEnvInteractionAudioController.h_C > WeaponEnvInteractionAudioController.a_C && 0 < r && (WeaponEnvInteractionAudioController.h_C = Time_1.Time.PlayerTime, AudioSystem_1.AudioSystem.PostEvent(CUT_GRASS_AUDIO_KEY, new UE.TransformDouble(o)), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 31, "武器交互场景时: 播放割草音频", ["originPoint", o?.ToString()], ["id", n], ["GrassCut", WeaponEnvInteractionAudioController.s_C.GrassCutReadBack])
};
//# sourceMappingURL=WeaponEnvInteractionAudioController.js.map