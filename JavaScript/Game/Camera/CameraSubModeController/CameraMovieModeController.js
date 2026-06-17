"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CameraMovieModeController = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    Global_1 = require("../../Global"),
    SimpleLevelSequenceActor_1 = require("../../LevelGamePlay/StaticScene/SimpleLevelSequenceActor"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CameraSubModeController_1 = require("./CameraSubModeController"),
    MOVIE_CAMER_CONFIG_PATH = "/Game/Aki/Data/Camera/DT_MovieCameraConfigList.DT_MovieCameraConfigList",
    SPECIAL_MOVIE_CAMER_CONFIG_PATH =
    "/Game/Aki/Data/Camera/DT_SpecialMovieCameraConfigList.DT_SpecialMovieCameraConfigList",
    MOVIE_CONFIG_DA_PATH = "/Game/Aki/Data/Camera/DA_MovieCameraConfig.DA_MovieCameraConfig",
    INVALID_GAMEPLAYTAGID = -1,
    CAMERA_TAG = new UE.FName("SequenceCamera"),
    movieModeTagList = [589104572];
class MovieCameraConfig {
    constructor() {
        this.SmoothFactor = 10, this.SmoothDelta = 0
    }
    Init(i) {
        this.SmoothFactor = i.ZSmoothFactor, this.SmoothDelta = i.ZSmoothDelta
    }
}
class CameraMovieModeController extends CameraSubModeController_1.CameraSubModeController {
    constructor() {
        super(...arguments), this.tZ = !1, this.xL0 = void 0, this.Lo = void 0, this.Hff = !1, this.jff =
            void 0, this.$ff = "", this.vkf = void 0, this.Wff = void 0, this.FMf = void 0, this.Cnf = !1, this
            .pnf = void 0, this.vnf = "", this.ynf = -1, this.ilf = void 0, this.Snf = void 0, this.ykf = [],
            this.Mnf = [], this.Enf = new Map, this.Inf = new Map, this.bnf = -1, this.Rnf = -1, this.wnf =
            void 0, this.Tnf = 0, this.Skf = new Map, this.Lnf = INVALID_GAMEPLAYTAGID, this.Pnf = void 0, this
            .Anf = void 0, this.cz = Vector_1.Vector.Create(), this.gme = Vector_1.Vector.Create(), this.fz =
            Vector_1.Vector.Create(), this.cie = Rotator_1.Rotator.Create(), this.fme = Rotator_1.Rotator
            .Create(), this.pme = Rotator_1.Rotator.Create(), this.Dnf = -1, this.Mkf = i => {
                i && (this.xnf(), 4 !== this.Tnf) && this.NMf()
            }, this.Unf = () => {
                this.xnf(), 4 !== this.Tnf && this.NMf()
            }, this.knf = () => {
                this.qnf(), 4 !== this.Tnf && this.NMf()
            }
    }
    OnStart(i) {
        this.tZ = !0, this.xL0 = i
    }
    async Vi(i) {
        if (!this.Lo) {
            const e = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_MovieCameraConfig_C", () => {
                ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.BP_MovieCameraConfig_C, i => {
                    i ? (this.Lo || (this.Lo = new MovieCameraConfig), this.Lo.Init(i), e
                        .SetResult(i)) : e.SetResult(void 0)
                })
            }), e.Promise
        }
    }
    async PlaySpecialMovieCamera(i, e = void 0) {
        var t, s;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头][特殊]请求播放, 设置DT表RowName", ["RowName", i]),
            await this.Vi(MOVIE_CONFIG_DA_PATH), this.vkf && (this.Skf.delete(this.vkf), this.vkf = void 0),
            this.Wff = e, this.Tnf = 1, this.jff ? (this.Gnf(), (e = DataTableUtil_1.DataTableUtil
                .GetDataTableRow(this.jff, i)) ? (this.Tnf = 3, 2 === (this.vkf = e)
                .Type && (t = e.SequenceSetting?.SequenceAsset.ToAssetPathName() ?? "", (s = await this.Ekf(
                    t)) ? this.Skf.set(e, s) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57,
                    "[电影镜头][特殊]Sequence镜头类型配置错误", ["assetPath", t])), 4 === this.GetCurrentPlayState() ?
                this.Wff?.(!1) : (this.U_g(), s = this.Qff(e), this.Wff?.(s))) : (Log_1.Log.CheckError() &&
                Log_1.Log.Error("Camera", 57, "[电影镜头][特殊]Invalid MovieCameraConfigItem", [
                    "movieCameraConfigKey", i
                ]), this.Wff?.(!1))) : (this.$ff = i, this.Kff())
    }
    Kff() {
        this.jff || this.Hff || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头][特殊]开始异步加载DT表"),
            this.Hff = !0, ResourceSystem_1.ResourceSystem.LoadAsync(SPECIAL_MOVIE_CAMER_CONFIG_PATH, UE
                .DataTable, i => {
                    this.Hff = !1, i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57,
                            "[电影镜头][特殊]异步加载DT表成功"), this.jff = i, this.$ff && this
                        .PlaySpecialMovieCamera(this.$ff, this.Wff)) : (Log_1.Log.CheckError() && Log_1
                        .Log.Error("Camera", 57, "[电影镜头][特殊]异步加载DT表失败"), this.Wff?.(!1))
                }))
    }
    async PlayMovieCamera(i, e = -1, t = void 0) {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]请求播放, 设置DT表RowName", ["RowName", i],
                ["初始出播索引", e]), await this.Vi(MOVIE_CONFIG_DA_PATH), 0 < this.ykf.length) {
            for (const C of this.ykf) this.Skf.delete(C);
            this.ykf.length = 0
        }
        if (this.Tnf = 1, this.pnf) {
            this.Gnf();
            var s = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.pnf, i);
            if (s)
                if (0 === s.MovieCameraConfigItemList.Num()) Log_1.Log.CheckError() && Log_1.Log.Error("Camera",
                    57, "[电影镜头]Empty MovieCameraConfig", ["movieCameraConfigKey", i]), this.ilf?.(!1);
                else {
                    this.Tnf = 2, this.Snf = s, this.vnf = i, this.ynf = e, this.ykf.length = 0, this.Mnf
                        .length = 0, this.Enf.clear(), this.Inf.clear();
                    var a = [],
                        h = [];
                    for (let i = 0; i < this.Snf.MovieCameraConfigItemList.Num(); i++) {
                        var o = this.Snf.MovieCameraConfigItemList.Get(i);
                        2 === o.Type && (o = o.SequenceSetting.SequenceAsset?.ToAssetPathName()) && (a.push(this
                            .Ekf(o)), h.push(i))
                    }
                    var r = await Promise.all(a);
                    for (let i = 0; i < this.Snf.MovieCameraConfigItemList.Num(); i++) {
                        var _ = this.Snf.MovieCameraConfigItemList.Get(i);
                        switch (this.ykf.push(_), _.Type) {
                            case 2: {
                                const l = _.SequenceSetting.SequenceAsset?.ToAssetPathName();
                                var n = r.find(i => i && l.endsWith(i.GetName()));
                                n && n.HasBindingTag(CAMERA_TAG, !0) ? (this.Enf.set(i, this.Mnf.length), this
                                        .Inf.set(this.Mnf.length, i), this.Mnf.push(i), this.Skf.set(_, n)) :
                                    Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57,
                                        "[电影镜头]Sequence镜头类型配置错误", ["index", i]);
                                break
                            }
                            case 1:
                                GameplayTagUtils_1.GameplayTagUtils.IsValidTag(_.FightSubCameraSetting
                                        .FightSubCameraTag) ? (this.Enf.set(i, this.Mnf.length), this.Inf.set(
                                        this.Mnf.length, i), this.Mnf.push(i)) : Log_1.Log.CheckError() && Log_1
                                    .Log.Error("Camera", 57, "[电影镜头]Fight镜头类型配置错误", ["index", i]);
                                break;
                            default:
                                Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]不支持的配置类型", [
                                    "Type", _.Type
                                ])
                        }
                    }
                    if (4 === this.GetCurrentPlayState()) this.ilf?.(!1);
                    else {
                        let i = !0;
                        i = -1 !== this.ynf ? this.Dnf < 0 ? this.Fnf(this.ynf) : this.Fnf(this.Dnf) : 2 ===
                            this.Snf.MovieCameraSwitchType ? this.Bnf() : this.NMf(), this.U_g(), this.ilf?.(i)
                    }
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Invalid MovieCameraConfig", [
                "movieCameraConfigKey", i
            ]), this.ilf?.(!1)
        } else this.vnf = i, this.ynf = e, this.ilf = t, this.Onf()
    }
    Onf() {
        this.pnf || this.Cnf || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]开始异步加载DT表"),
            this.Cnf = !0, ResourceSystem_1.ResourceSystem.LoadAsync(MOVIE_CAMER_CONFIG_PATH, UE.DataTable,
                i => {
                    i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]异步加载DT表成功"), this
                        .pnf = i, this.vnf && this.PlayMovieCamera(this.vnf, this.ynf, this.ilf)) : (
                        Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]异步加载DT表失败"), this
                        .ilf?.(!1))
                }))
    }
    async Ekf(e) {
        if (e && !StringUtils_1.StringUtils.IsNothing(e)) {
            const t = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LevelSequence, i => {
                i ? t.SetResult(i) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57,
                    "[电影镜头]Sequence资源加载失败", ["Path", e]), t.SetResult(void 0))
            }), t.Promise
        }
    }
    Nnf(i) {
        var e;
        this.Gnf(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]播放Sequence镜头", ["Index", this
                .bnf
            ], ["CacheIndex", this.Rnf], ["Tip", this.GetCurrentPlayCameraConfigItem()
                ?.Tip ?? "None"
            ], ["sequence", i?.SequenceAsset?.ToAssetPathName() ?? "None"]), Global_1.Global.BaseCharacter ? (
                this.cz.FromUeVector(i.BindTargetSetting.AttachLocationOffset), this.cie.FromUeRotator(i
                    .BindTargetSetting.AttachRotatorOffset), this.gme.FromUeVector(i.BindTargetSetting
                    .SpecificLocationOffset), this.fme.FromUeRotator(i.BindTargetSetting.SpecificRotatorOffset),
                this.fz.FromUeVector(i.BindTargetSetting.WorldLocation), this.pme.FromUeRotator(i
                    .BindTargetSetting.WorldRotation), (e = this.Skf.get(this
            .GetCurrentPlayCameraConfigItem())) ? (this.Anf = new SimpleLevelSequenceActor_1.default(e), this
                    .Anf.PlaySequence(new SimpleLevelSequenceActor_1.DefaultLevelSequencePlayParam(i
                        .BlendInTime, i.BlendOutTime, this.Lo.SmoothFactor, this.Lo.SmoothDelta,
                        new SimpleLevelSequenceActor_1.BindTargetSetting(i.BindTargetSetting.BindTargetType,
                            i.BindTargetSetting.AttachSocketName, this.cz, this.cie, this.gme, this.fme,
                            this.fz, this.pme), new SimpleLevelSequenceActor_1.FollowTargetSetting(i
                            .FollowTargetSetting.IsFollowTarget, 0 === i.FollowTargetSetting.FollowType, i
                            .FollowTargetSetting.PitchFollowSpeed, 1 === i.FollowTargetSetting.FollowType, i
                            .FollowTargetSetting.FollowSpeed, 2 === i.FollowTargetSetting.FollowType, i
                            .FollowTargetSetting.AngleFollowSpeed), Global_1.Global.BaseCharacter)), this.Anf
                    .AddOnFinishedCallback(this.Unf), this.Anf.AddOnStopCallback(this.Mkf)) : (Log_1.Log
                    .CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Sequence镜头播放失败,不应出现此情况"), this.Gnf())
                ) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Sequence镜头播放失败", [
                "Global.BaseCharacter", !!Global_1.Global.BaseCharacter
            ])
    }
    Vnf(i) {
        this.Gnf(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]播放Fight镜头", ["Index", this
            .bnf
        ], ["CacheIndex", this.Rnf], ["Tip", this.GetCurrentPlayCameraConfigItem()
            ?.Tip ?? "None"
        ], ["Tag", i?.FightSubCameraTag?.TagName ?? "没有Tag"], ["TimeLength", i?.TimeLength ?? -1]);
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(e) ? i && Global_1.Global
            .BaseCharacter ? (ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(e, i
                    .FightSubCameraTag.TagId), this.Lnf = i.FightSubCameraTag.TagId, this.Pnf = TimerSystem_1
                .FlowTimeTimerSystem.Delay(this.knf, i.TimeLength * MathUtils_1.MathUtils.SecondToMillisecond)
                ) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Fight镜头播放失败", [
                "sequenceSetting", !!i
            ], ["Global.BaseCharacter", !!Global_1.Global.BaseCharacter]) : Log_1.Log.CheckError() && Log_1.Log
            .Error("Camera", 57, "[电影镜头]Fight镜头播放失败, 因为没有玩家队伍")
    }
    PauseMovieCamera() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]暂停播放电影镜头"), this.Pnf?.Valid() &&
            TimerSystem_1.FlowTimeTimerSystem.Pause(this.Pnf), this.Anf && this.Anf.Pause()
    }
    ResumeMovieCamera() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]继续播放电影镜头"), this.Pnf?.Valid() &&
            TimerSystem_1.FlowTimeTimerSystem.Resume(this.Pnf), this.Anf && this.Anf.Resume()
    }
    NMf() {
        if (!this.Snf) return this.StopMovieCamera(void 0, "[电影镜头]没有常规电影镜头数据,停止电影镜头"), !1;
        if (!this.o1h()) return !1;
        switch (this.Tnf = 2, this.Snf.MovieCameraSwitchType) {
            case 0:
                return this.Bnf();
            case 1:
            case 2:
                return this.VMf();
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]未支持的播放模式", ["Type", this
                    .Snf.MovieCameraSwitchType
                ]), !1
        }
    }
    Bnf() {
        var i, e;
        return !(this.Mnf.length <= 0 || (i = Math.round(MathUtils_1.MathUtils.GetRandomFloatNumber(0, this.Mnf
                .length - 1)), e = this.Inf.has(i) ? this.Inf.get(i) : -1, Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Camera", 57, "[电影镜头]随机播放电影镜头", ["index", e], ["cacheIndex", i]), this.Enf
            .has(this.Dnf) ? this.Hnf(this.Dnf, this.Enf.get(this.Dnf)) : this.Hnf(e, i), 0))
    }
    VMf() {
        var i, e;
        return !(this.Mnf.length <= 0 || (i = -1 === this.Rnf ? 0 : (this.Rnf + 1) % this.Mnf.length, e = this
            .Inf.has(i) ? this.Inf.get(i) : -1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57,
                "[电影镜头]顺序播放电影镜头", ["index", e], ["cacheIndex", i]), this.Enf.has(this.Dnf) ? this.Hnf(
                this.Dnf, this.Enf.get(this.Dnf)) : this.Hnf(e, i), 0))
    }
    Fnf(i) {
        var e;
        return this.Enf.has(i) ? (e = this.Enf.get(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57,
            "[电影镜头]指定播放电影镜头", ["index", i], ["cacheIndex", e]), this.Hnf(i, e)) : (Log_1.Log.CheckError() &&
            Log_1.Log.Error("Camera", 57, "[电影镜头]使用DT表的索引播放电影镜头失败", ["index", i]), !1)
    }
    Hnf(i, e) {
        if (this.Gnf(), e < 0 || e >= this.Mnf.length) return Log_1.Log.CheckError() && Log_1.Log.Error(
            "Camera", 57, "[电影镜头]使用缓存的索引播放电影镜头失败", ["index", i], ["cacheIndex", e], ["cacheLength", this
                .Mnf.length
            ]), !1;
        switch (this.bnf = i, this.Rnf = e, this.wnf = this.ykf[this.Mnf[e]], this.wnf.Type) {
            case 2:
                this.Nnf(this.wnf.SequenceSetting);
                break;
            case 1:
                this.Vnf(this.wnf.FightSubCameraSetting)
        }
        return !0
    }
    Qff(i) {
        if (this.Gnf(), !i) return !1;
        switch (this.FMf = i, this.FMf.Type) {
            case 2:
                this.Nnf(this.FMf.SequenceSetting);
                break;
            case 1:
                this.Vnf(this.FMf.FightSubCameraSetting)
        }
        return !0
    }
    StopMovieCamera(i = void 0, e = "") {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]停止播放", ["reason", e]), this.x_g(), this
            .Tnf = 4, this.Gnf(), this.Hff = !1, this.jff = void 0, this.$ff = "", this.vkf = void 0, this.FMf =
            void 0, this.Wff = void 0, this.FMf = void 0, this.Cnf = !1, this.pnf = void 0, this.vnf = "", this
            .ynf = -1, this.ilf = void 0, this.Snf = void 0, this.ykf.length = 0, this.Mnf.length = 0, this.Enf
            .clear(), this.Inf.clear(), this.bnf = -1, this.Rnf = -1, this.wnf = void 0, this.Skf.clear(), this
            .Lnf = INVALID_GAMEPLAYTAGID, this.Pnf = void 0, this.Anf = void 0, i?.(!0)
    }
    Gnf() {
        this.xnf(), this.qnf()
    }
    xnf() {
        this.o1h() && this.Anf && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57,
            "[电影镜头]停止播放Sequence镜头1", ["index", this.bnf], ["cacheIndex", this.Rnf], ["Tip", this
                .GetCurrentPlayCameraConfigItem()
                ?.Tip ?? "None"
            ], ["sequence", this.GetCurrentPlayCameraConfigItem()
                ?.SequenceSetting?.SequenceAsset?.ToAssetPathName() ?? "None"
            ]), this.Anf.StopSequence(), this.Anf = void 0)
    }
    qnf() {
        var i;
        this.o1h() && this.Lnf !== INVALID_GAMEPLAYTAGID && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera",
                57, "[电影镜头]停止播放Fight镜头", ["Index", this.bnf], ["CacheIndex", this.Rnf], ["Tip", this
                    .GetCurrentPlayCameraConfigItem()
                    ?.Tip ?? "None"
                ], ["Tag", this.GetCurrentPlayCameraConfigItem()
                    ?.FightSubCameraSetting?.FightSubCameraTag?.TagName ?? "没有Tag"
                ], ["TimeLength", this.GetCurrentPlayCameraConfigItem()
                    ?.FightSubCameraSetting?.TimeLength ?? -1
                ]), i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), ControllerHolder_1
            .ControllerHolder.FormationDataController?.IsPlayerExist(i)) && (this.Pnf?.Valid() && (
                TimerSystem_1.FlowTimeTimerSystem.Remove(this.Pnf), this.Pnf = void 0), ControllerHolder_1
            .ControllerHolder.FormationDataController.RemovePlayerTag(i, this.Lnf), this.xL0.FightCamera
            .LogicComponent.ForceTickOutSide(), this.Lnf = INVALID_GAMEPLAYTAGID)
    }
    GetCurrentPlayState() {
        return this.Tnf
    }
    GetCurrentPlayCameraIndex() {
        return this.bnf
    }
    GetCurrentPlayCameraCacheIndex() {
        return this.Rnf
    }
    GetCurrentPlayCameraConfigItem() {
        return 3 === this.Tnf ? this.FMf : this.wnf
    }
    IsPlayingSpecialMovieCamera(i) {
        return 3 === this.Tnf && this.$ff === i
    }
    o1h() {
        return this.tZ
    }
    U_g() {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        if (ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(i))
            for (const e of movieModeTagList) ControllerHolder_1.ControllerHolder.FormationDataController
                .HasPlayerTag(i, e, !0) || ControllerHolder_1.ControllerHolder.FormationDataController
                .AddPlayerTag(i, e)
    }
    x_g() {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        if (ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(i))
            for (const e of movieModeTagList) ControllerHolder_1.ControllerHolder.FormationDataController
                .HasPlayerTag(i, e, !0) && ControllerHolder_1.ControllerHolder.FormationDataController
                .RemovePlayerTag(i, e)
    }
    OnEnd() {
        this.StopMovieCamera(void 0, "系统销毁,停止电影镜头"), this.tZ = !1
    }
}
exports.CameraMovieModeController = CameraMovieModeController;
//# sourceMappingURL=CameraMovieModeController.js.map
