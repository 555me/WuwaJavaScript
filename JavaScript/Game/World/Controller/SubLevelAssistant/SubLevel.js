"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubLevel = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    Platform_1 = require("../../../../Launcher/Platform/Platform"),
    GlobalData_1 = require("../../../GlobalData"),
    GameModePromise_1 = require("../../Define/GameModePromise"),
    LoadLevelDefine_1 = require("../../Define/LoadLevelDefine");
class SubLevel {
    constructor(e, i) {
        this.Path = e, this.VisibleAfterLoad = i, this.LoadState = 0, this.Level = void 0, this.LinkId = 0, this
            .UnLoadLinkId = 0, this.DependOnBeginPlayLogic = !1, this.LoadPromise = new GameModePromise_1
            .GameModePromise, this.UnLoadPromise = new GameModePromise_1.GameModePromise, this.Yz1 = !1, this.Pd1 =
            void 0, this.xd1 = void 0, this.Ud1 = e => {
                e === this.LinkId && this.Pd1?.SetResult(!0)
            }, this.xd1 = (0, puerts_1.toManualReleaseDelegate)(this.Ud1), this.Path.includes("_Audio") && (this
                .DependOnBeginPlayLogic = !0)
    }
    get LoadVisibleParam() {
        return !this.DependOnBeginPlayLogic || this.VisibleAfterLoad
    }
    get IsVisible() {
        return this.DependOnBeginPlayLogic ? this.Level?.IsLevelVisible() ?? !1 : this.Yz1
    }
    Dispose() {
        this.Pd1?.IsPending() && this.Pd1?.SetResult(!1), this.Pd1 = void 0, UE.KuroSubLevelVisibleSubsystem
            .GetSubSystem(GlobalData_1.GlobalData.GameInstance)
            .RemoveLevel(this.LinkId), (this.Level = void 0, puerts_1.releaseManualReleaseDelegate)(this.Ud1)
    }
    async OnLevelLoad(e) {
        var i;
        e ? (this.Level = e, this.Yz1 = this.LoadVisibleParam, this.DependOnBeginPlayLogic || (e = e
                .GetLoadedLevel(), (i = UE.KuroSubLevelVisibleSubsystem.GetSubSystem(GlobalData_1.GlobalData
                    .GameInstance))
                .AddLevel(this.LinkId, e), i.SetOneFrameExecuteCount(Platform_1.Platform.IsPcPlatform() ?
                    LoadLevelDefine_1.PC_ONEFRAME_MAXSET_COUNT : LoadLevelDefine_1.MOBILE_ONEFRAME_MAXSET_COUNT
                    ), await this.SetLevelVisible(this.VisibleAfterLoad, "OnLevelLoad", !1)), this.LoadState =
            2) : Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 3, "SubLevelController:加载的子关卡不存在", [
            "LinkId", this.LinkId
        ], ["Level", this.Path]), this.LoadPromise.SetResult(!0)
    }
    async SetLevelVisible(e, i, t = !0) {
        this.Level && this.Level.IsLevelLoaded() ? (t && 1 === this.LoadState && await this.LoadPromise.Promise,
                this.DependOnBeginPlayLogic ? await this.zz1(this.Level, e, i) : await this.Jz1(e, i)) : Log_1.Log
            .CheckError() && Log_1.Log.Error("GameMode", 18, "SetLevelVisible:失败,Level未加载完毕", ["path", this.Path], [
                "LinkId", this.LinkId
            ], ["bVisible", e], ["reason", i])
    }
    async zz1(e, i, t) {
        var s = e.IsLevelVisible();
        if (s !== i) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameMode", 18, "SetLevelVisibleWithBeginPlay:开始", ["path",
                this.Path
            ], ["LinkId", this.LinkId], ["bVisible", i], ["reason", t]);
            const a = new CustomPromise_1.CustomPromise;
            var s = () => {
                    a.SetResult(!0)
                },
                o = i ? e.OnLevelShown : e.OnLevelHidden;
            o.Add(s), e.SetShouldBeVisible(i), await a.Promise, o.Remove(s), this.Yz1 = i, Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("GameMode", 18, "SetLevelVisibleWithBeginPlay:结束", ["path", this.Path], ["LinkId",
                    this.LinkId
                ], ["bVisible", i], ["reason", t])
        }
    }
    async Jz1(e, i) {
        var t;
        this.Yz1 !== e && (this.Yz1 = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameMode", 18,
            "SetLevelVisibleNoBeginPlay:开始", ["path", this.Path], ["LinkId", this.LinkId], ["bVisible", e],
            ["reason", i]), t = UE.KuroSubLevelVisibleSubsystem.GetSubSystem(GlobalData_1.GlobalData
            .GameInstance), this.Pd1 = new CustomPromise_1.CustomPromise, t = t.SetLevelActorsVisible(this
            .LinkId, e, this.xd1), await this.Pd1.Promise, t || Log_1.Log.CheckError() && Log_1.Log.Error(
            "GameMode", 18, "SetLevelVisibleNoBeginPlay:失败,Actors为空", ["path", this.Path], ["LinkId", this
                .LinkId
            ], ["bVisible", e], ["reason", i]), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("GameMode", 18,
            "SetLevelVisibleNoBeginPlay:结束", ["path", this.Path], ["LinkId", this.LinkId], ["bVisible", e], [
                "reason", i
            ])
    }
}
exports.SubLevel = SubLevel;
//# sourceMappingURL=SubLevel.js.map
