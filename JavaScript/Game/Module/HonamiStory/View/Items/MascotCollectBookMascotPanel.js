"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MascotCollectBookMascotPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    ActivitySmallItemGrid_1 = require("../../../Activity/ActivityContent/UniversalComponents/ActivitySmallItemGrid"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    HonamiStoryController_1 = require("../../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../../HonamiStoryDefine"),
    MascotCollectBookInfoItem_1 = require("./MascotCollectBookInfoItem");
class MascotCollectBookMascotPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.dJd = void 0, this.P5d = void 0, this.GCm = new Map, this
            .R5d = void 0, this.bOe = void 0, this.p9t = void 0, this.cJd = [], this.pvm = void 0, this.bId = !
            1, this.yvm = void 0, this.$An = t => {
                "Info_Switch_2" === t && this._$c(), "PnlHead_Refresh" === t && this.dJd && this
                    .SetTextureShowUntilLoaded(this.dJd.Config.Picture, this.GetTexture(11))
            }, this.D5d = () => {
                var t = new MascotCollectBookInfoItem_1.MascotCollectBookInfoItem;
                return t.BindMascotToggleClick(this.w5d), t
            }, this.JGe = () => new ActivitySmallItemGrid_1.ActivitySmallItemGrid, this.w5d = t => {
                this.P5d !== t && (this.P5d?.OnDeselected(), this.P5d = t, this.dJd = t.Data, this.pvm && this
                    .pvm(), this.yvm.PlaySequence("Switch_2"))
            }, this.p5t = () => {
                var t;
                this.dJd && 1 === (t = this.dJd)
                    .State && HonamiStoryController_1.HonamiStoryController.SendHonamiStoryMascotRewardRequest(t
                        .Id, () => {
                            this.bId = !0
                        })
            }, this.v6e = () => {
                this.bId && this.WJm()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UITexture]
        ]
    }
    OnBeforeCreateImplement() {
        this.yvm = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this.yvm)
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCloseRewardView, this.v6e), this.R5d =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.D5d), this.bOe =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7), this.JGe), this
            .p9t = new ButtonItem_1.ButtonItem(this.GetItem(9)), this.p9t.SetFunction(this.p5t)
    }
    OnBeforeShow() {
        this.yvm.PlaySequence("Start")
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCloseRewardView, this.v6e)
    }
    async InitPanel() {
        this.CNe || (this.CNe = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()), 0 === this.GCm
            .size && this.U5d(), this.P5d && this.P5d.OnDeselected(), this.P5d = void 0, await this.mJd(), this
            .fJd(), this._$c()
    }
    U5d() {
        this.GCm.clear();
        for (const e of this.CNe.GetHonamiStoryMascotAreaDataList()) {
            var t = this.CNe.GetHonamiStoryMascotDataListByAreaId(e.Id);
            0 !== t.length && this.GCm.set(e.Id, t)
        }
    }
    async mJd() {
        var t, e, i = [];
        for ([t, e] of this.GCm) {
            var s = {
                AreaData: this.CNe.GetHonamiStoryAreaData(t),
                MascotDataList: e
            };
            i.push(s)
        }
        await this.R5d.RefreshByDataAsync(i), this.dJd = i[0].MascotDataList[0]
    }
    fJd() {
        for (const t of this.R5d.GetLayoutItemList())
            for (const e of t.GetMascotToggleList()) this.cJd.push(e);
        0 < this.cJd.length && (this.P5d = this.cJd[0], this.P5d.OnSelected())
    }
    _$c() {
        if (this.dJd) {
            var t = this.dJd,
                e = this.CNe.GetHonamiStoryAreaData(t.AreaId),
                i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "HonamiStory_Mascot_Number_Text", t
                        .Id), this.GetText(3)
                    .ShowTextNew(t.Name), this.GetText(4)
                    .ShowTextNew(e.Name), this.GetText(5)
                    .ShowTextNew(t.FeatureDesc), this.GetText(6)
                    .ShowTextNew(t.ClueDesc), []);
            for (const n of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t
                .DropId)) {
                var s = {
                    Item: n,
                    HasClaimed: 2 === t.State
                };
                i.push(s)
            }
            this.bOe.RefreshByData(i);
            var e = t.State,
                o = (this.p9t.SetUiActive(2 !== e), this.p9t.SetEnableClick(1 === e), this.p9t.SetRedDotVisible(
                        1 === e), this.p9t.SetShowText(HonamiStoryDefine_1.honamiCollectStateMap.get(e)),
                    LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                        .HonamiStoryMascotUnlockSet) ?? new Set);
            o.has(t.Id) ? (this.yvm?.PlaySequence("PnlHead_Refresh"), o.delete(t.Id), LocalStorage_1
                    .LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                        .HonamiStoryMascotUnlockSet, o)) : 1 === e || 2 === e ? this.SetTextureShowUntilLoaded(t
                    .Config.Picture, this.GetTexture(11)) : this.SetTextureShowUntilLoaded(HonamiStoryDefine_1
                    .HONAMI_MASCOT_EMPTY_BIG_PATH, this.GetTexture(11)), this.GetItem(10)
                .SetUIActive(2 === e)
        }
    }
    BindSwitchCallback(t) {
        this.pvm = t
    }
    CloseWithSequence() {
        this.yvm.PlaySequence("Close")
    }
    WJm() {
        this.bId = !1, this.P5d.Refresh(this.P5d.Data, !0, 0), this._$c(), this.yvm.PlaySequence("Stamp")
    }
}
exports.MascotCollectBookMascotPanel = MascotCollectBookMascotPanel;
//# sourceMappingURL=MascotCollectBookMascotPanel.js.map
