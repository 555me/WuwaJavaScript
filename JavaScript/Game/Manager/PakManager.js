"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PakManager = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    MultiTextLang_1 = require("../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../Core/Timer/TimerSystem"),
    VideoResUpdate_1 = require("../../Launcher/DiffPatch/Update/VideoResUpdate"),
    AppUtil_1 = require("../../Launcher/Update/AppUtil"),
    PakKeyUpdate_1 = require("../../Launcher/Update/PakKeyUpdate"),
    ConfirmBoxDefine_1 = require("../Module/ConfirmBox/ConfirmBoxDefine"),
    LoginDefine_1 = require("../Module/Login/Data/LoginDefine"),
    LoginController_1 = require("../Module/Login/LoginController"),
    ControllerHolder_1 = require("./ControllerHolder");
class PakManager {
    static Init() {
        void 0 !== PakManager.xBe && (TimerSystem_1.GameplayTimerSystem.Remove(PakManager.xBe), PakManager.xBe =
            void 0), UE.KuroPakKeyLibrary.BindPakMountedCallback((0, puerts_1.toManualReleaseDelegate)(
            PakManager.Upm)), PakManager.vih(), PakManager.Mih()
    }
    static TestPakMounted() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 21, "测试Pak挂载");
        var e = UE.KuroLauncherLibrary.GameSavedDir() + "Saved/Paks/pakchunk103-WindowsNoEditor.pak";
        UE.KuroPakMountStatic.MountPak(e, 9999)
    }
    static vih() {
        var e;
        PakKeyUpdate_1.PakKeyUpdate.NeedExtPakKeys && 0 < PakKeyUpdate_1.PakKeyUpdate.UpdateCheckInterval && (e =
            1e3 * PakKeyUpdate_1.PakKeyUpdate.UpdateCheckInterval, PakManager.xBe = TimerSystem_1
            .GameplayTimerSystem.Forever(() => {
                PakKeyUpdate_1.PakKeyUpdate.CheckPakKey(void 0, void 0)
                    .catch(e => {}), VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() && PakKeyUpdate_1
                    .PakKeyUpdate.CheckVideoPakKey(void 0, void 0)
                    .catch(e => {})
            }, e, 1, void 0, void 0, !1))
    }
    static Mih() {
        void 0 !== PakManager.Sih && (TimerSystem_1.GameplayTimerSystem.Remove(PakManager.Sih), PakManager.Sih =
            void 0), 0 < PakManager.yih && (PakManager.Sih = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            PakManager.Eih()
        }, PakManager.yih, 1, void 0, void 0, !1))
    }
    static Eih() {
        var e, a;
        UE.KuroPakMountStatic.IsSha1CheckWorking() || (0 < (e = UE.KuroPakMountStatic.GetSha1CheckFailedCount()) ? (
                Log_1.Log.CheckError() && Log_1.Log.Error("ErrorCode", 21, "文件Sha1校验失败", ["Count", e]), e =
                new ConfirmBoxDefine_1.ConfirmBoxDataNew(33), a = MultiTextLang_1.configMultiTextLang
                .GetLocalTextNew("ResourceVerificationFailed_Text"), e.SetTextArgs(a), e.FunctionMap.set(1,
                () => {
                        PakManager.Iih()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) :
            void 0 !== PakManager.Sih && (TimerSystem_1.GameplayTimerSystem.Remove(PakManager.Sih), PakManager
                .Sih = void 0))
    }
    static Iih() {
        LoginController_1.LoginController.LogLoginProcessLink(LoginDefine_1.ELoginStatus.PatchVerifyFail), UE
            .KuroPakMountStatic.UnmountAllPaks(), UE.KuroPakMountStatic.DeleteSha1CheckFailedFiles(), AppUtil_1
            .AppUtil.QuitGame("Pak")
    }
    static Clear() {
        void 0 !== PakManager.Sih && (TimerSystem_1.GameplayTimerSystem.Remove(PakManager.Sih), PakManager.Sih =
                void 0), (0, puerts_1.releaseManualReleaseDelegate)(PakManager.Upm), UE.KuroPakKeyLibrary
            .UnbindPakMountedCallback()
    }
}(exports.PakManager = PakManager)
.xBe = void 0, PakManager.Sih = void 0, PakManager.yih = 6e4, PakManager.Upm = e => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 21, "Pak挂载", ["Filename", e]), (0, MultiTextLang_1
        .ClearMultiTextLangStatementIdsAndCache)()
};
//# sourceMappingURL=PakManager.js.map
