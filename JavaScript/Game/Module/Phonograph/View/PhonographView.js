"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhonographView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
PhonographAlbumItem_1 = require("../Component/PhonographAlbumItem");
PhonographMusicPlayItem_1 = require("../Component/PhonographMusicPlayItem");
PHONO_MUSIC_HELP_ID = 653;
class PhonographView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.AlbumGenericLayout = void 0;
        this.MusicGenericLayout = void 0;
        this.MusicMap = new Map;
        this.CaptionComponent = void 0;
        this.SequencePlayer = void 0;
        this.Hzd = 0;
        this.bsg = 0;
        this.Bly = e =>
        {
            const r = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetDefaultMusicId();
            var t = new UiAsyncTask_1.UiAsyncTask("PhonographView.OnMusicForceRefresh", async () =>
            {
                await this.kly(r)
            });
            this.RunAsyncTask(t)
        };
        this.OnCreateAlbumItem = () =>
        {
            var e = new PhonographAlbumItem_1.PhonographAlbumItem;
            return e.OnClickAlbumItem = this.OnClickAlbumItem, e
        };
        this.OnCreateMusicItem = () =>
        {
            var e = new PhonographMusicPlayItem_1.PhonographMusicPlayItem;
            return e.OnClickMusicItem = this.OnClickMusicItem, e
        };
        this.OnClickAlbumItem = (e, r) =>
        {
            var t;
            this.bsg = e;
            this.AlbumGenericLayout.SelectGridProxy(r);
            const i = (this.MusicMap.get(e) ?? []).sort((e, r) =>
            {
                var t = ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId === e;
                i = ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId === r;
                return t && !i ? -1 : !t && i ? 1 : ModelManager_1.ModelManager.PhonographModel.IsNewMusic(e) && !ModelManager_1.ModelManager.PhonographModel.IsNewMusic(r) ? -1 : !ModelManager_1.ModelManager.PhonographModel.IsNewMusic(e) && ModelManager_1.ModelManager.PhonographModel.IsNewMusic(r) ? 1 : ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(e) && !ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(r) ? -1 : !ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(e) && ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(r) ? 1 : e - r
            });
            let n = 0;
            o = -1;
            for (const a of i) ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(a) && n++, ModelManager_1.ModelManager.PhonographModel?.CurrentPlayMusicId === a && (t = ModelManager_1.ModelManager.PhonographModel?.CurrentPlayMusicId) && (o = i.indexOf(t));
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "PrefabTextItem_1090321532_Text", n, i.length);
            ModelManager_1.ModelManager.PhonographModel.CurrentSelectMusicId = -1 !== o ? i[o] : 0;
            this.RefreshSwitchBtn(ModelManager_1.ModelManager.PhonographModel.CurrentSelectMusicId);
            this.MusicGenericLayout?.GetUiAnimController()?.Stop();
            r = new UiAsyncTask_1.UiAsyncTask("PhonographView.OnClickAlbumItem", async () =>
            {
                var e = i.map(async e => ModelManager_1.ModelManager.PhonographModel.GetMusicDuration(e));
                const t = await Promise.all(e);
                e = i.map((e, r) => (
                {
                    Id: e,
                    Duration: t[r]
                }));
                this.MusicGenericLayout.RefreshByData(e, () =>
                {
                    -1 !== o && (this.MusicGenericLayout.SelectGridProxy(o, !1); this.RefreshMusicInfo(ModelManager_1.ModelManager.PhonographModel.CurrentSelectMusicId));
                    this.GetScrollViewWithScrollbar(11)?.SetScrollProgress(0)
                }, !0)
            });
            this.RunAsyncTask(r);
            this.SequencePlayer?.PlaySequencePurely("Album");
            this.RefreshAlbumInfo(e)
        };
        this.OnClickMusicItem = (e, r) =>
        {
            var t;
            ModelManager_1.ModelManager.PhonographModel.CurrentSelectMusicId = e, ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(e) ? (this.MusicGenericLayout.SelectGridProxy(r); this.Hzd = ControllerHolder_1.ControllerHolder.PhonographController.PlayMusic(e, ModelManager_1.ModelManager.PhonographModel.IsGlobal), ModelManager_1.ModelManager.PhonographModel?.RemoveNewMusic(e); this.RefreshMusicInfo(e); this.SequencePlayer?.PlaySequencePurely("Single"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhonographRemoveNewTag), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhonographSwitchMusic), (t = new LogReportDefine_1.PhonographPlayLogEvent).i_item_id = e; t.i_album_id = this.bsg, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t)) : (this.RefreshMusicInfo(e); this.MusicGenericLayout.SelectGridProxy(r))
        };
        this.OnClickSetBgMusic = () =>
        {
            var e;
            r = ModelManager_1.ModelManager.PhonographModel.CurrentSelectMusicId;
            t = ModelManager_1.ModelManager.PhonographModel.RecordMusicId === r ? 0 : r;
            ModelManager_1.ModelManager.PhonographModel.RecordMusicId = t, ModelManager_1.ModelManager.PhonographModel.IsGlobal ? (ModelManager_1.ModelManager.PhonographModel.GlobalMusicId = t, ControllerHolder_1.ControllerHolder.PhonographController.SendMusicSaveRequest(t)) : (e = ModelManager_1.ModelManager.PhonographModel?.EntityId; 0 === t ? ModelManager_1.ModelManager.PhonographModel.RemovePlayIdRecord(e) : ModelManager_1.ModelManager.PhonographModel.SetPlayIdRecord(e; this.Hzd)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhonographSetBgm, t);
            this.RefreshSwitchBtn(r), 0 !== t ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("PhonographSwitchMusicSuccess") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("PhonographSwitchMusicCancel")
        };
        this.OnClickLimitTimeRule = e =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(PHONO_MUSIC_HELP_ID)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIVerticalLayout], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIButtonComponent], [8, UE.UIText], [9, UE.UIText], [10, UE.UIText], [11, UE.UIScrollViewWithScrollbarComponent], [12, UE.UIButtonComponent]];
        this.BtnBindInfo = [[7;
this.OnClickSetBgMusic], [12;
this.OnClickLimitTimeRule]]
    }
    async OnBeforeStartAsync()
    {
        await ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.GetMusicInfoRequest();
        this.AlbumGenericLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.OnCreateAlbumItem);
        this.MusicGenericLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4); this.OnCreateMusicItem), await this.kly(ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId);
        this.CaptionComponent = new PopupCaptionItem_1.PopupCaptionItem;
        this.CaptionComponent.SetCloseCallBack(() =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnExitNpcInteract);
            this.CloseMe()
        }), await this.CaptionComponent.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhonographMusicForceRefresh; this.Bly)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhonographMusicForceRefresh; this.Bly)
    }
    async kly(e)
    {
        this.MusicMap.clear();
        var r = new Set;
        t = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicList() ?? [];
        const i = new Map;
        let n = 0;
        for (const o of t)
            for (const a of o.Album) ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsAlbumInTimeRange(a) && (r.has(a) || (r.add(a), i.set(a, ConfigManager_1.ConfigManager.PhonographConfig.GetMusicAlbumById(a))); this.MusicMap.has(a) || this.MusicMap.set(a, []); this.MusicMap.get(a).push(o.Id); o.Id === e) && (n = a);
        t = Array.from(r), t.sort((e, r) =>
        {
            e = i.get(e);
            r = i.get(r);
            return e.SortIndex - r.SortIndex
        }), await this.AlbumGenericLayout.RefreshByDataAsync(t);
        t = t.indexOf(n);
        this.AlbumGenericLayout.SelectGridProxy(t <= 0 ? 0 : t, !0)
    }
    OnTick(e)
    {
        this.MusicGenericLayout.IsLock || this.MusicGenericLayout.GetLayoutItemList().forEach(e =>
        {
            e.OnTick()
        })
    }
    OnBeforeDestroy()
    {
        var e, r;
        ModelManager_1.ModelManager.PhonographModel.NewMusicIds = [], ModelManager_1.ModelManager.PhonographModel.IsGlobal ? ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId !== ModelManager_1.ModelManager.PhonographModel.RecordMusicId && (ControllerHolder_1.ControllerHolder.PhonographController.StopMusic(!1), 0 !== ModelManager_1.ModelManager.PhonographModel.RecordMusicId) && ControllerHolder_1.ControllerHolder.PhonographController.PlayGlobalMusic(ModelManager_1.ModelManager.PhonographModel.RecordMusicId, !0) : ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId !== ModelManager_1.ModelManager.PhonographModel.RecordMusicId && (ControllerHolder_1.ControllerHolder.PhonographController.StopMusic(!1); e = ModelManager_1.ModelManager.PhonographModel?.EntityId, 0 !== ModelManager_1.ModelManager.PhonographModel.RecordMusicId) && (r = ControllerHolder_1.ControllerHolder.PhonographController.PlayMusic(ModelManager_1.ModelManager.PhonographModel.RecordMusicId), ModelManager_1.ModelManager.PhonographModel.SetPlayIdRecord(e, r))
    }
    RefreshAlbumInfo(e)
    {
        var r = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicAlbumById(e);
        r && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), r.Title), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), r.Desc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), r.Title), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel?.IsTimeLimitAlbum(e) ? this.GetButton(12)?.RootUIComp.SetUIActive(!0) : this.GetButton(12)?.RootUIComp.SetUIActive(!1))
    }
    RefreshMusicInfo(e)
    {
        var r = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(e);
        r && (ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(e) ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), r.Desc) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), r.UnlockConditionText), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), r.Title); this.RefreshSwitchBtn(e))
    }
    RefreshSwitchBtn(e)
    {
        this.GetButton(7).GetRootComponent()?.SetUIActive(0 !== e && ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(e));
        e = ModelManager_1.ModelManager.PhonographModel.RecordMusicId === e;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), e ? "PhonographSwitchBtnNormal" : "PhonographSwitchBtnSelect")
    }
}
exports.PhonographView = PhonographView;
//# sourceMappingURL=PhonographView.js.map
