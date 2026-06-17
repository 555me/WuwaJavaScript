"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorAlbumView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    HelpController_1 = require("../../../../Help/HelpController"),
    InfoDisplayController_1 = require("../../../../InfoDisplay/InfoDisplayController"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    SpringManorController_1 = require("../SpringManorController"),
    SpringManorAlbumConfirmItem_1 = require("./Item/SpringManorAlbumConfirmItem"),
    SpringManorAlbumTabItem_1 = require("./Item/SpringManorAlbumTabItem"),
    SpringManorAlbumTaskItem_1 = require("./Item/SpringManorAlbumTaskItem");
class SpringManorAlbumView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Uyg = void 0, this.xyg = void 0, this.Byg = void 0, this
            .kyg = void 0, this.s4e = void 0, this.c01 = void 0, this.qyg = 2, this.LOe = 0, this.vef = !1, this
            .Oyg = 0, this.mjg = 0, this.Gyg = new Map, this.$pt = void 0, this.Xva = void 0, this.Ybg = void 0,
            this.Jbg = "", this.zbg = "", this.AIf = (t, i) => {
                var e;
                "Sequence_Switch_Top" === i ? this.jFi(this.qyg, !0) : "Sequence_Switch_List" === i ? (e = this
                        .$yg()) && this.Qyg(e) : "List_Sequence_In" === i ? this.Xva?.Play("Start") : (
                        "Sequence_Start_Unlock" === i || "Sequence_Switch_Top_Unlock" === i ||
                        "Sequence_Switch_List_Unlock" === i) && (this.CheckPlayUnlockSequence(), e = this
                .$yg()) && this.Qyg(e)
            }, this.Fyg = () => {
                if (this.Gyg.has(this.qyg))
                    for (const i of this.Gyg.get(this.qyg)) {
                        var t = ModelManager_1.ModelManager.SpringManorModel.ActivityData;
                        i.State = t?.GetBookItemStateById(i.ConfigId)
                    }
                this.jFi(this.qyg, !1), this.Nyg(this.Uyg, 0), this.Nyg(this.xyg, 1)
            }, this.qoc = () => {
                var t = new SpringManorAlbumTaskItem_1.SpringManorAlbumTaskItem;
                return t.SetToggleCallBack(this.ClickTaskItem), t
            }, this.D3e = () => {
                var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe)
                    .GetHelpId();
                HelpController_1.HelpController.OpenHelpById(t)
            }, this.Vyg = () => {
                var t = (this.Oyg = 0) !== this.qyg;
                this.qyg = 0, t && this.$pt.PlayLevelSequenceByName("Switch_Top")
            }, this.Hyg = () => {
                this.Oyg = 0;
                var t = 1 !== this.qyg;
                this.qyg = 1, t && this.$pt.PlayLevelSequenceByName("Switch_Top")
            }, this.jyg = () => {
                this.Ybg && 0 < this.Ybg.length && (ModelManager_1.ModelManager.InfoDisplayModel
                    .SetCurrentOpenInformationTexture(this.Ybg), InfoDisplayController_1
                    .InfoDisplayController.OpenInfoDisplayImgView())
            }, this.Wyg = () => {
                var t, i, e = this.$yg();
                e && (1 === e.State ? SpringManorController_1.SpringManorController.RequestBrochureReward(this
                    .LOe, this.qyg, e.ConfigId) : (i = ConfigManager_1.ConfigManager.SpringManorConfig
                    .GetSpringManorBookItemById(e.ConfigId)) && (t = ModelManager_1.ModelManager
                    .SpringManorModel.IsQuestTracking(i.ConditionGroup), (i = ConfigManager_1
                        .ConfigManager.SpringManorConfig.GetConditionGroupQuestId(i.ConditionGroup)) <=
                    0 || (ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                        ?.RequestTrackQuest(i, !t), t ? (e.IsFollowing = !t, this.jFi(this.qyg, !1)) :
                        UiManager_1.UiManager.ResetToBattleView())))
            }, this.ClickTaskItem = (t, i) => {
                t && (this.Oyg = i, this.Byg?.SelectGridProxy(i));
                t = this.Byg?.GetScrollItemByIndex(i);
                t && (this.c01?.ScrollTo(t.GetRootItem(), !0), ControllerHolder_1.ControllerHolder
                        .UiNavigationNewController.SetNavigationFocusForView(t.GetRootItem(), !0)), this.$pt
                    .PlayLevelSequenceByName("Switch_List")
            }, this.Rbe = (t, i) => {
                return t.IsFollowing || i.IsFollowing ? t.IsFollowing ? -1 : 1 : t.State === i.State ? t
                    .ConfigId - i.ConfigId : this.Kyg(i.State) - this.Kyg(t.State)
            }, this.W2e = () => {
                var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return t.ShowReceivedCallBack = () => this.vef, t
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIExtendToggle],
            [2, UE.UIExtendToggle],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UITexture],
            [8, UE.UIButtonComponent],
            [9, UE.UITexture],
            [10, UE.UIText],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIScrollViewWithScrollbarComponent],
            [15, UE.UIHorizontalLayout],
            [16, UE.UIItem],
            [17, UE.UITexture]
        ], this.BtnBindInfo = [
            [1, this.Vyg],
            [2, this.Hyg],
            [8, this.jyg],
            [11, this.Wyg]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [],
            i = (this.Uyg = new SpringManorAlbumTabItem_1.SpringManorAlbumTabItem, this.GetExtendToggle(1)
                .GetOwner()),
            i = (t.push(this.Uyg.CreateThenShowByActorAsync(i)), this.xyg = new SpringManorAlbumTabItem_1
                .SpringManorAlbumTabItem, this.GetExtendToggle(2)
                .GetOwner()),
            i = (t.push(this.xyg.CreateThenShowByActorAsync(i)), this.kyg = new SpringManorAlbumConfirmItem_1
                .SpringManorAlbumConfirmItem, this.GetButton(11)
                .GetOwner());
        t.push(this.kyg.CreateThenShowByActorAsync(i)), await Promise.all(t), this.RootActor
            ?.OnSequencePlayEvent.Bind(this.AIf)
    }
    OnStart() {
        this.Jbg = CommonParamById_1.configCommonParamById.GetStringConfig("Spring26CharacterLockTexPath") ??
            "", this.zbg = CommonParamById_1.configCommonParamById.GetStringConfig(
                "Spring26EasterEggLockTexPath") ?? "", this.Xva = this.GetVerticalLayout(4)
            .GetOwner()
            .GetComponentByClass(UE.UIInturnAnimController.StaticClass()), this.$pt = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this
                .GetItem(0)), this.lqe.SetHelpBtnActive(!1), this.lqe.SetCloseCallBack(() => {
                UiManager_1.UiManager.ResetToBattleView()
            }), this.Byg = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3),
                this.qoc), this.c01 = this.GetScrollViewWithScrollbar(3), this.s4e = new GenericLayout_1
            .GenericLayout(this.GetHorizontalLayout(15), this.W2e)
    }
    OnBeforeShow() {
        this.LOe = ModelManager_1.ModelManager.SpringManorModel.ActivityData?.Id, this.lqe
            ?.SetTitleByTextIdAndArgNew("PictureAlbum_ActivityName"), this.lqe?.SetHelpCallBack(this.D3e), this
            .yPg(0), this.yPg(1), this.C5e(this.Uyg, 0), this.C5e(this.xyg, 1), this.fjg(), this.jFi(this.qyg, !
                0)
    }
    fjg() {
        this.Oyg = 0, this.mjg = 0;
        var t = this.OpenParam,
            t = (this.qyg = t?.OpenTab ?? 0, ActivityControllerHolder_1.ActivityControllerHolder
                .SpringManorController.LatestUnlockBookItemId);
        if (0 < t) {
            var i = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureById(
                ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                .LatestUnlockBrochureId);
            if (i) return this.qyg = i?.Type, void(this.mjg = t)
        }
        for (const r of this.Gyg) {
            var e = r[1];
            if (e) {
                e = e?.find(t => 1 === t.State);
                if (e) return this.mjg = e.ConfigId, void(this.qyg = r[0])
            }
        }
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBrochureBookItemStateUpdate, this.Fyg)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBrochureBookItemStateUpdate, this.Fyg)
    }
    C5e(t, i) {
        t && this.Nyg(t, i)
    }
    jFi(t, i) {
        this?.Uyg?.SetSelected(0 === t), this?.xyg?.SetSelected(1 === t), this.Xyg(i);
        t = this.$yg();
        t && this.Qyg(t)
    }
    Nyg(e, r) {
        if (e) {
            var s = ConfigManager_1.ConfigManager.SpringManorConfig.GetSpringManorBrochureByActivityAndType(this
                    .LOe, r)
                ?.BookItemIds.length ?? 0;
            let t = 0,
                i = !1;
            if (this.Gyg.has(r))
                for (const h of this.Gyg.get(r)) 2 === h.State ? t++ : 1 === h.State && (i = !0);
            e.SetRedDotActive(i), e.InitProgress(t, s)
        }
    }
    $yg() {
        if (this.Gyg.has(this.qyg)) {
            var t = this.Gyg.get(this.qyg);
            if (t && 0 < t?.length && 0 <= this.Oyg) return t[this.Oyg]
        }
    }
    yPg(t) {
        if (!this.Gyg.has(t)) {
            var i = ConfigManager_1.ConfigManager.SpringManorConfig.GetSpringManorBrochureByActivityAndType(this
                .LOe, t);
            if (i) {
                var e = [],
                    r = ModelManager_1.ModelManager.SpringManorModel.ActivityData;
                for (const o of i.BookItemIds) {
                    var s, h = ConfigManager_1.ConfigManager.SpringManorConfig.GetSpringManorBookItemById(o);
                    h && ((s = new SpringManorAlbumTaskItem_1.AlbumTaskData)
                        .ConfigId = o, s.IsFollowing = ModelManager_1.ModelManager.SpringManorModel
                        .IsQuestTracking(h.ConditionGroup), h = ConfigManager_1.ConfigManager
                        .SpringManorConfig.GetConditionGroupQuestId(h.ConditionGroup), s.IsMainQuest = 0 <
                        h && ModelManager_1.ModelManager.SpringManorModel.IsMainQuest(h), s.State = r
                        .GetBookItemStateById(o), e.push(s))
                }
                this.Gyg.set(t, e)
            }
        }
    }
    Xyg(i) {
        var t, e;
        this.Gyg.has(this.qyg) && (t = this.Gyg.get(this.qyg), i && t?.sort(this.Rbe), 0 < this.mjg && (e = t
                ?.findIndex(t => t.ConfigId === this.mjg) ?? 0, this.Oyg = 0 <= e ? e : 0, this.mjg = 0), t) &&
            this.Byg?.RefreshByData(t, () => {
                var t;
                this.Byg?.SelectGridProxy(this.Oyg), i && (this.Xva?.Play("Start"), t = this.Byg
                    ?.GetScrollItemByIndex(this.Oyg)) && (this.c01?.ScrollTo(t.GetRootItem(), !0),
                    ControllerHolder_1.ControllerHolder.UiNavigationNewController
                    .SetNavigationFocusForView(t.GetRootItem(), !0))
            }, !0)
    }
    Kyg(t) {
        switch (t) {
            case 0:
                return 2;
            case 1:
                return 3;
            case 2:
                return 1;
            default:
                return 0
        }
    }
    Qyg(t) {
        this.Ybg = void 0;
        let i = t.State;
        1 === t.State && this.QXg(t.ConfigId) && (i = 0), this.srC(t.ConfigId, t.State), 0 === this.qyg ? this
            .Zbg(t, i) : this.eRg(t, i)
    }
    eRg(t, i) {
        var e = 0 === i,
            i = e || 1 === i,
            i = (this.GetTexture(7)
                ?.SetUIActive(!1), this.GetButton(8)
                ?.RootUIComp?.SetUIActive(!e), this.GetItem(6)
                ?.SetUIActive(i), this.GetTexture(9)
                ?.SetUIActive(!0), ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBookItemById(t
                    .ConfigId));
        i && (this.Ybg = e ? this.zbg : i.PohtoPath, this.SetTextureByPath(this.zbg, this.GetTexture(17)), this
            .SetTextureByPath(this.Ybg ?? "", this.GetTexture(9)))
    }
    Zbg(t, i) {
        var e, r, i = 0 === i,
            t = (this.GetButton(8)
                ?.RootUIComp?.SetUIActive(!i), this.GetItem(6)
                ?.SetUIActive(!0), this.GetTexture(9)
                ?.SetUIActive(!i), ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBookItemById(t
                    .ConfigId));
        t && (e = i && !StringUtils_1.StringUtils.IsBlank(t.IllustrationPath), this.GetTexture(7)
            ?.SetUIActive(e), r = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? t
            .PohtoPath : t.GirlPohtoPath, this.Ybg = i ? void 0 : r, e && this.SetTextureByPath(t
                .IllustrationPath, this.GetTexture(7)), this.SetTextureByPath(i ? this.Jbg : r, this
                .GetTexture(9)), this.SetTextureByPath(this.Jbg, this.GetTexture(17)))
    }
    srC(t, i) {
        var e = 0 === i,
            r = 1 === i,
            s = 2 === i,
            t = (this.GetItem(12)
                ?.SetUIActive(s), ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBookItemById(t)
                );
        t && (this.kyg?.SetState(i, t.ConditionGroup), this.GetText(10)
            ?.ShowTextNew(e ? t.GuideText : t.DescriptionText), i = ConfigManager_1.ConfigManager
            .SpringManorConfig.GetRewardItem(t.DroptId), this.SetRewardItems(i, s)), 0 === this.qyg ? (this
            .GetButton(11)
            .RootUIComp?.SetUIActive(e || r), this.GetItem(13)
            ?.SetUIActive(!1)) : (this.GetButton(11)
            .RootUIComp?.SetUIActive(r), this.GetItem(13)
            ?.SetUIActive(e))
    }
    SetRewardItems(t, i) {
        this.vef = i;
        i = t && 0 < t.length;
        this.s4e?.SetActive(i), i && this.s4e?.RefreshByData(t)
    }
    QXg(t) {
        var i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .SpringManorBrochureUnlockSequencePlayed);
        return !i || !i.has(t)
    }
    CheckPlayUnlockSequence() {
        var t, i = this.$yg();
        i && 1 === i.State && (i = i.ConfigId, (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.SpringManorBrochureUnlockSequencePlayed) ?? new Set)
            ?.has(i) || (t.add(i), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.SpringManorBrochureUnlockSequencePlayed, t), this.$pt
                ?.PlayLevelSequenceByName("Unlock", !0)))
    }
}
exports.SpringManorAlbumView = SpringManorAlbumView;
//# sourceMappingURL=SpringManorAlbumView.js.map
