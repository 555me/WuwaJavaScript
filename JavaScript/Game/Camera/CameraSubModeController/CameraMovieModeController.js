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
        super(...arguments), this.tZ = !1, this.Lo = void 0, this.wff = !1, this.Lff = void 0, this.Pff = "", this.pkf = void 0, this.Aff = void 0, this.wMf = void 0, this.unf = !1, this.cnf = void 0, this.dnf = "", this.mnf = -1, this.Nhf = void 0, this.fnf = void 0, this.vkf = [], this.gnf = [], this.Cnf = new Map, this.pnf = new Map, this.ynf = -1, this.Snf = -1, this.Mnf = void 0, this.vnf = 0, this.ykf = new Map, this.Enf = INVALID_GAMEPLAYTAGID, this.Inf = void 0, this.Tnf = void 0, this.cz = Vector_1.Vector.Create(), this.gme = Vector_1.Vector.Create(), this.fz = Vector_1.Vector.Create(), this.cie = Rotator_1.Rotator.Create(), this.fme = Rotator_1.Rotator.Create(), this.pme = Rotator_1.Rotator.Create(), this.bnf = -1, this.Skf = i => {
            i && (this.wnf(), 4 !== this.vnf) && this.RMf()
        }, this.Rnf = () => {
            this.wnf(), 4 !== this.vnf && this.RMf()
        }, this.Pnf = () => {
            this.Anf(), 4 !== this.vnf && this.RMf()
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
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头][特殊]请求播放, 设置DT表RowName", ["RowName", i]), await this.Vi(MOVIE_CONFIG_DA_PATH), this.pkf && (this.ykf.delete(this.pkf), this.pkf = void 0), this.Aff = e, this.vnf = 1, this.Lff ? (this.Unf(), (e = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.Lff, i)) ? (this.vnf = 3, 2 === (this.pkf = e).Type && (t = e.SequenceSetting?.SequenceAsset.ToAssetPathName() ?? "", (s = await this.Mkf(t)) ? this.ykf.set(e, s) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头][特殊]Sequence镜头类型配置错误", ["assetPath", t])), 4 === this.GetCurrentPlayState() ? this.Aff?.(!1) : (this.U_g(), s = this.Dff(e), this.Aff?.(s))) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头][特殊]Invalid MovieCameraConfigItem", ["movieCameraConfigKey", i]), this.Aff?.(!1))) : (this.Pff = i, this.Uff())
    }
    Uff() {
        this.Lff || this.wff || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头][特殊]开始异步加载DT表"), this.wff = !0, ResourceSystem_1.ResourceSystem.LoadAsync(SPECIAL_MOVIE_CAMER_CONFIG_PATH, UE.DataTable, i => {
            this.wff = !1, i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头][特殊]异步加载DT表成功"), this.Lff = i, this.Pff && this.PlaySpecialMovieCamera(this.Pff, this.Aff)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头][特殊]异步加载DT表失败"), this.Aff?.(!1))
        }))
    }
    async PlayMovieCamera(i, e = -1, t = void 0) {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]请求播放, 设置DT表RowName", ["RowName", i], ["初始出播索引", e]), await this.Vi(MOVIE_CONFIG_DA_PATH), 0 < this.vkf.length) {
            for (const C of this.vkf) this.ykf.delete(C);
            this.vkf.length = 0
        }
        if (this.vnf = 1, this.cnf) {
            this.Unf();
            var s = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.cnf, i);
            if (s)
                if (0 === s.MovieCameraConfigItemList.Num()) Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Empty MovieCameraConfig", ["movieCameraConfigKey", i]), this.Nhf?.(!1);
                else {
                    this.vnf = 2, this.fnf = s, this.dnf = i, this.mnf = e, this.vkf.length = 0, this.gnf.length = 0, this.Cnf.clear(), this.pnf.clear();
                    var a = [],
                        h = [];
                    for (let i = 0; i < this.fnf.MovieCameraConfigItemList.Num(); i++) {
                        var o = this.fnf.MovieCameraConfigItemList.Get(i);
                        2 === o.Type && (o = o.SequenceSetting.SequenceAsset?.ToAssetPathName()) && (a.push(this.Mkf(o)), h.push(i))
                    }
                    var r = await Promise.all(a);
                    for (let i = 0; i < this.fnf.MovieCameraConfigItemList.Num(); i++) {
                        var _ = this.fnf.MovieCameraConfigItemList.Get(i);
                        switch (this.vkf.push(_), _.Type) {
                            case 2: {
                                const l = _.SequenceSetting.SequenceAsset?.ToAssetPathName();
                                var n = r.find(i => i && l.endsWith(i.GetName()));
                                n && n.HasBindingTag(CAMERA_TAG, !0) ? (this.Cnf.set(i, this.gnf.length), this.pnf.set(this.gnf.length, i), this.gnf.push(i), this.ykf.set(_, n)) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Sequence镜头类型配置错误", ["index", i]);
                                break
                            }
                            case 1:
                                GameplayTagUtils_1.GameplayTagUtils.IsValidTag(_.FightSubCameraSetting.FightSubCameraTag) ? (this.Cnf.set(i, this.gnf.length), this.pnf.set(this.gnf.length, i), this.gnf.push(i)) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Fight镜头类型配置错误", ["index", i]);
                                break;
                            default:
                                Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]不支持的配置类型", ["Type", _.Type])
                        }
                    }
                    if (4 === this.GetCurrentPlayState()) this.Nhf?.(!1);
                    else {
                        let i = !0; - 1 !== this.mnf ? i = this.bnf < 0 ? this.xnf(this.mnf) : this.xnf(this.bnf) : this.RMf(), this.U_g(), this.Nhf?.(i)
                    }
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Invalid MovieCameraConfig", ["movieCameraConfigKey", i]), this.Nhf?.(!1)
        } else this.dnf = i, this.mnf = e, this.Nhf = t, this.Dnf()
    }
    Dnf() {
        this.cnf || this.unf || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]开始异步加载DT表"), this.unf = !0, ResourceSystem_1.ResourceSystem.LoadAsync(MOVIE_CAMER_CONFIG_PATH, UE.DataTable, i => {
            i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]异步加载DT表成功"), this.cnf = i, this.dnf && this.PlayMovieCamera(this.dnf, this.mnf, this.Nhf)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]异步加载DT表失败"), this.Nhf?.(!1))
        }))
    }
    async Mkf(e) {
        if (e && !StringUtils_1.StringUtils.IsNothing(e)) {
            const t = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LevelSequence, i => {
                i ? t.SetResult(i) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Sequence资源加载失败", ["Path", e]), t.SetResult(void 0))
            }), t.Promise
        }
    }
    Bnf(i) {
        var e;
        this.Unf(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]播放Sequence镜头", ["Index", this.ynf], ["CacheIndex", this.Snf], ["Tip", this.GetCurrentPlayCameraConfigItem()?.Tip ?? "None"], ["sequence", i?.SequenceAsset?.ToAssetPathName() ?? "None"]), Global_1.Global.BaseCharacter ? (this.cz.FromUeVector(i.BindTargetSetting.AttachLocationOffset), this.cie.FromUeRotator(i.BindTargetSetting.AttachRotatorOffset), this.gme.FromUeVector(i.BindTargetSetting.SpecificLocationOffset), this.fme.FromUeRotator(i.BindTargetSetting.SpecificRotatorOffset), this.fz.FromUeVector(i.BindTargetSetting.WorldLocation), this.pme.FromUeRotator(i.BindTargetSetting.WorldRotation), (e = this.ykf.get(this.GetCurrentPlayCameraConfigItem())) ? (this.Tnf = new SimpleLevelSequenceActor_1.default(e), this.Tnf.PlaySequence(new SimpleLevelSequenceActor_1.DefaultLevelSequencePlayParam(i.BlendInTime, i.BlendOutTime, this.Lo.SmoothFactor, this.Lo.SmoothDelta, new SimpleLevelSequenceActor_1.BindTargetSetting(i.BindTargetSetting.BindTargetType, i.BindTargetSetting.AttachSocketName, this.cz, this.cie, this.gme, this.fme, this.fz, this.pme), new SimpleLevelSequenceActor_1.FollowTargetSetting(i.FollowTargetSetting.IsFollowTarget, 0 === i.FollowTargetSetting.FollowType, i.FollowTargetSetting.PitchFollowSpeed, 1 === i.FollowTargetSetting.FollowType, i.FollowTargetSetting.FollowSpeed, 2 === i.FollowTargetSetting.FollowType, i.FollowTargetSetting.AngleFollowSpeed), Global_1.Global.BaseCharacter)), this.Tnf.AddOnFinishedCallback(this.Rnf), this.Tnf.AddOnStopCallback(this.Skf)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Sequence镜头播放失败,不应出现此情况"), this.Unf())) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Sequence镜头播放失败", ["Global.BaseCharacter", !!Global_1.Global.BaseCharacter])
    }
    knf(i) {
        this.Unf(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]播放Fight镜头", ["Index", this.ynf], ["CacheIndex", this.Snf], ["Tip", this.GetCurrentPlayCameraConfigItem()?.Tip ?? "None"], ["Tag", i?.FightSubCameraTag?.TagName ?? "没有Tag"], ["TimeLength", i?.TimeLength ?? -1]);
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(e) ? i && Global_1.Global.BaseCharacter ? (ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(e, i.FightSubCameraTag.TagId), this.Enf = i.FightSubCameraTag.TagId, this.Inf = TimerSystem_1.FlowTimeTimerSystem.Delay(this.Pnf, i.TimeLength * MathUtils_1.MathUtils.SecondToMillisecond)) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Fight镜头播放失败", ["sequenceSetting", !!i], ["Global.BaseCharacter", !!Global_1.Global.BaseCharacter]) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]Fight镜头播放失败, 因为没有玩家队伍")
    }
    PauseMovieCamera() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]暂停播放电影镜头"), this.Inf?.Valid() && TimerSystem_1.FlowTimeTimerSystem.Pause(this.Inf), this.Tnf && this.Tnf.Pause()
    }
    ResumeMovieCamera() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]继续播放电影镜头"), this.Inf?.Valid() && TimerSystem_1.FlowTimeTimerSystem.Resume(this.Inf), this.Tnf && this.Tnf.Resume()
    }
    RMf() {
        if (this.fnf) {
            if (this.o1h()) switch (this.vnf = 2, this.fnf.MovieCameraSwitchType) {
                case 0:
                    this.Lnf();
                    break;
                case 1:
                    this.LMf()
            }
        } else this.StopMovieCamera(void 0, "没有常规电影镜头数据,停止电影镜头")
    }
    Lnf() {
        var i, e;
        this.gnf.length <= 0 || (i = Math.round(MathUtils_1.MathUtils.GetRandomFloatNumber(0, this.gnf.length - 1)), e = this.pnf.has(i) ? this.pnf.get(i) : -1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]随机播放电影镜头", ["index", e], ["cacheIndex", i]), this.Cnf.has(this.bnf) ? this.qnf(this.bnf, this.Cnf.get(this.bnf)) : this.qnf(e, i))
    }
    LMf() {
        var i, e;
        this.gnf.length <= 0 || (i = -1 === this.Snf ? 0 : (this.Snf + 1) % this.gnf.length, e = this.pnf.has(i) ? this.pnf.get(i) : -1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]顺序播放电影镜头", ["index", e], ["cacheIndex", i]), this.Cnf.has(this.bnf) ? this.qnf(this.bnf, this.Cnf.get(this.bnf)) : this.qnf(e, i))
    }
    xnf(i) {
        var e;
        return this.Cnf.has(i) ? (e = this.Cnf.get(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]指定播放电影镜头", ["index", i], ["cacheIndex", e]), this.qnf(i, e)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]使用DT表的索引播放电影镜头失败", ["index", i]), !1)
    }
    qnf(i, e) {
        if (this.Unf(), e < 0 || e >= this.gnf.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[电影镜头]使用缓存的索引播放电影镜头失败", ["index", i], ["cacheIndex", e], ["cacheLength", this.gnf.length]), !1;
        switch (this.ynf = i, this.Snf = e, this.Mnf = this.vkf[this.gnf[e]], this.Mnf.Type) {
            case 2:
                this.Bnf(this.Mnf.SequenceSetting);
                break;
            case 1:
                this.knf(this.Mnf.FightSubCameraSetting)
        }
        return !0
    }
    Dff(i) {
        if (this.Unf(), !i) return !1;
        switch (this.wMf = i, this.wMf.Type) {
            case 2:
                this.Bnf(this.wMf.SequenceSetting);
                break;
            case 1:
                this.knf(this.wMf.FightSubCameraSetting)
        }
        return !0
    }
    StopMovieCamera(i = void 0, e = "") {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]停止播放", ["reason", e]), this.x_g(), this.vnf = 4, this.Unf(), this.wff = !1, this.Lff = void 0, this.Pff = "", this.pkf = void 0, this.wMf = void 0, this.Aff = void 0, this.wMf = void 0, this.unf = !1, this.cnf = void 0, this.dnf = "", this.mnf = -1, this.Nhf = void 0, this.fnf = void 0, this.vkf.length = 0, this.gnf.length = 0, this.Cnf.clear(), this.pnf.clear(), this.ynf = -1, this.Snf = -1, this.Mnf = void 0, this.ykf.clear(), this.Enf = INVALID_GAMEPLAYTAGID, this.Inf = void 0, this.Tnf = void 0, i?.(!0)
    }
    Unf() {
        this.wnf(), this.Anf()
    }
    wnf() {
        this.o1h() && this.Tnf && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]停止播放Sequence镜头1", ["index", this.ynf], ["cacheIndex", this.Snf], ["Tip", this.GetCurrentPlayCameraConfigItem()?.Tip ?? "None"], ["sequence", this.GetCurrentPlayCameraConfigItem()?.SequenceSetting?.SequenceAsset?.ToAssetPathName() ?? "None"]), this.Tnf.StopSequence(), this.Tnf = void 0)
    }
    Anf() {
        var i;
        this.o1h() && this.Enf !== INVALID_GAMEPLAYTAGID && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "[电影镜头]停止播放Fight镜头", ["Index", this.ynf], ["CacheIndex", this.Snf], ["Tip", this.GetCurrentPlayCameraConfigItem()?.Tip ?? "None"], ["Tag", this.GetCurrentPlayCameraConfigItem()?.FightSubCameraSetting?.FightSubCameraTag?.TagName ?? "没有Tag"], ["TimeLength", this.GetCurrentPlayCameraConfigItem()?.FightSubCameraSetting?.TimeLength ?? -1]), i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(i)) && (this.Inf?.Valid() && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.Inf), this.Inf = void 0), ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(i, this.Enf), ModelManager_1.ModelManager.CameraModel.FightCamera.LogicComponent.ForceTickOutSide(), this.Enf = INVALID_GAMEPLAYTAGID)
    }
    GetCurrentPlayState() {
        return this.vnf
    }
    GetCurrentPlayCameraIndex() {
        return this.ynf
    }
    GetCurrentPlayCameraCacheIndex() {
        return this.Snf
    }
    GetCurrentPlayCameraConfigItem() {
        return 3 === this.vnf ? this.wMf : this.Mnf
    }
    IsPlayingSpecialMovieCamera(i) {
        return 3 === this.vnf && this.Pff === i
    }
    o1h() {
        return this.tZ
    }
    U_g() {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        if (ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(i))
            for (const e of movieModeTagList) ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(i, e, !0) || ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(i, e)
    }
    x_g() {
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