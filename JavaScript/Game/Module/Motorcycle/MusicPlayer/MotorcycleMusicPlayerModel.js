"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleMusicPlayerModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class MotorcycleMusicPlayerModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.vPm = [], this.yPm = -1, this.SPm = -1, this.UnlockMusicIds = new Set, this.Wqf = 0, this.X2n = !1, this.MPm = -1, this.M4f = void 0, this.CurrentPlayMusicTotalTime = 0, this.IPm = [], this.mpf = new Map, this.vW = 0, this.kZf = !0
    }
    get IsEnable() {
        return 0 === this.vW && this.kZf
    }
    IncreaseDisableCount() {
        this.vW++
    }
    DecreaseDisableCount() {
        this.vW = this.vW - 1
    }
    SetFunctionEnable(e) {
        this.kZf = e
    }
    LoadLocalStorageData() {
        return this.M4f = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleMusicRedDot) ?? new Set, this.Wqf = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcyclePlayMode) ?? 0, !0
    }
    IsMusicFavorite(e) {
        return this.vPm.includes(e)
    }
    ToggleMusicFavorite(e) {
        if (this.IsMusicFavorite(e)) {
            var t = this.vPm.indexOf(e); - 1 !== t && this.vPm.splice(t, 1)
        } else {
            if (this.vPm.length >= ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteCountLimit()) return ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorMusicTips06"), !1;
            this.vPm.unshift(e)
        }
        return !0
    }
    GetFavoriteMusicList() {
        return this.vPm
    }
    SetFavoriteMusicList(e) {
        this.vPm = Array.from(e)
    }
    GetCurrentPlayList() {
        return this.IPm
    }
    SetPlayList(e) {
        this.IPm = e
    }
    IsMusicUnlock(e) {
        return ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(e)
    }
    GetMusicByAlbum(t) {
        var e;
        return t === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? this.vPm.map(e => ConfigManager_1.ConfigManager.PhonographConfig.GetMusicById(e)) : this.mpf.has(t) ? this.mpf.get(t) : (e = (ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicList() ?? []).filter(e => e.Album.includes(t)), this.mpf.set(t, e), e)
    }
    GetUnlockMusicByAlbum(e) {
        var t = this.GetMusicByAlbum(e);
        return e === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? t : t.filter(e => this.IsMusicUnlock(e.Id)).sort((e, t) => {
            var i = this.IsMusicUnlock(e.Id);
            return i !== this.IsMusicUnlock(t.Id) ? i ? -1 : 1 : e.Id - t.Id
        })
    }
    GetCurPlayMusicId() {
        return this.yPm
    }
    SetCurPlayMusic(e, t) {
        e === this.SPm ? this.MPm = this.yPm : (this.SPm = e, this.MPm = -1), this.yPm = t, this.X2n = !1, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleCurPlayAlbumId, e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleCurPlayMusicId, t)
    }
    GetPrevMusicId() {
        return this.MPm
    }
    ClearPrevMusicId() {
        this.MPm = -1
    }
    GetCurPlayAlbum() {
        return this.SPm
    }
    GetIsPause() {
        return this.X2n
    }
    SetIsPause(e) {
        this.X2n = e
    }
    GetPlayMode() {
        return this.Wqf
    }
    SetCurPlayMode(e) {
        this.Wqf = e, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcyclePlayMode, e)
    }
    IsMusicNew(e) {
        return void 0 === this.M4f && (this.M4f = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleMusicRedDot)), this.IsMusicUnlock(e) && (this.M4f?.has(e) ?? !1)
    }
    AddMusicListToNew(e) {
        void 0 === this.M4f && (this.M4f = new Set);
        for (const t of e) this.M4f.has(t) || this.M4f.add(t);
        this.SaveCacheMusicNewData()
    }
    ClearMusicNew(e) {
        void 0 !== this.M4f && this.M4f.has(e) && (this.M4f.delete(e), this.SaveCacheMusicNewData())
    }
    SaveCacheMusicNewData() {
        this.M4f && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleMusicRedDot, this.M4f)
    }
    CheckAlbumHasNewMusic(e) {
        return this.GetMusicByAlbum(e).some(e => this.IsMusicNew(e.Id))
    }
    ClearAlbum2MusicCache() {
        this.mpf.clear()
    }
}
exports.MotorcycleMusicPlayerModel = MotorcycleMusicPlayerModel;
//# sourceMappingURL=MotorcycleMusicPlayerModel.js.map