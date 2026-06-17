"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhonographModel = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
class PhonographModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.CurrentPlayMusicId = 0;
        this.CurrentSelectMusicId = 0;
        this.CurrentPlayActorEntityId = 0;
        this.IsGlobal = !1;
        this.CurrentPlayMusicTime = 0;
        this.CurrentPlayMusicTotalTime = 0;
        this.UnlockMusicIds = [];
        this.NewMusicIds = [];
        this.GlobalMusicId = 0;
        this.CurrentMusicHandleId = 0;
        this.RecordMusicIdMap = new Map;
        this.Gn_ = new Map;
        this.KQf = new Set
    }
    OnInit()
    {

        var e = ConfigManager_1.ConfigManager.PhonographConfig.GetMusicList();
        return e && e.forEach(e => this.KQf.add(e.ItemId)), !0
    }
    set RecordMusicId(e)
    {

        this.RecordMusicIdMap.set(this.CurrentPlayActorEntityId, e)
    }
    get RecordMusicId()
    {

        return this.RecordMusicIdMap.get(this.CurrentPlayActorEntityId) ?? 0
    }
    GetRecordMusicId(e)
    {

        return this.RecordMusicIdMap.get(e) ?? 0
    }
    GetPlayIdRecord(e)
    {

        return this.Gn_.get(e) ?? 0
    }
    SetPlayIdRecord(e, t)
    {

        this.Gn_.set(e, t)
    }
    RemovePlayIdRecord(e)
    {

        this.Gn_.delete(e)
    }
    IsUnlockMusic(e)
    {

        return !!ConfigManager_1.ConfigManager.PhonographConfig.GetMusicById(e).Lock || this.UnlockMusicIds.includes(e)
    }
    IsNewMusic(e)
    {

        return this.NewMusicIds.includes(e)
    }
    RemoveNewMusic(e)
    {

        e = this.NewMusicIds.indexOf(e);
        0 <= e && this.NewMusicIds.splice(e, 1)
    }
    get EntityActor()
    {

        var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.CurrentPlayActorEntityId);
        if (e)
        {

            e = e.Entity?.CheckGetComponent(1);
            if (e) return e.Owner
        }
    }
    get EntityId()
    {

        var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.CurrentPlayActorEntityId);
        if (e) return e.Entity?.EntityData?.EntityId
    }
    CheckAlbumHasNewMusic(e)
    {

        for (const t of ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicList() ?? [])
            if (this.IsNewMusic(t.Id) && t.Album.includes(e)) return !0;
        return !1
    }
    ClearPlayInfo()
    {

        this.CurrentPlayMusicId = 0;
        this.CurrentPlayActorEntityId = 0;
        this.CurrentPlayMusicTime = 0;
        this.CurrentPlayMusicTotalTime = 0
    }
    async GetMusicDuration(e)
    {

        e = ConfigManager_1.ConfigManager.PhonographConfig.GetMusicById(e).MusicEvent;
        return (await AudioSystem_1.AudioSystem.GetAudioEvent(e))?.MaximumDuration ?? 0
    }
    GetCurrentPlayTimeFromAudio()
    {

        var e;
        return -1 === this.CurrentMusicHandleId || void 0 === (e = AudioSystem_1.AudioSystem.GetSourcePlayPosition(this.CurrentMusicHandleId)) ? 0 : Math.floor(e * CommonDefine_1.SECOND_PER_MILLIONSECOND)
    }
    GetUnlockItemIds()
    {

        const t = [];
        var e = ModelManager_1.ModelManager.InventoryModel.GetCommonItemByItemType(60004);
        return e ? (e.forEach(e =>
        {

            this.KQf.has(e.GetConfigId()) && t.push(e.GetConfigId())
        }), t) : []
    }
}
exports.PhonographModel = PhonographModel;
//# sourceMappingURL=PhonographModel.js.map
