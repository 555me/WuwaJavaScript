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
    SPECIAL_MOVIE_CAMER_CONFIG_PATH = "/Game/Aki/Data/Camera/DT_SpecialMovieCameraConfigList.DT_SpecialMovieCameraConfigList",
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
        super(...arguments), this.tZ = !1, this.Lo = void 0, this.Ldf = !1, this.Pdf = void 0, this.Adf = "", this.WLf = void 0, this.Ddf = void 0, this.gvf = void 0, this.Wif = !1, this.Qif = void 0, this.Kif = "", this.Xif = -1, this.msf = void 0, this.Yif = void 0, this.QLf = [], this.zif = [], this.Jif = new Map, this.Zif = new Map, this.trf = -1, this.irf = -1, this.rrf = void 0, this.erf = 0, this.KLf = new Map, this.orf = INVALID_GAMEPLAYTAGID, this.nrf = void 0, this.srf = void 0, this.cz = Vector_1.Vector.Create(), this.gme = Vector_1.Vector.Create(), this.fz = Vector_1.Vector.Create(), this.cie = Rotator_1.Rotator.Create(), this.fme = Rotator_1.Rotator.Create(), this.pme = Rotator_1.Rotator.Create(), this.arf = -1, this.XLf = i => {
            i && (this.lrf(), 4 !== this.erf) && this.Cvf()
        }, this.hrf = () => {
            this.lrf(), 4 !== this.erf && this.Cvf()
        }, this.urf = () => {
            this.crf(), 4 !== this.erf && this.Cvf()
        }
    }
    OnStart() {
        this.tZ = !0
    }
    async Vi(i) {
        if (!this.Lo) {
            const e = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_MovieCameraConfig_C", () => {
                ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.BP_MovieCameraConfig_C, i => {
                    i ? (this.Lo || (this.Lo = new MovieCameraConfig), this.Lo.Init(i), e.SetResult(i)) : e.SetResult(void 0)
                })
            }), e.Promise
        }
    }
    async PlaySpecialMovieCamera(i, e = void 0) {
        var t, s;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头][特殊]请求播放, 设置DT表RowName", ["RowName", i]), await this.Vi(MOVIE_CONFIG_DA_PATH), this.WLf && (this.KLf.delete(this.WLf), this.WLf = void 0), this.Ddf = e, this.erf = 1, this.Pdf ? (this.mrf(), (e = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.Pdf, i)) ? (this.erf = 3, 2 === (this.WLf = e).Type && (t = e.SequenceSetting?.SequenceAsset.ToAssetPathName() ?? "", (s = await this.YLf(t)) ? this.KLf.set(e, s) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头][特殊]Sequence镜头类型配置错误", ["assetPath", t])), 4 === this.GetCurrentPlayState() ? this.Ddf?.(!1) : (this.EXf(), s = this.Udf(e), this.Ddf?.(s))) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头][特殊]Invalid MovieCameraConfigItem", ["movieCameraConfigKey", i]), this.Ddf?.(!1))) : (this.Adf = i, this.xdf())
    }
    xdf() {
        this.Pdf || this.Ldf || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头][特殊]开始异步加载DT表"), this.Ldf = !0, ResourceSystem_1.ResourceSystem.LoadAsync(SPECIAL_MOVIE_CAMER_CONFIG_PATH, UE.DataTable, i => {
            this.Ldf = !1, i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头][特殊]异步加载DT表成功"), this.Pdf = i, this.Adf && this.PlaySpecialMovieCamera(this.Adf, this.Ddf)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头][特殊]异步加载DT表失败"), this.Ddf?.(!1))
        }))
    }
    async PlayMovieCamera(i, e = -1, t = void 0) {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]请求播放, 设置DT表RowName", ["RowName", i], ["初始出播索引", e]), await this.Vi(MOVIE_CONFIG_DA_PATH), 0 < this.QLf.length) {
            for (const C of this.QLf) this.KLf.delete(C);
            this.QLf.length = 0
        }
        if (this.erf = 1, this.Qif) {
            this.mrf();
            var s = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.Qif, i);
            if (s)
                if (0 === s.MovieCameraConfigItemList.Num()) Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Empty MovieCameraConfig", ["movieCameraConfigKey", i]), this.msf?.(!1);
                else {
                    this.erf = 2, this.Yif = s, this.Kif = i, this.Xif = e, this.QLf.length = 0, this.zif.length = 0, this.Jif.clear(), this.Zif.clear();
                    var a = [],
                        h = [];
                    for (let i = 0; i < this.Yif.MovieCameraConfigItemList.Num(); i++) {
                        var o = this.Yif.MovieCameraConfigItemList.Get(i);
                        2 === o.Type && (o = o.SequenceSetting.SequenceAsset?.ToAssetPathName()) && (a.push(this.YLf(o)), h.push(i))
                    }
                    var r = await Promise.all(a);
                    for (let i = 0; i < this.Yif.MovieCameraConfigItemList.Num(); i++) {
                        var _ = this.Yif.MovieCameraConfigItemList.Get(i);
                        switch (this.QLf.push(_), _.Type) {
                            case 2: {
                                const l = _.SequenceSetting.SequenceAsset?.ToAssetPathName();
                                var n = r.find(i => i && l.endsWith(i.GetName()));
                                n && n.HasBindingTag(CAMERA_TAG, !0) ? (this.Jif.set(i, this.zif.length), this.Zif.set(this.zif.length, i), this.zif.push(i), this.KLf.set(_, n)) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Sequence镜头类型配置错误", ["index", i]);
                                break
                            }
                            case 1:
                                GameplayTagUtils_1.GameplayTagUtils.IsValidTag(_.FightSubCameraSetting.FightSubCameraTag) ? (this.Jif.set(i, this.zif.length), this.Zif.set(this.zif.length, i), this.zif.push(i)) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Fight镜头类型配置错误", ["index", i]);
                                break;
                            default:
                                Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]不支持的配置类型", ["Type", _.Type])
                        }
                    }
                    if (4 === this.GetCurrentPlayState()) this.msf?.(!1);
                    else {
                        let i = !0; - 1 !== this.Xif ? i = this.arf < 0 ? this.frf(this.Xif) : this.frf(this.arf) : this.Cvf(), this.EXf(), this.msf?.(i)
                    }
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Invalid MovieCameraConfig", ["movieCameraConfigKey", i]), this.msf?.(!1)
        } else this.Kif = i, this.Xif = e, this.msf = t, this.drf()
    }
    drf() {
        this.Qif || this.Wif || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]开始异步加载DT表"), this.Wif = !0, ResourceSystem_1.ResourceSystem.LoadAsync(MOVIE_CAMER_CONFIG_PATH, UE.DataTable, i => {
            i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]异步加载DT表成功"), this.Qif = i, this.Kif && this.PlayMovieCamera(this.Kif, this.Xif, this.msf)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]异步加载DT表失败"), this.msf?.(!1))
        }))
    }
    async YLf(e) {
        if (e && !StringUtils_1.StringUtils.IsNothing(e)) {
            const t = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LevelSequence, i => {
                i ? t.SetResult(i) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Sequence资源加载失败", ["Path", e]), t.SetResult(void 0))
            }), t.Promise
        }
    }
    grf(i) {
        var e;
        this.mrf(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]播放Sequence镜头", ["Index", this.trf], ["CacheIndex", this.irf], ["Tip", this.GetCurrentPlayCameraConfigItem()?.Tip ?? "None"], ["sequence", i?.SequenceAsset?.ToAssetPathName() ?? "None"]), Global_1.Global.BaseCharacter ? (this.cz.FromUeVector(i.BindTargetSetting.AttachLocationOffset), this.cie.FromUeRotator(i.BindTargetSetting.AttachRotatorOffset), this.gme.FromUeVector(i.BindTargetSetting.SpecificLocationOffset), this.fme.FromUeRotator(i.BindTargetSetting.SpecificRotatorOffset), this.fz.FromUeVector(i.BindTargetSetting.WorldLocation), this.pme.FromUeRotator(i.BindTargetSetting.WorldRotation), (e = this.KLf.get(this.GetCurrentPlayCameraConfigItem())) ? (this.srf = new SimpleLevelSequenceActor_1.default(e), this.srf.PlaySequence(new SimpleLevelSequenceActor_1.DefaultLevelSequencePlayParam(i.BlendInTime, i.BlendOutTime, this.Lo.SmoothFactor, this.Lo.SmoothDelta, new SimpleLevelSequenceActor_1.BindTargetSetting(i.BindTargetSetting.BindTargetType, i.BindTargetSetting.AttachSocketName, this.cz, this.cie, this.gme, this.fme, this.fz, this.pme), new SimpleLevelSequenceActor_1.FollowTargetSetting(i.FollowTargetSetting.IsFollowTarget, 0 === i.FollowTargetSetting.FollowType, i.FollowTargetSetting.PitchFollowSpeed, 1 === i.FollowTargetSetting.FollowType, i.FollowTargetSetting.FollowSpeed, 2 === i.FollowTargetSetting.FollowType, i.FollowTargetSetting.AngleFollowSpeed), Global_1.Global.BaseCharacter)), this.srf.AddOnFinishedCallback(this.hrf), this.srf.AddOnStopCallback(this.XLf)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Sequence镜头播放失败,不应出现此情况"), this.mrf())) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Sequence镜头播放失败", ["Global.BaseCharacter", !!Global_1.Global.BaseCharacter])
    }
    Crf(i) {
        this.mrf(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]播放Fight镜头", ["Index", this.trf], ["CacheIndex", this.irf], ["Tip", this.GetCurrentPlayCameraConfigItem()?.Tip ?? "None"], ["Tag", i?.FightSubCameraTag?.TagName ?? "没有Tag"], ["TimeLength", i?.TimeLength ?? -1]);
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(e) ? i && Global_1.Global.BaseCharacter ? (ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(e, i.FightSubCameraTag.TagId), this.orf = i.FightSubCameraTag.TagId, this.nrf = TimerSystem_1.FlowTimeTimerSystem.Delay(this.urf, i.TimeLength * MathUtils_1.MathUtils.SecondToMillisecond)) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Fight镜头播放失败", ["sequenceSetting", !!i], ["Global.BaseCharacter", !!Global_1.Global.BaseCharacter]) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Fight镜头播放失败, 因为没有玩家队伍")
    }
    PauseMovieCamera() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]暂停播放电影镜头"), this.nrf?.Valid() && TimerSystem_1.FlowTimeTimerSystem.Pause(this.nrf), this.srf && this.srf.Pause()
    }
    ResumeMovieCamera() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]继续播放电影镜头"), this.nrf?.Valid() && TimerSystem_1.FlowTimeTimerSystem.Resume(this.nrf), this.srf && this.srf.Resume()
    }
    Cvf() {
        if (this.Yif) {
            if (this.o1h()) switch (this.erf = 2, this.Yif.MovieCameraSwitchType) {
                case 0:
                    this._rf();
                    break;
                case 1:
                    this.pvf()
            }
        } else this.StopMovieCamera(void 0, "没有常规电影镜头数据,停止电影镜头")
    }
    _rf() {
        var i, e;
        this.zif.length <= 0 || (i = Math.round(MathUtils_1.MathUtils.GetRandomFloatNumber(0, this.zif.length - 1)), e = this.Zif.has(i) ? this.Zif.get(i) : -1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]随机播放电影镜头", ["index", e], ["cacheIndex", i]), this.Jif.has(this.arf) ? this.prf(this.arf, this.Jif.get(this.arf)) : this.prf(e, i))
    }
    pvf() {
        var i, e;
        this.zif.length <= 0 || (i = -1 === this.irf ? 0 : (this.irf + 1) % this.zif.length, e = this.Zif.has(i) ? this.Zif.get(i) : -1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]顺序播放电影镜头", ["index", e], ["cacheIndex", i]), this.Jif.has(this.arf) ? this.prf(this.arf, this.Jif.get(this.arf)) : this.prf(e, i))
    }
    frf(i) {
        var e;
        return this.Jif.has(i) ? (e = this.Jif.get(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]指定播放电影镜头", ["index", i], ["cacheIndex", e]), this.prf(i, e)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]使用DT表的索引播放电影镜头失败", ["index", i]), !1)
    }
    prf(i, e) {
        if (this.mrf(), e < 0 || e >= this.zif.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]使用缓存的索引播放电影镜头失败", ["index", i], ["cacheIndex", e], ["cacheLength", this.zif.length]), !1;
        switch (this.trf = i, this.irf = e, this.rrf = this.QLf[this.zif[e]], this.rrf.Type) {
            case 2:
                this.grf(this.rrf.SequenceSetting);
                break;
            case 1:
                this.Crf(this.rrf.FightSubCameraSetting)
        }
        return !0
    }
    Udf(i) {
        if (this.mrf(), !i) return !1;
        switch (this.gvf = i, this.gvf.Type) {
            case 2:
                this.grf(this.gvf.SequenceSetting);
                break;
            case 1:
                this.Crf(this.gvf.FightSubCameraSetting)
        }
        return !0
    }
    StopMovieCamera(i = void 0, e = "") {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]停止播放", ["reason", e]), this.IXf(), this.erf = 4, this.mrf(), this.Ldf = !1, this.Pdf = void 0, this.Adf = "", this.WLf = void 0, this.gvf = void 0, this.Ddf = void 0, this.gvf = void 0, this.Wif = !1, this.Qif = void 0, this.Kif = "", this.Xif = -1, this.msf = void 0, this.Yif = void 0, this.QLf.length = 0, this.zif.length = 0, this.Jif.clear(), this.Zif.clear(), this.trf = -1, this.irf = -1, this.rrf = void 0, this.KLf.clear(), this.orf = INVALID_GAMEPLAYTAGID, this.nrf = void 0, this.srf = void 0, i?.(!0)
    }
    mrf() {
        this.lrf(), this.crf()
    }
    lrf() {
        this.o1h() && this.srf && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]停止播放Sequence镜头1", ["index", this.trf], ["cacheIndex", this.irf], ["Tip", this.GetCurrentPlayCameraConfigItem()?.Tip ?? "None"], ["sequence", this.GetCurrentPlayCameraConfigItem()?.SequenceSetting?.SequenceAsset?.ToAssetPathName() ?? "None"]), this.srf.StopSequence(), this.srf = void 0)
    }
    crf() {
        var i;
        this.o1h() && this.orf !== INVALID_GAMEPLAYTAGID && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]停止播放Fight镜头", ["Index", this.trf], ["CacheIndex", this.irf], ["Tip", this.GetCurrentPlayCameraConfigItem()?.Tip ?? "None"], ["Tag", this.GetCurrentPlayCameraConfigItem()?.FightSubCameraSetting?.FightSubCameraTag?.TagName ?? "没有Tag"], ["TimeLength", this.GetCurrentPlayCameraConfigItem()?.FightSubCameraSetting?.TimeLength ?? -1]), i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(i)) && (this.nrf?.Valid() && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.nrf), this.nrf = void 0), ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(i, this.orf), ModelManager_1.ModelManager.CameraModel.FightCamera.LogicComponent.ForceTickOutSide(), this.orf = INVALID_GAMEPLAYTAGID)
    }
    GetCurrentPlayState() {
        return this.erf
    }
    GetCurrentPlayCameraIndex() {
        return this.trf
    }
    GetCurrentPlayCameraCacheIndex() {
        return this.irf
    }
    GetCurrentPlayCameraConfigItem() {
        return 3 === this.erf ? this.gvf : this.rrf
    }
    IsPlayingSpecialMovieCamera(i) {
        return 3 === this.erf && this.Adf === i
    }
    o1h() {
        return this.tZ
    }
    EXf() {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        if (ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(i))
            for (const e of movieModeTagList) ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(i, e, !0) || ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(i, e)
    }
    IXf() {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        if (ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(i))
            for (const e of movieModeTagList) ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(i, e, !0) && ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(i, e)
    }
    OnEnd() {
        this.StopMovieCamera(void 0, "系统销毁,停止电影镜头"), this.tZ = !1
    }
}
exports.CameraMovieModeController = CameraMovieModeController;
//# sourceMappingURL=CameraMovieModeController.js.map