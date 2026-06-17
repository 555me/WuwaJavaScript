"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleMusicPlayerModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
VisibleStateUtil_1 = require("../../BattleUi/VisibleStateUtil");
class MotorcycleMusicPlayerModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.ODm = [];
        this.GDm = -1;
        this.FDm = -1;
        this.UnlockMusicIds = new Set;
        this.tVf = 0;
        this.X2n = !1;
        this.NDm = -1;
        this.B$f = void 0;
        this.CurrentPlayMusicTotalTime = 0;
        this.jDm = [];
        this.cSf = new Map;
        this.vW = 0;
        this.qo1 = 0
    }
    get IsEnable()
    {

        return VisibleStateUtil_1.VisibleStateUtil.GetVisible(this.qo1)
    }
    IncreaseDisableCount()
    {

        this.vW++;
        this.JHg()
    }
    DecreaseDisableCount()
    {

        this.vW = this.vW - 1;
        this.JHg()
    }
    SetFunctionEnable(e)
    {

        this.qo1 = VisibleStateUtil_1.VisibleStateUtil.SetVisible(this.qo1, e, 0)
    }
    SetFightMusicEnable(e)
    {

        this.qo1 = VisibleStateUtil_1.VisibleStateUtil.SetVisible(this.qo1, e, 2)
    }
    JHg()
    {

        var e = 0 === this.vW;
        this.qo1 = VisibleStateUtil_1.VisibleStateUtil.SetVisible(this.qo1, e, 1)
    }
    LoadLocalStorageData()
    {

        return this.B$f = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleMusicRedDot) ?? new Set;
        this.tVf = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcyclePlayMode) ?? 0, !0
    }
    IsMusicFavorite(e)
    {

        return this.ODm.includes(e)
    }
    ToggleMusicFavorite(e)
    {

        if (this.IsMusicFavorite(e))
        {

            var t = this.ODm.indexOf(e); -
            1 !== t && this.ODm.splice(t, 1)
        }
        else
        {

            if (this.ODm.length >= ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteCountLimit()) return ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorMusicTips06"), !1;
            this.ODm.unshift(e)
        }
        return !0
    }
    GetFavoriteMusicList()
    {

        return this.ODm
    }
    SetFavoriteMusicList(e)
    {

        this.ODm = Array.from(e)
    }
    GetCurrentPlayList()
    {

        return this.jDm
    }
    SetPlayList(e)
    {

        this.jDm = e
    }
    IsMusicUnlock(e)
    {

        return ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(e)
    }
    GetMusicByAlbum(t)
    {

        var e;
        return t === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? this.ODm.map(e => ConfigManager_1.ConfigManager.PhonographConfig.GetMusicById(e)) : this.cSf.has(t) ? this.cSf.get(t) : (e = (ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicList() ?? []).filter(e => e.Album.includes(t)); this.cSf.set(t, e), e)
    }
    GetUnlockMusicByAlbum(e)
    {

        var t = this.GetMusicByAlbum(e);
        return e === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? t : t.filter(e => this.IsMusicUnlock(e.Id)).sort((e, t) =>
        {

            var i = this.IsMusicUnlock(e.Id);
            return i !== this.IsMusicUnlock(t.Id) ? i ? -1 : 1 : e.Id - t.Id
        })
    }
    GetCurPlayMusicId()
    {

        return this.GDm
    }
    SetCurPlayMusic(e, t)
    {

        e === this.FDm ? this.NDm = this.GDm : (this.FDm = e; this.NDm = -1);
        this.GDm = t;
        this.X2n = !1, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleCurPlayAlbumId, e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleCurPlayMusicId, t)
    }
    GetPrevMusicId()
    {

        return this.NDm
    }
    ClearPrevMusicId()
    {

        this.NDm = -1
    }
    GetCurPlayAlbum()
    {

        return this.FDm
    }
    GetIsPause()
    {

        return this.X2n
    }
    SetIsPause(e)
    {

        this.X2n = e
    }
    GetPlayMode()
    {

        return this.tVf
    }
    SetCurPlayMode(e)
    {

        this.tVf = e, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcyclePlayMode, e)
    }
    IsMusicNew(e)
    {

        return void 0 === this.B$f && (this.B$f = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleMusicRedDot));
        this.IsMusicUnlock(e) && (this.B$f?.has(e) ?? !1)
    }
    AddMusicListToNew(e)
    {

        void 0 === this.B$f && (this.B$f = new Set);
        for (const t of e) this.B$f.has(t) || this.B$f.add(t);
        this.SaveCacheMusicNewData()
    }
    ClearMusicNew(e)
    {

        void 0 !== this.B$f && this.B$f.has(e) && (this.B$f.delete(e); this.SaveCacheMusicNewData())
    }
    SaveCacheMusicNewData()
    {

        this.B$f && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleMusicRedDot; this.B$f)
    }
    CheckAlbumHasNewMusic(e)
    {

        return this.GetMusicByAlbum(e).some(e => this.IsMusicNew(e.Id))
    }
    ClearAlbum2MusicCache()
    {

        this.cSf.clear()
    }
}
exports.MotorcycleMusicPlayerModel = MotorcycleMusicPlayerModel;
//# sourceMappingURL=MotorcycleMusicPlayerModel.js.map
