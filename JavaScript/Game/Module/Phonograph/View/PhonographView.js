"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhonographView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    PhonographAlbumItem_1 = require("../Component/PhonographAlbumItem"),
    PhonographMusicPlayItem_1 = require("../Component/PhonographMusicPlayItem");
class PhonographView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.AlbumGenericLayout = void 0, this.MusicGenericLayout = void 0, this.MusicMap =
            new Map, this.CaptionComponent = void 0, this.SequencePlayer = void 0, this.Hzd = 0, this.bsg = 0,
            this.OnCreateAlbumItem = () => {
                var e = new PhonographAlbumItem_1.PhonographAlbumItem;
                return e.OnClickAlbumItem = this.OnClickAlbumItem, e
            }, this.OnCreateMusicItem = () => {
                var e = new PhonographMusicPlayItem_1.PhonographMusicPlayItem;
                return e.OnClickMusicItem = this.OnClickMusicItem, e
            }, this.OnClickAlbumItem = (e, r) => {
                var o;
                this.bsg = e, this.AlbumGenericLayout.SelectGridProxy(r);
                const i = (this.MusicMap.get(e) ?? [])
                    .sort((e, r) => {
                        var o = ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId === e,
                            i = ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId === r;
                        return o && !i ? -1 : !o && i ? 1 : ModelManager_1.ModelManager.PhonographModel
                            .IsNewMusic(e) && !ModelManager_1.ModelManager.PhonographModel.IsNewMusic(r) ? -
                            1 : !ModelManager_1.ModelManager.PhonographModel.IsNewMusic(e) && ModelManager_1
                            .ModelManager.PhonographModel.IsNewMusic(r) ? 1 : ModelManager_1.ModelManager
                            .PhonographModel.IsUnlockMusic(e) && !ModelManager_1.ModelManager
                            .PhonographModel.IsUnlockMusic(r) ? -1 : !ModelManager_1.ModelManager
                            .PhonographModel.IsUnlockMusic(e) && ModelManager_1.ModelManager.PhonographModel
                            .IsUnlockMusic(r) ? 1 : e - r
                    });
                let t = 0,
                    n = -1;
                for (const a of i) ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(a) && t++,
                    ModelManager_1.ModelManager.PhonographModel?.CurrentPlayMusicId === a && (o = ModelManager_1
                        .ModelManager.PhonographModel?.CurrentPlayMusicId) && (n = i.indexOf(o));
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "PrefabTextItem_1090321532_Text", t, i
                        .length), ModelManager_1.ModelManager.PhonographModel.CurrentSelectMusicId = -1 !== n ?
                    i[n] : 0, this.RefreshSwitchBtn(ModelManager_1.ModelManager.PhonographModel
                        .CurrentSelectMusicId), this.MusicGenericLayout?.GetUiAnimController()
                    ?.Stop();
                r = new UiAsyncTask_1.UiAsyncTask("PhonographView.OnClickAlbumItem", async () => {
                    var e = i.map(async e => ModelManager_1.ModelManager.PhonographModel
                        .GetMusicDuration(e));
                    const o = await Promise.all(e);
                    e = i.map((e, r) => ({
                        Id: e,
                        Duration: o[r]
                    }));
                    this.MusicGenericLayout.RefreshByData(e, () => {
                        -1 !== n && (this.MusicGenericLayout.SelectGridProxy(n, !1), this
                                .RefreshMusicInfo(ModelManager_1.ModelManager
                                    .PhonographModel.CurrentSelectMusicId)), this
                            .GetScrollViewWithScrollbar(11)
                            ?.SetScrollProgress(0)
                    }, !0)
                });
                this.RunAsyncTask(r), this.SequencePlayer?.PlaySequencePurely("Album"), this.RefreshAlbumInfo(e)
            }, this.OnClickMusicItem = (e, r) => {
                var o;
                ModelManager_1.ModelManager.PhonographModel.CurrentSelectMusicId = e, ModelManager_1
                    .ModelManager.PhonographModel.IsUnlockMusic(e) ? (this.MusicGenericLayout.SelectGridProxy(
                        r), this.Hzd = ControllerHolder_1.ControllerHolder.PhonographController.PlayMusic(e,
                            ModelManager_1.ModelManager.PhonographModel.IsGlobal), ModelManager_1.ModelManager
                        .PhonographModel?.RemoveNewMusic(e), this.RefreshMusicInfo(e), this.SequencePlayer
                        ?.PlaySequencePurely("Single"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .OnPhonographRemoveNewTag), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .OnPhonographSwitchMusic), (o = new LogReportDefine_1.PhonographPlayLogEvent)
                        .i_item_id = e, o.i_album_id = this.bsg, ControllerHolder_1.ControllerHolder
                        .LogReportController.LogReport(o)) : (this.RefreshMusicInfo(e), this.MusicGenericLayout
                        .SelectGridProxy(r))
            }, this.OnClickSetBgMusic = () => {
                var e, r = ModelManager_1.ModelManager.PhonographModel.CurrentSelectMusicId,
                    o = ModelManager_1.ModelManager.PhonographModel.RecordMusicId === r ? 0 : r;
                ModelManager_1.ModelManager.PhonographModel.RecordMusicId = o, ModelManager_1.ModelManager
                    .PhonographModel.IsGlobal ? (ModelManager_1.ModelManager.PhonographModel.GlobalMusicId = o,
                        ControllerHolder_1.ControllerHolder.PhonographController.SendMusicSaveRequest(o)) : (e =
                        ModelManager_1.ModelManager.PhonographModel?.EntityId, 0 === o ? ModelManager_1
                        .ModelManager.PhonographModel.RemovePlayIdRecord(e) : ModelManager_1.ModelManager
                        .PhonographModel.SetPlayIdRecord(e, this.Hzd)), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnPhonographSetBgm, o), this.RefreshSwitchBtn(r), 0 !== o ?
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                        "PhonographSwitchMusicSuccess") : ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsById("PhonographSwitchMusicCancel")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIButtonComponent],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIScrollViewWithScrollbarComponent]
        ], this.BtnBindInfo = [
            [7, this.OnClickSetBgMusic]
        ]
    }
    async OnBeforeStartAsync() {
        await ControllerHolder_1.ControllerHolder.PhonographController.GetMusicInfoRequest(), this
            .AlbumGenericLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this
                .OnCreateAlbumItem), this.MusicGenericLayout = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(4), this.OnCreateMusicItem);
        var e = new Set,
            r = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicList() ?? [];
        const o = new Map;
        let i = 0;
        for (const t of r)
            for (const n of t.Album) e.has(n) || (e.add(n), o.set(n, ConfigManager_1.ConfigManager
                    .PhonographConfig.GetMusicAlbumById(n))), this.MusicMap.has(n) || this.MusicMap.set(n, []),
                this.MusicMap.get(n)
                .push(t.Id), t.Id === ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId && (i = n);
        r = Array.from(e), r.sort((e, r) => {
            e = o.get(e), r = o.get(r);
            return e.SortIndex - r.SortIndex
        }), await this.AlbumGenericLayout.RefreshByDataAsync(r), r = r.indexOf(i);
        this.AlbumGenericLayout.SelectGridProxy(r <= 0 ? 0 : r, !0), this.CaptionComponent =
            new PopupCaptionItem_1.PopupCaptionItem, this.CaptionComponent.SetCloseCallBack(() => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnExitNpcInteract), this.CloseMe()
            }), await this.CaptionComponent.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnTick(e) {
        this.MusicGenericLayout.IsLock || this.MusicGenericLayout.GetLayoutItemList()
            .forEach(e => {
                e.OnTick()
            })
    }
    OnBeforeDestroy() {
        var e, r;
        ModelManager_1.ModelManager.PhonographModel.NewMusicIds = [], ModelManager_1.ModelManager
            .PhonographModel.IsGlobal ? ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId !==
            ModelManager_1.ModelManager.PhonographModel.RecordMusicId && (ControllerHolder_1.ControllerHolder
                .PhonographController.StopMusic(!1), 0 !== ModelManager_1.ModelManager.PhonographModel
                .RecordMusicId) && ControllerHolder_1.ControllerHolder.PhonographController.PlayGlobalMusic(
                ModelManager_1.ModelManager.PhonographModel.RecordMusicId, !0) : ModelManager_1.ModelManager
            .PhonographModel.CurrentPlayMusicId !== ModelManager_1.ModelManager.PhonographModel.RecordMusicId &&
            (ControllerHolder_1.ControllerHolder.PhonographController.StopMusic(!1), e = ModelManager_1
                .ModelManager.PhonographModel?.EntityId, 0 !== ModelManager_1.ModelManager.PhonographModel
                .RecordMusicId) && (r = ControllerHolder_1.ControllerHolder.PhonographController.PlayMusic(
                    ModelManager_1.ModelManager.PhonographModel.RecordMusicId), ModelManager_1.ModelManager
                .PhonographModel.SetPlayIdRecord(e, r))
    }
    RefreshAlbumInfo(e) {
        e = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicAlbumById(e);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.Title), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(8), e.Desc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3),
                e.Title))
    }
    RefreshMusicInfo(e) {
        var r = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(e);
        r && (ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(e) ? LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(8), r.Desc) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8),
                r.UnlockConditionText), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), r.Title), this
            .RefreshSwitchBtn(e))
    }
    RefreshSwitchBtn(e) {
        this.GetButton(7)
            .GetRootComponent()
            ?.SetUIActive(0 !== e && ModelManager_1.ModelManager.PhonographModel.IsUnlockMusic(e));
        e = ModelManager_1.ModelManager.PhonographModel.RecordMusicId === e;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), e ? "PhonographSwitchBtnNormal" :
            "PhonographSwitchBtnSelect")
    }
}
exports.PhonographView = PhonographView;
//# sourceMappingURL=PhonographView.js.map
